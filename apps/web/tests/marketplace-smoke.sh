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
const errors=[];w.addEventListener("message",event=>{const msg=JSON.parse(event.data);if(msg.method==="Runtime.exceptionThrown")errors.push(msg.params.exceptionDetails.text);if(msg.method==="Network.responseReceived"&&msg.params.response.status>=400)errors.push(msg.params.response.status+" "+msg.params.response.url)});
await c("Runtime.enable");await c("Network.enable");
const wait=ms=>new Promise(r=>setTimeout(r,ms));let failed=false;const check=(k,v)=>{console.log(k,JSON.stringify(v));if(!v)failed=true};const click=async expression=>{await e(expression);await wait(440)};

const cards=()=>e('[...document.querySelectorAll(".catalog-grid .drop-card")].map(x=>x.id)');
const go=async path=>{await c("Page.navigate",{url:new URL(path,process.env.URL).href});await wait(1400)};
const btn=async selector=>click('document.querySelector('+JSON.stringify(selector)+').click()');
const byText=async (sel,text)=>click('[...document.querySelectorAll('+JSON.stringify(sel)+')].find(b=>b.textContent.trim()==='+JSON.stringify(text)+').click()');
const escape=async()=>{await c("Input.dispatchKeyEvent",{type:"keyDown",key:"Escape",code:"Escape",windowsVirtualKeyCode:27});await c("Input.dispatchKeyEvent",{type:"keyUp",key:"Escape",code:"Escape",windowsVirtualKeyCode:27});await wait(300)};
await c("Emulation.setDeviceMetricsOverride",{width:1440,height:1000,deviceScaleFactor:1,mobile:false});await go("/explore");
check("all eight listings",(await cards()).length===8);
await byText(".catalog-toolbar button","New");check("four new",(await cards()).length===4&&await e('location.search.includes("condition=new")'));
await byText(".catalog-toolbar button","Pre-loved");check("four pre-loved",(await cards()).length===4);
await byText(".catalog-toolbar button","All finds");
await byText(".catalog-sidebar button","Tech");check("tech category",(await cards()).join(",")==="product-headphones,product-camera");
await byText(".catalog-sidebar button","Clear all");await e('const s=document.querySelector("select[aria-label=\\\"Sort products\\\"]");s.value="price-low";s.dispatchEvent(new Event("change",{bubbles:true}))');await wait(650);
check("numeric sort",(await cards()).join(",")==="product-denim,product-bag,product-lamp,product-jacket,product-sneakers,product-headphones,product-chair,product-camera");
await byText(".catalog-sidebar button","Up to PKR 7,500");check("price filter",(await cards()).length===5);
await byText(".catalog-sidebar button","Clear all");await btn("#product-headphones .save-item");await btn(".nav-saved");check("shared saved catalog",(await cards()).join(",")==="product-headphones");
await btn("#product-headphones .product-photo-link");await wait(650);check("product detail",await e('location.pathname==="/product/headphones"&&document.querySelector("h1").textContent==="Wireless headphones"'));
check("save retained",await e('document.querySelector(".detail-actions [aria-label^=Save]").getAttribute("aria-pressed")==="true"'));
await byText(".gallery-heading button","Detail crop");check("detail crop",await e('document.querySelector(".gallery-stage").dataset.view==="detail"'));await byText(".gallery-heading button","3D concept");check("honest concept",await e('document.querySelector(".gallery-stage").dataset.view==="concept"&&document.querySelector(".gallery-note").textContent.includes("No generated mesh")'));
await btn(".gallery-zoom");check("enlarge photo",await e('document.querySelector("#product-photo-dialog").matches(":modal")'));await escape();check("close photo",await e('!document.querySelector("#product-photo-dialog").open'));
await btn(".detail-bag-button");await btn('[aria-label="Shopping Bag"]');check("bag and subtotal",await e('document.querySelector("#shopping-bag").matches(":modal")&&document.querySelector(".bag-total").textContent.includes("8,900")'));await btn('[aria-label="Remove Wireless headphones from bag"]');check("bag removal",await e('!!document.querySelector(".bag-empty")'));await escape();
await btn(".detail-bag-button");await btn(".related-grid .product-photo-link");await wait(600);check("related route",await e('location.pathname==="/product/camera"'));await btn('[aria-label="Shopping Bag"]');check("bag retained",await e('document.querySelector(".bag-total").textContent.includes("8,900")'));await escape();
await go("/explore?category=books");check("empty category",await e('!!document.querySelector(".catalog-empty")'));await byText(".catalog-empty button","Reset filters");check("reset",(await cards()).length===8);
await e('document.querySelector("[aria-label=\\\"Global search\\\"]").focus()');await c("Input.insertText",{text:"lamp"});await wait(350);check("search suggestions",await e('document.querySelector(".nav-search-results").textContent.includes("Ceramic table lamp")'));await btn(".nav-search-submit");check("global search route",(await cards()).join(",")==="product-lamp");
await e('document.querySelector("[aria-label=\\\"Search catalog\\\"]").focus()');await c("Input.dispatchKeyEvent",{type:"keyDown",key:"a",modifiers:2,windowsVirtualKeyCode:65});await c("Input.insertText",{text:"camera"});await btn(".catalog-query button");check("catalog search",(await cards()).join(",")==="product-camera");
const rect=await e('(()=>{let a=[...document.querySelectorAll(".nav-category")].find(a=>a.textContent.trim()==="Tech");let r=a.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()');await c("Input.dispatchMouseEvent",{type:"mouseMoved",...rect});await wait(450);check("mega preview",await e('document.querySelector(".mega-panel")?.textContent.includes("Wireless headphones")'));await btn('.mega-feature a');check("mega category route",(await cards()).length===2);
await go("/explore");for(const width of [320,390,768,1024,1440]){await c("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:false});await wait(230);check("catalog overflow "+width,await e('document.documentElement.scrollWidth===document.documentElement.clientWidth'))}
await c("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:1,mobile:false});await wait(240);await btn(".catalog-mobile-filter");check("mobile filters",await e('document.querySelector("#catalog-filter-drawer").matches(":modal")'));await byText("#catalog-filter-drawer button","Tech");await btn(".catalog-drawer-apply");check("mobile filter selection",(await cards()).length===2);await btn('[aria-label="Open menu"]');check("mobile drawer",await e('document.querySelector("#mobile-menu").matches(":modal")'));await btn('#mobile-menu a[href="/explore"]');check("mobile drawer navigation",(await cards()).length===8&&await e('!document.querySelector("#mobile-menu").open'));check("mobile search visible",await e('document.querySelector(".nav-search").getBoundingClientRect().width>0'));
await go("/product/headphones");for(const width of [320,390,768,1024,1440]){await c("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:false});await wait(200);check("product overflow "+width,await e('document.documentElement.scrollWidth===document.documentElement.clientWidth'))}
await c("Emulation.setDeviceMetricsOverride",{width:320,height:844,deviceScaleFactor:1,mobile:false});await wait(200);await btn('[aria-label="Change language"]');await click('[...document.querySelectorAll("button")].find(b=>b.textContent.includes("اردو")).click()');check("RTL product",await e('document.documentElement.dir==="rtl"&&document.documentElement.scrollWidth===document.documentElement.clientWidth'));await c("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});check("reduced motion",await e('getComputedStyle(document.documentElement).scrollBehavior==="auto"&&getComputedStyle(document.querySelector(".gallery-photo img")).transitionDuration==="0s"'));
console.log("runtime/network errors",errors);if(errors.length)failed=true;w.close();if(failed)process.exitCode=1;
JS
