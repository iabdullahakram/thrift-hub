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

const go=async path=>{await c("Page.navigate",{url:new URL(path,process.env.URL).href});await wait(2500)};
const btn=async selector=>click('document.querySelector('+JSON.stringify(selector)+').click()');
const textOf=async selector=>e('document.querySelector('+JSON.stringify(selector)+')?.textContent');

await c("Emulation.setDeviceMetricsOverride",{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
await go("/login");check("passwordless entry",await e('!!document.querySelector("a[href=\\\"/login/otp\\\"]")'));
await go("/login/otp");check("code request form",await e('!!document.querySelector(".otp-method")&&!!document.querySelector("input[name=email]")&&!!document.querySelector(".otp-future")'));
for(const width of [320,390,768,1024,1440]){await c("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:false});await wait(140);check("OTP width "+width,await e('document.documentElement.scrollWidth===document.documentElement.clientWidth'))}
for(const path of ["/cart","/wishlist","/orders"]){await go(path);check(path+" guest redirect",await until('location.pathname==="/login"'))}
await go("/login/otp");await btn('[aria-label="Change language"]');await click('[...document.querySelectorAll("#language-options button")].find(b=>b.textContent.includes("اردو")).click()');check("Urdu OTP",await e('document.documentElement.dir==="rtl"&&document.querySelector(".auth-form").textContent.includes("ای میل کوڈ")'));
console.log("runtime/network errors",errors);if(errors.length)failed=true;w.close();if(failed)process.exitCode=1;
JS
