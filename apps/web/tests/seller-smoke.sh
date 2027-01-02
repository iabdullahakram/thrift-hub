#!/usr/bin/env bash
# Local production smoke test using installed Chrome and native Node WebSocket.
set -euo pipefail
web_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
cd "$web_dir"
t=$(mktemp -d); p=$(python3 -c 'import socket;s=socket.socket();s.bind(("127.0.0.1",0));print(s.getsockname()[1])')
node node_modules/next/dist/bin/next start -H 127.0.0.1 -p "$p" >"$t/n" 2>&1 & a=$!
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --remote-debugging-port=0 --user-data-dir="$t/profile" about:blank >"$t/c" 2>&1 & b=$!
trap 'kill "$a" "$b" 2>/dev/null || true; wait "$b" 2>/dev/null || true; sleep .2; rm -rf "$t" || true' EXIT
for i in {1..20}; do if curl -fsS "http://127.0.0.1:$p/" >/dev/null 2>&1 && test -s "$t/profile/DevToolsActivePort";then break;fi;sleep 1;done
export URL="http://127.0.0.1:$p/" CDP=$(head -1 "$t/profile/DevToolsActivePort")
node --input-type=module <<'JS'
const tabs=await(await fetch('http://127.0.0.1:'+process.env.CDP+'/json/list')).json(),w=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>w.onopen=r);let n=0;const m=new Map();w.onmessage=e=>{let x=JSON.parse(e.data);if(m.has(x.id)){m.get(x.id)(x.result);m.delete(x.id)}};const c=(method,params={})=>new Promise(r=>{m.set(++n,r);w.send(JSON.stringify({id:n,method,params}))});const e=async expression=>{const result=await c("Runtime.evaluate",{expression,returnByValue:true});if(result.exceptionDetails)throw new Error(result.exceptionDetails.exception?.description??result.exceptionDetails.text);return result.result.value};
const errors=[];w.addEventListener("message",event=>{const msg=JSON.parse(event.data);if(msg.method==="Runtime.exceptionThrown")errors.push(msg.params.exceptionDetails.exception?.description??msg.params.exceptionDetails.text);if(msg.method==="Network.responseReceived"&&msg.params.response.status>=400)errors.push(msg.params.response.status+" "+msg.params.response.url)});
await c("Runtime.enable");await c("Network.enable");
const wait=ms=>new Promise(r=>setTimeout(r,ms));const until=async expression=>{for(let i=0;i<50;i++){if(await e(expression))return true;await wait(200)}return false};let failed=false;const check=(k,v)=>{console.log(k,JSON.stringify(v));if(!v)failed=true};const click=async expression=>{await e(expression);await wait(900)};

const go=async path=>{await c("Page.navigate",{url:new URL(path,process.env.URL).href});await wait(3000)};

await c("Emulation.setDeviceMetricsOverride",{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
await go("/seller");check("guest seller redirect",await e('location.pathname==="/login"'));
await go("/seller/listings/new");check("guest new-listing redirect",await e('location.pathname==="/login"'));
await go("/seller/listings/00000000-0000-4000-8000-000000000001");check("guest listing editor redirect",await e('location.pathname==="/login"'));
await go("/");await wait(2500);await until('!!document.querySelector("#live-listings h2")');check("live inventory section",await e('!!document.querySelector("#live-listings")&&document.querySelector("#live-listings").textContent.includes("Latest seller finds")'));
await e('localStorage.setItem("thrift-hub:navigation-tour:v3","seen")');
await go("/explore");await wait(2500);await until('!!document.querySelector("#live-listings h2")');check("catalog live inventory section",await e('!!document.querySelector("#live-listings")'));
await click('document.querySelector(".tour-launcher").click()');await wait(1000);
check("anchored guide",await e('document.querySelector(".home-tour").dataset.anchored==="true"&&!!document.querySelector("[data-tour-highlight]")&&getComputedStyle(document.querySelector(".tour-panel"),"::after").content!=="none"'));
await click('[...document.querySelectorAll(".tour-actions button")].find(b=>b.textContent.includes("Next")).click()');await wait(1000);
check("catalog-specific target",await e('document.querySelector("[data-tour-highlight]").classList.contains("catalog-query")'));
check("guide inside viewport",await e('(()=>{let r=document.querySelector(".tour-panel").getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1})()'));
await e('window.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape"}))');await wait(400);
check("Escape closes tour",await e('!document.querySelector("[data-tour-highlight]")'));
for (const width of [320,390,768,1024,1440]) {await c("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<640});await wait(250);check("catalog width "+width,await e('document.documentElement.scrollWidth<=innerWidth+1'));}
await e('localStorage.setItem("thrift-hub:locale","UR")');await go("/");await wait(800);
await until('!!document.querySelector("#live-listings h2")&&!!document.querySelector("#drops-title")');check("Urdu homepage sections",await e('document.documentElement.dir==="rtl"&&document.querySelector("#drops-title").textContent.includes("اشیا")&&document.querySelector("#live-listings h2")?.textContent.includes("فروخت")'));
console.log("runtime errors",errors);check("no runtime errors",errors.length===0);
w.close();process.exit(failed?1:0);
JS
