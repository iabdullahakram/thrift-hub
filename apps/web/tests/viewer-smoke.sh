#!/usr/bin/env bash
# Test real GLB with temporary local-only route and fixture; neither is deployed.
set -euo pipefail
web_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
cd "$web_dir"
fixture=$(realpath "${1:?Pass a permissioned local research GLB file}")
test -f "$fixture"
route=src/app/phase8-viewer-fixture
asset=public/phase8-viewer-fixture.glb
test ! -e "$route" && test ! -e "$asset"
t=$(mktemp -d)
p=$(python3 -c 'import socket;s=socket.socket();s.bind(("127.0.0.1",0));print(s.getsockname()[1])')
mkdir "$route"
cp "$fixture" "$asset"
cat > "$route/page.tsx" <<'EOF'
import { ModelMedia } from "@/features/visualization/components/model-media";
export default function Fixture(){return <div className="market-page"><ModelMedia src="/phase8-viewer-fixture.glb" title="Research chair" provider="sf3d"><p id="fixture-original">Original photo placeholder — local viewer test</p></ModelMedia></div>}
EOF
a= b=
cleanup(){ if [[ -n "$a" ]];then kill "$a" 2>/dev/null || true;fi; if [[ -n "$b" ]];then kill "$b" 2>/dev/null || true;wait "$b" 2>/dev/null || true;fi; rm -f "$route/page.tsx" "$asset"; rmdir "$route"; rm -rf "$t" || true; }
trap cleanup EXIT
base=${VIEWER_TEST_URL:-http://127.0.0.1:$p}
if [[ -z "${VIEWER_TEST_URL:-}" ]];then node node_modules/next/dist/bin/next build >"$t/build" 2>&1 || { cat "$t/build"; exit 1; }; node node_modules/next/dist/bin/next start -H 127.0.0.1 -p "$p" >"$t/n" 2>&1 & a=$!;fi
"${CHROME_BIN:-google-chrome}" --headless --enable-webgl --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --no-first-run --remote-debugging-port=0 --user-data-dir="$t/profile" about:blank >"$t/c" 2>&1 & b=$!
for i in {1..40}; do if curl -fsS "$base/phase8-viewer-fixture" >/dev/null 2>&1 && test -s "$t/profile/DevToolsActivePort";then break;fi;sleep 1;done
curl -fsS "$base/phase8-viewer-fixture" >/dev/null
export URL="$base/phase8-viewer-fixture" CDP=$(head -1 "$t/profile/DevToolsActivePort")
node --input-type=module <<'JS'
const tabs=await(await fetch('http://127.0.0.1:'+process.env.CDP+'/json/list')).json(),w=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>w.onopen=r);let n=0;const m=new Map(),requests=[],errors=[];w.onmessage=e=>{const x=JSON.parse(e.data);if(m.has(x.id)){m.get(x.id)(x.result);m.delete(x.id)}if(x.method==="Network.requestWillBeSent")requests.push(x.params.request.url);if(x.method==="Runtime.exceptionThrown")errors.push(x.params.exceptionDetails.exception?.description??x.params.exceptionDetails.text)};
const c=(method,params={})=>new Promise(r=>{m.set(++n,r);w.send(JSON.stringify({id:n,method,params}))});
const e=async expression=>{const v=await c("Runtime.evaluate",{expression,returnByValue:true});if(v.exceptionDetails)throw Error(v.exceptionDetails.exception?.description);return v.result.value};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const until=async expression=>{for(let i=0;i<160;i++){if(await e(expression))return true;await wait(250)}return false};
let failed=false;const check=(k,v)=>{console.log(k,JSON.stringify(v));if(!v)failed=true};
await c("Runtime.enable");await c("Network.enable");await c("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});await c("Page.navigate",{url:process.env.URL});
await until('!!document.querySelector(".threed-switch")');await wait(4000);
check("photos first",await e('!!document.querySelector("#fixture-original")&&!document.querySelector("model-viewer")'));
check("no early GLB request",!requests.some(x=>x.endsWith("phase8-viewer-fixture.glb")));
for(let i=0;i<20;i++){await e('document.querySelector(".threed-switch button:last-child").click()');await wait(500);if(await e('!!document.querySelector("model-viewer")'))break;}
check("viewer loads actual GLB",await until('document.querySelector(".threed-workbench")?.dataset.viewState==="ready"'));
check("GLB downloaded",requests.some(x=>x.endsWith("phase8-viewer-fixture.glb")));
check("custom viewer interactive",await e('!!customElements.get("model-viewer")&&document.querySelector("model-viewer").hasAttribute("camera-controls")&&typeof document.querySelector("model-viewer").getCameraOrbit==="function"'));
let before=await e('document.querySelector("model-viewer").getCameraOrbit().theta');
await e('(()=>{let v=document.querySelector("model-viewer");v.cameraOrbit="90deg 75deg auto";v.jumpCameraToGoal()})()');await wait(500);
check("orbit changes",Math.abs((await e('document.querySelector("model-viewer").getCameraOrbit().theta'))-before)>0.5);
for(const width of [320,390,768,1024,1440]){await c("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:false});await wait(250);check("responsive "+width,await e('document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector("model-viewer").getBoundingClientRect().width>0'))}
await e('document.querySelector(".threed-switch button:first-child").click()');await wait(400);check("photos remain accessible",await e('!!document.querySelector("#fixture-original")&&!document.querySelector("model-viewer")'));
console.log("runtime errors",errors);check("no runtime exceptions",errors.length===0);w.close();process.exit(failed?1:0);
JS
