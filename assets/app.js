(function(){
"use strict";
var K=[75,105,99,111,110,55,120,33,81,122],D=[],CH=[],loaded=0,totalChunks=window.__N||0;
var state={q:"",sort:"popular",shown:120,cur:null,tab:"android",fmt:"xml",size:24,color:"#000000",primary:"#000000",bg:"white",unlockedFor:-1,cat:"all",fill:true};
var $=function(s){return document.querySelector(s)};
var GPT_REWARDED_TEST_UNIT = "/22639388115/rewarded_web_example";
var gptScriptLoaded = false, gptServicesEnabled = false, gptListenersReady = false;
var rewardedSession = null;
function loadGpt() {
  window.googletag = window.googletag || { cmd: [] };
  if (gptScriptLoaded) return;
  gptScriptLoaded = true;
  const sc = document.createElement("script");
  sc.async = true;
  sc.src = "https://securepubads.g.doubleclick.net/tag/js/gpt.js";
  sc.crossOrigin = "anonymous";
  document.head.appendChild(sc);
}
function showAdThen(openFn) {
  loadGpt();
  let overlay = $("#adOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "adOverlay"; overlay.className = "ad-overlay";
    overlay.innerHTML = '<div class="ad-box" role="dialog" aria-modal="true" aria-label="Test rewarded advertisement">' +
      '<span class="ad-label">Test Rewarded Advertisement</span>' +
      '<h2 class="ad-title">Watch ad to open icon</h2>' +
      '<div class="ad-slot ad-reward-slot" id="adSlot">🎁</div>' +
      '<p id="adWait"></p>' +
      '<button class="ad-continue" id="adWatch" disabled>Loading rewarded ad…</button>' +
      '<button class="ad-continue ad-secondary" id="adContinue" disabled>Continue to icon</button></div>';
    document.body.appendChild(overlay);
  }
  const watchBtn = $("#adWatch"), continueBtn = $("#adContinue"), wait = $("#adWait");
  const session = { openFn, slot: null, readyEvent: null, granted: false, finished: false, timer: null };
  rewardedSession = session;
  function setState(text, watchText, watchEnabled, continueText, continueEnabled) {
    wait.textContent = text;
    watchBtn.textContent = watchText; watchBtn.disabled = !watchEnabled;
    continueBtn.textContent = continueText; continueBtn.disabled = !continueEnabled;
  }
  function fallback(reason) {
    if (session.finished || session.granted) return;
    clearTimeout(session.timer);
    setState(reason + " Reward pawa jay nai, tobu icon khulte paro.",
      "Watch rewarded ad again", true, "Open icon without reward", false);
    continueBtn.disabled = false;
  }
  session.fallback = fallback;
  session.grant = () => {
    if (session.finished) return;
    session.granted = true; clearTimeout(session.timer);
    setState("Reward earned ✓ Ekhon icon detail khulbe.",
      "Reward earned ✓", false, "Continue to icon", true);
  };
  session.closed = () => {
    if (session.finished) return;
    if (session.granted) session.grant();
    else fallback("Advertisement reward-er age close hoyeche.");
  };
  session.ready = (event) => {
    session.readyEvent = event; clearTimeout(session.timer);
    setState("Rewarded advertisement ready. Puro ad dekhle reward pabe, tarpor icon detail khulbe.",
      "Watch rewarded ad", true, "Continue to icon", false);
  };
  watchBtn.onclick = () => {
    if (session.readyEvent) {
      setState("Advertisement cholche… reward pawa porjonto dekho.",
        "Watching advertisement…", false, "Continue to icon", false);
      let shown = false;
      try { shown = session.readyEvent.makeRewardedVisible(); } catch (e) {}
      if (shown === false) fallback("Advertisement show kora jay nai.");
      return;
    }
    requestRewarded();
  };
  continueBtn.onclick = () => {
    if (session.finished) return;
    session.finished = true; clearTimeout(session.timer);
    overlay.classList.remove("open");
    window.googletag.cmd.push(() => {
      if (session.slot) { try { googletag.destroySlots([session.slot]); } catch (e) {} }
    });
    openFn();
  };
  function requestRewarded() {
    session.readyEvent = null; session.granted = false;
    setState("Rewarded advertisement load hocche…",
      "Loading rewarded ad…", false, "Continue to icon", false);
    clearTimeout(session.timer);
    session.timer = setTimeout(() => fallback("Advertisement load hoy nai / no fill."), 8000);
    window.googletag.cmd.push(() => {
      if (session.finished) return;
      if (!gptListenersReady) {
        gptListenersReady = true;
        googletag.pubads().addEventListener("rewardedSlotReady", (event) => {
          if (rewardedSession && event.slot === rewardedSession.slot) rewardedSession.ready(event);
        });
        googletag.pubads().addEventListener("rewardedSlotGranted", (event) => {
          if (rewardedSession && event.slot === rewardedSession.slot) rewardedSession.grant();
        });
        googletag.pubads().addEventListener("rewardedSlotClosed", (event) => {
          if (rewardedSession && event.slot === rewardedSession.slot) rewardedSession.closed();
        });
        googletag.pubads().addEventListener("slotRenderEnded", (event) => {
          if (rewardedSession && event.slot === rewardedSession.slot && event.isEmpty)
            rewardedSession.fallback("Advertisement pawa jay nai / no fill.");
        });
      }
      if (session.slot) { try { googletag.destroySlots([session.slot]); } catch (e) {} }
      session.slot = googletag.defineOutOfPageSlot(
        GPT_REWARDED_TEST_UNIT, googletag.enums.OutOfPageFormat.REWARDED);
      if (!session.slot) { fallback("Ei browser/page-e rewarded advertisement support nai."); return; }
      session.slot.addService(googletag.pubads());
      if (!gptServicesEnabled) { googletag.enableServices(); gptServicesEnabled = true; }
      googletag.display(session.slot);
    });
  }
  overlay.classList.add("open");
  requestRewarded();
}
function dec(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^K[i%K.length];return JSON.parse(new TextDecoder().decode(u))}
window.__c=function(s){try{var a=dec(s);for(var i=0;i<a.length;i++)D[a[i][0]]=a[i][1]}catch(e){}loaded++;render();if(loaded>=totalChunks)$("#loading").style.display="none"};
function loadChunks(){for(var i=0;i<totalChunks;i++){var sc=document.createElement("script");sc.src="assets/d"+(i<10?"0":"")+i+".js";sc.async=true;document.head.appendChild(sc)}}
function norm(s){return (s||"").toLowerCase().replace(/\s*\.(xml|svg|png)\s*$/,"").replace(/[\s_-]+/g,"")}
var AI=["claude","gemini","grok","deepseek","muse","chatgpt","copilot","perplexity","metaai","mistral"],PAY=["paypal","bkash","nagad","rocket2","rocket3","visa","mastercard","upay","cellfin","mcash","sendmoney2","sendmoney3","mobilerecharge","payment4","addmoney","billpay","saving","reward","paylater","transfermoney","cashout2"];
function bn(n){return n.replace(/\d+$/,"")}
function inCat(i,cat){cat=cat||state.cat;var n=D[i].name;
if(cat==="all")return true;if(cat==="ui")return i<4004||i>=4152;
if(cat==="locked")return i>=4004&&i<4111||i>=4132&&i<4152;
if(cat==="free")return!(i>=4004&&i<4111||i>=4132&&i<4152);
if(cat==="ai")return AI.indexOf(bn(n))>-1||AI.indexOf(n)>-1;
if(cat==="payment")return i>=4004&&PAY.some(function(x){return n===x||n===x+"2"||bn(n)===bn(x)&&i>=4004});
if(cat==="social")return i>=4004&&i<4152&&!inCat(i,"ai")&&!inCat(i,"payment")&&bn(n)!=="penis";
return true}
function isDesk(){return window.matchMedia("(min-width:1024px)").matches}
function idxs(){var a=[],i;for(i=0;i<D.length;i++)if(D[i])a.push(i);
if(state.sort==="new"){var l=a.filter(function(x){return x>=4004}).reverse(),r=a.filter(function(x){return x<4004});a=l.concat(r)}
else if(state.sort==="az")a.sort(function(x,y){return D[x].name<D[y].name?-1:1});
else if(state.sort==="za")a.sort(function(x,y){return D[x].name>D[y].name?-1:1});
a=a.filter(function(x){return inCat(x)});if(state.q){var q=norm(state.q);a=a.filter(function(x){return norm(D[x].name).indexOf(q)>-1||norm(D[x].original).indexOf(q)>-1})}
return a}
function primary(ic){if(ic.colors)for(var i=0;i<ic.colors.length;i++)if(ic.colors[i])return ic.colors[i];return "#000000"}
function fillFor(ic,i,picked,grid){var c=ic.colors?ic.colors[i]:null;
if(grid)return c||(isDesk()?(state.fill?"#3c4043":"#9aa0a6"):"#f5f5f5");
if(!c)return picked;
if(c.toLowerCase()===state.primary.toLowerCase())return picked;
return c}
function previewColor(c){var n=parseInt(c.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;return ((0.2126*r+0.7152*g+0.0722*b)/255>0.92)?"#111827":c}
function svg(ic,size,picked,grid,bg){var p="";for(var i=0;i<ic.paths.length;i++){var c=fillFor(ic,i,picked,grid);p+=ic.stroke?'<path d="'+ic.paths[i]+'" fill="none" stroke="'+c+'" stroke-width="'+ic.stroke+'" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="'+ic.paths[i]+'" fill="'+c+'" fill-rule="evenodd"/>'}
return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24">'+(bg?'<rect width="24" height="24" fill="'+bg+'"/>':"")+p+"</svg>"}
function render(){var a=idxs(),g=$("#grid"),h="",n=Math.min(state.shown,a.length);
$("#count").textContent="4348+ icons";
for(var j=0;j<n;j++){var i=a[j],ic=D[i],locked=(i>=4004&&i<4111||i>=4132&&i<4152);
h+='<button class="card'+(i===state.cur?" sel":"")+'" data-i="'+i+'"><span class="badges">'+(i>=4004?'<span class="b new">NEW</span>'+(locked?'<span class="b lock">LOCKED</span>':""):"")+'</span><span class="ic">'+svg(ic,40,primary(ic),true)+'</span><span class="nm">'+ic.name+'.xml</span><span class="no">#'+(i+1)+"</span></button>";}
g.innerHTML=h||'<p class="empty">No icons found</p>';
var cards=g.querySelectorAll(".card");for(var k=0;k<cards.length;k++)cards[k].onclick=function(){var i=+this.dataset.i;showAdThen(function(){open(i)})}}
function lockedNow(){return (state.cur>=4004&&state.cur<4111||state.cur>=4132&&state.cur<4152)&&state.unlockedFor!==state.cur}
function open(i){state.cur=i;state.unlockedFor=-1;var ic=D[i];state.primary=primary(ic);state.color=state.primary;state.tab="android";state.fmt="xml";state.size=24;
$("#detail").classList.add("open");document.body.classList.add("detail-open");render();$("#dname").textContent=ic.name.charAt(0).toUpperCase()+ic.name.slice(1);$("#dno").textContent=ic.name+".xml · #"+(i+1)+" of 4348+";$("#dicon").innerHTML=svg(ic,34,state.primary,true);
$("#picker").value=state.color;$("#hex").textContent=state.color.toUpperCase();$("#unlockbox").style.display=(i>=4004&&i<4111||i>=4132&&i<4152)?"block":"none";$("#codein").value="";$("#err").textContent="";updateDetail()}
function close(){state.unlockedFor=-1;state.cur=null;$("#detail").classList.remove("open");document.body.classList.remove("detail-open");render()}
function xmlCode(ic){var s='<vector xmlns:android="http://schemas.android.com/apk/res/android"\n    android:width="'+state.size+'dp"\n    android:height="'+state.size+'dp"\n    android:viewportWidth="24"\n    android:viewportHeight="24">\n';
for(var i=0;i<ic.paths.length;i++){var fc=fillFor(ic,i,state.color,false),cc=fc.toLowerCase()==="#000000"?"@android:color/black":fc;s+=ic.stroke?'    <path\n        android:fillColor="@android:color/transparent"\n        android:strokeColor="'+cc+'"\n        android:strokeWidth="'+ic.stroke+'"\n        android:strokeLineCap="round"\n        android:strokeLineJoin="round"\n        android:pathData="'+ic.paths[i]+'"/>\n':'    <path\n        android:fillColor="'+cc+'"\n        android:fillType="evenOdd"\n        android:pathData="'+ic.paths[i]+'"/>\n'}
return s+"</vector>"}
function composeCode(ic){var s="val "+ic.name.replace(/[^a-zA-Z0-9]/g,"")+"Icon: ImageVector\n    get() = ImageVector.Builder(\n        name = \""+ic.name+"\", defaultWidth = "+state.size+".dp,\n        defaultHeight = "+state.size+".dp, viewportWidth = 24f,\n        viewportHeight = 24f\n    ).apply {\n";
for(var i=0;i<ic.paths.length;i++){var hx=fillFor(ic,i,state.color,false).slice(1).toUpperCase();s+=ic.stroke?'        path(fill = null, stroke = SolidColor(Color(0xFF'+hx+')),\n            strokeLineWidth = '+ic.stroke+'f, strokeLineCap = StrokeCap.Round,\n            strokeLineJoin = StrokeJoin.Round) {\n            addPathNodes("'+ic.paths[i]+'")\n        }\n':'        path(fill = SolidColor(Color(0xFF'+hx+'))) {\n            addPathNodes("'+ic.paths[i]+'")\n        }\n'}
return s+"    }.build()"}

function codeTexts(ic){var cap=ic.name.charAt(0).toUpperCase()+ic.name.slice(1),hex=state.color.replace("#","").toUpperCase(),sp="";
for(var i=0;i<ic.paths.length;i++){var c2=fillFor(ic,i,state.color,false);sp+=ic.stroke?'  <path d="'+ic.paths[i]+'" fill="none" stroke="'+c2+'" stroke-width="'+ic.stroke+'" stroke-linecap="round" stroke-linejoin="round"/>\n':'  <path d="'+ic.paths[i]+'" fill="'+c2+'" fill-rule="evenodd"/>\n'}
return{webImg:'<img src="'+ic.name+'.svg" width="'+state.size+'" height="'+state.size+'" alt="'+ic.name+'" />',
webSvg:'<svg xmlns="http://www.w3.org/2000/svg" width="'+state.size+'" height="'+state.size+'" viewBox="0 0 24 24">\n'+sp+"</svg>",
androidUse:"<ImageView ...\n"+'    android:src="@drawable/'+ic.name+'"\n'+"/>",
androidXml:xmlCode(ic),
composeUse:"Icon(\n    imageVector = "+cap+"Icon,\n"+'    contentDescription = "'+ic.name+'",\n'+"    modifier = Modifier.size("+state.size+".dp),\n    tint = Color(0xFF"+hex+")\n)",
composeDef:composeCode(ic),
appleSwift:'UIImage(named: "'+ic.name+'")',
appleObjc:'[UIImage imageNamed:@"'+ic.name+'"]'}}
function copyText(text,btn){function done(){if(!btn)return;var l=btn.querySelector("span");if(!l)return;var o=l.textContent;l.textContent="Copied!";setTimeout(function(){l.textContent=o},1200)}
function fb(){var a=document.createElement("textarea");a.value=text;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove();done()}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done).catch(fb);else fb()}
function updateDetail(){if(state.cur===null)return;var ic=D[state.cur],lk=lockedNow();
$("#previewIcon").innerHTML=svg(ic,Math.max(40,Math.min(96,state.size*3)),previewColor(state.color),false);
$("#sizeval").textContent=state.size;
var tabs=document.querySelectorAll(".tab");for(var i=0;i<tabs.length;i++)tabs[i].classList.toggle("on",tabs[i].dataset.t===state.tab);
$("#websection").style.display=state.tab==="web"?"block":"none";
$("#androidsection").style.display=state.tab==="android"?"block":"none";
$("#applesection").style.display=state.tab==="apple"?"block":"none";
$("#xmlsection").style.display=state.fmt==="xml"?"block":"none";
$("#composesection").style.display=state.fmt==="compose"?"block":"none";
$("#webBgNote").textContent=state.bg==="white"?"White background shoho save hobe — dark gallery ba share sheet-eo icon clear dekhabe.":"Dark background shoho save hobe — light gallery ba share sheet-eo icon clear dekhabe.";
var texts=codeTexts(ic),boxes=document.querySelectorAll("[data-code]");
for(var b=0;b<boxes.length;b++)boxes[b].textContent=lk?"Locked — enter the unlock code to view code.":(texts[boxes[b].dataset.code]||"");
var cbs=document.querySelectorAll(".copybtn");for(var c=0;c<cbs.length;c++)cbs[c].disabled=lk;
$("#copyPreview").disabled=lk;$("#dlSvg").disabled=lk;
$("#dl").innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16"/></svg>'+"<span>"+(lk?"Download PNG":("Download "+(state.tab==="web"?"SVG":state.tab==="android"?"XML":"PNG")))+"</span>";
$("#locknote").style.display=lk?"block":"none";
$("#unlockbox").style.display=(state.cur>=4004&&state.cur<4111||state.cur>=4132&&state.cur<4152)&&lk?"block":"none"}
function save(name,blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400)}
function bgColor(){return state.bg==="white"?"#ffffff":"#111827"}
function exportSVG(){var ic=D[state.cur];save(ic.name+".svg",new Blob([svg(ic,512,state.color,false,bgColor())],{type:"image/svg+xml"}))}
function exportPNG(){var ic=D[state.cur],img=new Image(),s=svg(ic,512,state.color,false,bgColor());
img.onload=function(){var c=document.createElement("canvas");c.width=c.height=512;c.getContext("2d").drawImage(img,0,0,512,512);c.toBlob(function(b){save(ic.name+".png",b)})};
img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h}
document.addEventListener("DOMContentLoaded",function(){
loadChunks();
$("#search").addEventListener("input",function(){state.q=this.value;state.shown=120;render()});
$("#sort").addEventListener("change",function(){state.sort=this.value;state.shown=120;render()});
new IntersectionObserver(function(e){if(e[0].isIntersecting){state.shown+=120;render()}}).observe($("#sentinel"));
$("#close").onclick=close;$("#detail").addEventListener("click",function(e){if(e.target===this)close()});
var tabs=document.querySelectorAll(".tab");for(var i=0;i<tabs.length;i++)tabs[i].onclick=function(){state.tab=this.dataset.t;updateDetail()};
$("#minus").onclick=function(){state.size=Math.max(12,state.size-4);updateDetail()};
$("#plus").onclick=function(){state.size=Math.min(64,state.size+4);updateDetail()};
$("#picker").addEventListener("input",function(){state.color=this.value;$("#hex").textContent=this.value.toUpperCase();updateDetail()});
$("#reset").onclick=function(){state.color=state.primary;$("#picker").value=state.color;$("#hex").textContent=state.color.toUpperCase();updateDetail()};
var bgs=document.querySelectorAll("[data-bg]");for(var j=0;j<bgs.length;j++)bgs[j].onclick=function(){state.bg=this.dataset.bg;var all=document.querySelectorAll("[data-bg]");for(var k=0;k<all.length;k++)all[k].classList.toggle("on",all[k]===this);updateDetail()};
var fmts=document.querySelectorAll("[data-fmt]");for(var m=0;m<fmts.length;m++)fmts[m].onclick=function(){state.fmt=this.dataset.fmt;var all=document.querySelectorAll("[data-fmt]");for(var k=0;k<all.length;k++)all[k].classList.toggle("on",all[k]===this);updateDetail()};
$("#dlSvg").onclick=function(){if(!lockedNow())exportSVG()};
$("#dlPng").onclick=exportPNG;
var copyBtns=document.querySelectorAll(".copybtn");for(var n=0;n<copyBtns.length;n++)copyBtns[n].onclick=function(){if(!lockedNow())copyText(codeTexts(D[state.cur])[this.dataset.copy]||"",this)};
$("#copyPreview").onclick=function(){if(lockedNow())return;var key=state.tab==="web"?"webSvg":state.tab==="apple"?"appleSwift":state.fmt==="compose"?"composeDef":"androidXml";copyText(codeTexts(D[state.cur])[key],null)};
$("#dl").onclick=function(){if(lockedNow()||state.tab==="apple")exportPNG();else if(state.tab==="web")exportSVG();else save(D[state.cur].name+".xml",new Blob([xmlCode(D[state.cur])],{type:"text/xml"}))};
$("#unlock").onclick=function(){var v=$("#codein").value.trim().toLowerCase();
if(hash(v)===2861512092){state.unlockedFor=state.cur;$("#err").textContent="";updateDetail()}
else $("#err").textContent="Wrong code"};
var catL={all:"All icons",ui:"UI actions",social:"Social & brand",ai:"AI logos",payment:"Payment",locked:"Premium locked",free:"Free"};
function setCat(c){state.cat=c;state.shown=120;var bs=document.querySelectorAll("[data-cat]");for(var i=0;i<bs.length;i++)bs[i].classList.toggle("on",bs[i].dataset.cat===c);var l=$("#dcatlabel");if(l)l.textContent=catL[c]||"All icons";render()}
var cbs2=document.querySelectorAll("[data-cat]");for(var ci=0;ci<cbs2.length;ci++)cbs2[ci].onclick=function(){setCat(this.dataset.cat)};
var fb2=$("#dfilters");if(fb2)fb2.onclick=function(){document.body.classList.toggle("noside");fb2.textContent=document.body.classList.contains("noside")?"Filters":"\u00d7 Filters"};
var fl=$("#dfill");if(fl)fl.onchange=function(){state.fill=fl.checked;render()};
[["#dweight","#dweightv",""],["#dgrade","#dgradev",""],["#doptical","#dopticalv","px"]].forEach(function(t){var el=$(t[0]),lab=$(t[1]);if(!el)return;el.oninput=function(){lab.textContent=el.value+t[2];if(t[0]==="#doptical")document.documentElement.style.setProperty("--dicon",(28+(+el.value-20))+"px")}});
var ra=$("#dresetall");if(ra)ra.onclick=function(){$("#search").value="";state.q="";if(fl){fl.checked=true;state.fill=true}[["#dweight","#dweightv","400",""],["#dgrade","#dgradev","0",""],["#doptical","#dopticalv","24","px"]].forEach(function(t){var el=$(t[0]);if(el){el.value=t[2];$(t[1]).textContent=t[2]+t[3]}});document.documentElement.style.setProperty("--dicon","36px");setCat("all")};
function syncSort(){var o=document.querySelector('#sort option[value="popular"]');if(o)o.textContent=isDesk()?"Most popular":"Popular first"}
syncSort();window.matchMedia("(min-width:1024px)").addEventListener("change",function(){syncSort();render()});

});
})();

/* ===== Fonts / Noto / Knowledge / FAQ sections =====
   100+ Google Fonts, 30+ languages. Font CSS is lazy-loaded per row
   (IntersectionObserver) so the Icons page stays fast. */
(function(){
"use strict";
var SAMPLES={"English": "Everyone has the right to freedom of thought", "Bangla": "সকল মানুষ স্বাধীনভাবে জন্মগ্রহণ করে", "Hindi": "सभी मनुष्यों को गौरव और अधिकार प्राप्त हैं", "Urdu": "تمام انسان آزاد اور برابر پیدا ہوئے ہیں", "Arabic": "يولد جميع الناس أحراراً ومتساوين", "Tamil": "மனிதர்கள் அனைவரும் சுதந்திரமாகப் பிறந்தவர்கள்", "Telugu": "మానవులందరూ స్వతంత్రులుగా జన్మించారు", "Malayalam": "എല്ലാ മനുഷ്യരും സ്വതന്ത്രരായി ജനിക്കുന്നു", "Kannada": "ಎಲ್ಲಾ ಮನುಷ್ಯರು ಸ್ವತಂತ್ರರಾಗಿ ಜನಿಸಿದ್ದಾರೆ", "Gujarati": "બધા મનુષ્યો સ્વતંત્ર જન્મ્યા છે", "Punjabi": "ਸਾਰੇ ਮਨੁੱਖ ਸੁਤੰਤਰ ਪੈਦਾ ਹੋਏ ਹਨ", "Japanese": "すべての人間は自由であり、平等である", "Korean": "모든 사람은 자유롭고 평등하게 태어났다", "Chinese": "人人生而自由，在尊严和权利上一律平等", "Thai": "มนุษย์ทั้งหลายเกิดมาอิสระและเสมอภาคกัน", "Russian": "Все люди рождаются свободными и равными", "Ukrainian": "Всі люди народжуються вільними і рівними", "Greek": "Όλοι οι άνθρωποι γεννιούνται ελεύθεροι", "Spanish": "Todos los seres humanos nacen libres e iguales", "French": "Tous les êtres humains naissent libres et égaux", "German": "Alle Menschen sind frei und gleich an Würde", "Portuguese": "Todos os seres humanos nascem livres e iguais", "Turkish": "Bütün insanlar özgür ve eşit doğarlar", "Vietnamese": "Mọi người sinh ra đều tự do và bình đẳng", "Italian": "Tutti gli esseri umani nascono liberi ed eguali", "Dutch": "Alle mensen worden vrij en gelijk geboren", "Swedish": "Alla människor är födda fria och lika", "Polish": "Wszyscy ludzie rodzą się wolni i równi", "Czech": "Všichni lidé se rodí svobodní a sobě rovní", "Hebrew": "כל בני האדם נולדו חופשיים ושווים", "Persian": "همهٔ انسان‌ها آزاد و برابر به دنیا می‌آیند", "Armenian": "Բոլոր մարդիկ ծնվում են ազատ և հավասար", "Georgian": "ყველა ადამიანი იბადება თავისუფალი და თანასწორი", "Khmer": "មនុស្សទាំងអស់កើតមកមានសេរីភាព", "Lao": "ມະນຸດທຸກຄົນເກີດມາມີອິດສະລະພາບ", "Myanmar": "လူသားအားလုံးသည် လွတ်လပ်စွာ မွေးဖွားလာကြသည်", "Sinhala": "සියලු මනුෂ්‍යයෝ නිදහස්ව උපත ලබති", "Nepali": "सबै मानिसहरू स्वतन्त्र जन्मिएका छन्", "Marathi": "सर्व मानव मुक्त आणि समान जन्मले आहेत", "Amharic": "ሰዎች ሁሉ ነፃ ሆነው ተወልደዋል", "Mongolian": "ᠪᠦᠬᠦ ᠬᠦᠮᠦᠨ ᠴᠢᠯᠥᠭᠡᠲᠡᠢ ᠲᠥᠷᠥᠵᠦ", "Tibetan": "མི་རིགས་ཐམས་ཅད་རང་དབང་དང་ལྡན་པར་སྐྱེས་པ་རེད།"};
var FONTS=[["Inter", "Business", "English"], ["Roboto", "Business", "English"], ["Montserrat", "Business", "English"], ["Work Sans", "Business", "English"], ["DM Sans", "Business", "English"], ["Source Sans 3", "Business", "English"], ["Ubuntu", "Business", "English"], ["Fira Sans", "Business", "English"], ["Barlow", "Business", "English"], ["Archivo", "Business", "English"], ["Libre Franklin", "Business", "English"], ["Public Sans", "Business", "English"], ["IBM Plex Sans", "Business", "English"], ["Josefin Sans", "Business", "English"], ["Open Sans", "Calm", "English"], ["Lato", "Calm", "English"], ["Merriweather", "Calm", "English"], ["Nunito", "Calm", "English"], ["Quicksand", "Calm", "English"], ["Lora", "Calm", "English"], ["Crimson Pro", "Calm", "English"], ["EB Garamond", "Calm", "English"], ["Domine", "Calm", "English"], ["Vollkorn", "Calm", "English"], ["Spectral", "Calm", "English"], ["Bitter", "Calm", "English"], ["Arvo", "Calm", "English"], ["Zilla Slab", "Calm", "English"], ["Poppins", "Playful", "English"], ["Rubik", "Playful", "English"], ["Comfortaa", "Playful", "English"], ["Lobster", "Playful", "English"], ["Raleway", "Fancy", "English"], ["Playfair Display", "Fancy", "English"], ["Dancing Script", "Fancy", "English"], ["Caveat", "Fancy", "English"], ["Great Vibes", "Fancy", "English"], ["Satisfy", "Fancy", "English"], ["Cinzel", "Fancy", "English"], ["Abril Fatface", "Fancy", "English"], ["DM Serif Display", "Fancy", "English"], ["Oswald", "Loud", "English"], ["Bebas Neue", "Loud", "English"], ["Anton", "Loud", "English"], ["Pacifico", "Artistic", "English"], ["Manrope", "Futuristic", "English"], ["Space Grotesk", "Futuristic", "English"], ["JetBrains Mono", "Business", "English"], ["Noto Sans", "Business", "English"], ["Noto Serif", "Business", "English"], ["IBM Plex Serif", "Business", "English"], ["Hind Siliguri", "Calm", "Bangla"], ["Noto Sans Bengali", "Calm", "Bangla"], ["Noto Serif Bengali", "Calm", "Bangla"], ["Tiro Bangla", "Calm", "Bangla"], ["Baloo Da 2", "Playful", "Bangla"], ["Hind", "Calm", "Hindi"], ["Noto Sans Devanagari", "Calm", "Hindi"], ["Tiro Devanagari Hindi", "Calm", "Hindi"], ["Rajdhani", "Loud", "Hindi"], ["Noto Nastaliq Urdu", "Calm", "Urdu"], ["Gulzar", "Calm", "Urdu"], ["Noto Sans Arabic", "Calm", "Arabic"], ["Noto Naskh Arabic", "Calm", "Arabic"], ["Amiri", "Calm", "Arabic"], ["Cairo", "Business", "Arabic"], ["Tajawal", "Business", "Arabic"], ["Almarai", "Business", "Arabic"], ["Noto Sans Tamil", "Calm", "Tamil"], ["Hind Madurai", "Calm", "Tamil"], ["Catamaran", "Calm", "Tamil"], ["Mukta Malar", "Calm", "Tamil"], ["Baloo Thambi 2", "Playful", "Tamil"], ["Noto Sans Telugu", "Calm", "Telugu"], ["Hind Guntur", "Calm", "Telugu"], ["Mandali", "Calm", "Telugu"], ["Baloo Tammudu 2", "Playful", "Telugu"], ["Noto Sans Malayalam", "Calm", "Malayalam"], ["Manjari", "Calm", "Malayalam"], ["Gayathri", "Calm", "Malayalam"], ["Baloo Chettan 2", "Playful", "Malayalam"], ["Noto Sans Kannada", "Calm", "Kannada"], ["Akshar", "Calm", "Kannada"], ["Baloo Tamma 2", "Playful", "Kannada"], ["Noto Sans Gujarati", "Calm", "Gujarati"], ["Hind Vadodara", "Calm", "Gujarati"], ["Mukta Vaani", "Calm", "Gujarati"], ["Baloo Bhai 2", "Playful", "Gujarati"], ["Noto Sans Gurmukhi", "Calm", "Punjabi"], ["Mukta Mahee", "Calm", "Punjabi"], ["Baloo Paaji 2", "Playful", "Punjabi"], ["Noto Sans JP", "Business", "Japanese"], ["Zen Kaku Gothic New", "Business", "Japanese"], ["Noto Serif JP", "Calm", "Japanese"], ["M PLUS Rounded 1c", "Playful", "Japanese"], ["Noto Sans KR", "Business", "Korean"], ["Nanum Gothic", "Business", "Korean"], ["Noto Serif KR", "Calm", "Korean"], ["Jua", "Playful", "Korean"], ["Noto Sans SC", "Business", "Chinese"], ["Noto Sans TC", "Business", "Chinese"], ["Noto Serif SC", "Calm", "Chinese"], ["Ma Shan Zheng", "Artistic", "Chinese"], ["Kanit", "Business", "Thai"], ["Prompt", "Business", "Thai"], ["Mitr", "Business", "Thai"], ["Sarabun", "Calm", "Thai"], ["Noto Sans Thai", "Calm", "Thai"], ["PT Sans", "Business", "Russian"], ["Play", "Business", "Russian"], ["Exo 2", "Business", "Russian"], ["PT Serif", "Calm", "Russian"], ["Russo One", "Loud", "Russian"], ["Tenor Sans", "Calm", "Ukrainian"], ["Cormorant", "Calm", "Ukrainian"], ["GFS Didot", "Fancy", "Greek"], ["Inter Tight", "Business", "Greek"], ["Fira Sans Extra Condensed", "Business", "Greek"], ["Asap", "Business", "Spanish"], ["Cabin", "Business", "Spanish"], ["Hanken Grotesk", "Business", "Spanish"], ["Libre Baskerville", "Fancy", "French"], ["Cormorant Garamond", "Fancy", "French"], ["IBM Plex Sans Condensed", "Business", "German"], ["Fira Code", "Business", "German"], ["Sora", "Futuristic", "Portuguese"], ["Bricolage Grotesque", "Futuristic", "Portuguese"], ["Plus Jakarta Sans", "Business", "Turkish"], ["Urbanist", "Business", "Turkish"], ["Be Vietnam Pro", "Business", "Vietnamese"], ["Lexend", "Business", "Vietnamese"], ["Fraunces", "Fancy", "Italian"], ["Instrument Sans", "Business", "Italian"], ["Figtree", "Business", "Dutch"], ["Outfit", "Business", "Dutch"], ["Schibsted Grotesk", "Business", "Swedish"], ["Archivo Narrow", "Business", "Polish"], ["Spectral SC", "Fancy", "Polish"], ["Barlow Condensed", "Loud", "Czech"], ["IBM Plex Mono", "Business", "Czech"], ["Heebo", "Business", "Hebrew"], ["Assistant", "Business", "Hebrew"], ["Frank Ruhl Libre", "Calm", "Hebrew"], ["Vazirmatn", "Calm", "Persian"], ["Estedad", "Calm", "Persian"], ["Noto Sans Armenian", "Calm", "Armenian"], ["Noto Serif Armenian", "Calm", "Armenian"], ["Noto Sans Georgian", "Calm", "Georgian"], ["Noto Serif Georgian", "Calm", "Georgian"], ["Noto Sans Khmer", "Calm", "Khmer"], ["Battambang", "Calm", "Khmer"], ["Noto Sans Lao", "Calm", "Lao"], ["Noto Serif Lao", "Calm", "Lao"], ["Noto Sans Myanmar", "Calm", "Myanmar"], ["Padauk", "Calm", "Myanmar"], ["Noto Sans Sinhala", "Calm", "Sinhala"], ["Abhaya Libre", "Calm", "Sinhala"], ["Tiro Devanagari Sanskrit", "Calm", "Nepali"], ["Baloo 2", "Playful", "Marathi"], ["Mukta", "Calm", "Marathi"], ["Noto Sans Ethiopic", "Calm", "Amharic"], ["Abyssinica SIL", "Calm", "Amharic"], ["Noto Sans Mongolian", "Calm", "Mongolian"], ["Noto Serif Tibetan", "Calm", "Tibetan"]]; /* [name, feeling, language] */
var LANGS=[];FONTS.forEach(function(f){if(LANGS.indexOf(f[2])<0)LANGS.push(f[2])});
LANGS.sort(function(a,b){return a==="Bangla"?-1:b==="Bangla"?1:a<b?-1:1});
var NOTO=FONTS.filter(function(f){return f[0].indexOf("Noto ")===0})
 .map(function(f){return [f[0],f[2]]})
 .concat([["Noto Sans Display","English"],["Noto Serif Display","English"],
  ["Noto Sans Mono","English"],["Noto Color Emoji","Emoji"]]);
function $(s){return document.querySelector(s)}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function famUrl(n){return "https://fonts.googleapis.com/css2?family="+n.replace(/ /g,"+")+"&display=swap"}
/* --- lazy font CSS loading: one <link> per family, only when its row nears the viewport --- */
var loaded={},pending=[],flushT=null;
function flushFonts(){
 flushT=null;if(!pending.length)return;
 var batch=pending.splice(0,20);
 var l=document.createElement("link");l.rel="stylesheet";
 l.href="https://fonts.googleapis.com/css2?"+batch.map(function(n){
  return "family="+n.replace(/ /g,"+")}).join("&")+"&display=swap";
 document.head.appendChild(l);
 if(pending.length)flushT=setTimeout(flushFonts,60);
}
function loadFont(n){
 if(loaded[n])return;loaded[n]=1;pending.push(n);
 if(!flushT)flushT=setTimeout(flushFonts,30);
}
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){
 es.forEach(function(e){if(e.isIntersecting){loadFont(e.target.dataset.font);io.unobserve(e.target)}})
},{rootMargin:"700px 0px"}):null;
function watchRows(scope){
 document.querySelectorAll(scope+" .font-row").forEach(function(r,i){
  if(io&&i>5)io.observe(r);else loadFont(r.dataset.font)});
}
function copyText(t,btn){function done(){if(btn){var o=btn.textContent;btn.textContent="Copied!";setTimeout(function(){btn.textContent=o},1400)}}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done).catch(function(){fallback()})}else fallback();
 function fallback(){var ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}ta.remove();done()}}
function cssFor(n){return "@import url('"+famUrl(n)+"');\n\nfont-family: '"+n+"', sans-serif;"}
function sampleFor(lang){return SAMPLES[lang]||SAMPLES.English}
function row(name,meta,tags,sample,size,color){
 return '<div class="font-row" data-font="'+esc(name)+'"><div class="font-meta"><b>'+esc(name)+'</b><span>'+esc(meta)+'</span>'+
 tags.map(function(t){return '<span class="font-tag">'+esc(t)+'</span>'}).join("")+
 '</div><div class="font-sample" dir="auto" style="font-family:\''+esc(name)+'\',sans-serif;font-size:'+size+'px'+(color?';color:'+color:'')+'">'+esc(sample)+'</div>'+
 '<div class="font-actions"><button data-copycss="'+esc(name)+'">Copy CSS</button>'+
 '<a target="_blank" rel="noopener" href="https://fonts.google.com/specimen/'+name.replace(/ /g,"+")+'">Google Fonts ↗</a></div></div>'}
var feel="All",lang="All",flimit=30,nlimit=30,fontsReady=false,notoReady=false;
function chips(id,vals,cur,fn){var el=$(id);if(!el)return;el.innerHTML=vals.map(function(v){return '<button data-v="'+esc(v)+'" class="'+(v===cur?"on":"")+'">'+esc(v)+'</button>'}).join("");
 el.querySelectorAll("button").forEach(function(b){b.onclick=function(){fn(b.dataset.v)}})}
function match(q,name,langName,feelName){
 return !q||name.toLowerCase().indexOf(q)>-1||langName.toLowerCase().indexOf(q)>-1||
  (feelName&&feelName.toLowerCase().indexOf(q)>-1)}
function renderFonts(){
 var q=($("#fsearch").value||"").trim().toLowerCase(),prev=$("#fpreview").value.trim(),
 size=$("#fsize").value,col=$("#fcolor").value;
 $("#fsizev").textContent=size+"px";
 var list=FONTS.filter(function(f){return (feel==="All"||f[1]===feel)&&(lang==="All"||f[2]===lang)&&match(q,f[0],f[2],f[1])});
 $("#fcount").textContent=list.length+" fonts · "+LANGS.length+" languages"+
  (lang!=="All"?" · "+lang:"")+(list.length>flimit?" · showing "+flimit:"");
 $("#fontlist").innerHTML=list.length?list.slice(0,flimit).map(function(f){
  return row(f[0],f[2]+" · Google Fonts",[f[1],f[2]],prev||sampleFor(f[2]),size,col)}).join("")+
  (list.length>flimit?'<button class="loadmore" id="fmore">Aro font dekhao ('+(list.length-flimit)+' baki)</button>':"")
  :'<p class="sec-count">Kono font pawa jay nai.</p>';
 var m=$("#fmore");if(m)m.onclick=function(){flimit+=30;renderFonts()};
 bindCopy("#fontlist");watchRows("#fontlist");
 chips("#ffeel",["All","Business","Calm","Playful","Fancy","Artistic","Loud","Futuristic"],feel,function(v){feel=v;flimit=30;renderFonts()});
 chips("#flang",["All"].concat(LANGS),lang,function(v){lang=v;flimit=30;renderFonts()});
}
function renderNoto(){
 var q=($("#nsearch").value||"").trim().toLowerCase();
 var list=NOTO.filter(function(f){return match(q,f[0],f[1],"")});
 var nl=[];NOTO.forEach(function(f){if(nl.indexOf(f[1])<0)nl.push(f[1])});
 var c=$("#ncount");if(c)c.textContent=list.length+" Noto fonts · "+nl.length+" languages";
 $("#notolist").innerHTML=list.length?list.slice(0,nlimit).map(function(f){
  return row(f[0],"Noto family · Google",[f[1]],f[1]==="Emoji"?"😀 🎉 ❤️ 🔥 👍":sampleFor(f[1]),34,"")}).join("")+
  (list.length>nlimit?'<button class="loadmore" id="nmore">Aro Noto font dekhao ('+(list.length-nlimit)+' baki)</button>':"")
  :'<p class="sec-count">Kono Noto font pawa jay nai.</p>';
 var m=$("#nmore");if(m)m.onclick=function(){nlimit+=30;renderNoto()};
 bindCopy("#notolist");watchRows("#notolist");
}
function bindCopy(scope){document.querySelectorAll(scope+" [data-copycss]").forEach(function(b){b.onclick=function(){copyText(cssFor(b.dataset.copycss),b)}})}
var ICON_ELS=["header",".bar","main","footer"];
function showSec(sec){
 document.body.classList.remove("sec-icons","sec-fonts","sec-noto","sec-knowledge","sec-faq");
 document.body.classList.add("sec-"+sec);
 document.querySelectorAll("[data-sec]").forEach(function(b){b.classList.toggle("on",b.dataset.sec===sec)});
 var isIcons=sec==="icons";
 ICON_ELS.forEach(function(s){var el=$(s);if(el)el.style.display=isIcons?"":"none"});
 ["fonts","noto","knowledge","faq"].forEach(function(s){var el=$("#sec-"+s);if(el)el.hidden=s!==sec});
 if(!isIcons){var c=$("#close");var d=$("#detail");if(d&&getComputedStyle(d).display!=="none"&&c)c.click()}
 if(sec==="fonts"&&!fontsReady){fontsReady=true;renderFonts()}
 if(sec==="noto"&&!notoReady){notoReady=true;renderNoto()}
 window.scrollTo(0,0);
}
document.addEventListener("DOMContentLoaded",function(){
 document.body.classList.add("sec-icons");if(window.innerWidth<1024)$("#fcolor").value="#f5f5f5";
 document.querySelectorAll("[data-sec]").forEach(function(b){b.onclick=function(){showSec(b.dataset.sec)}});
 ["#fsearch","#fpreview"].forEach(function(s){$(s).addEventListener("input",function(){flimit=30;renderFonts()})});
 $("#fsize").addEventListener("input",renderFonts);
 $("#fcolor").addEventListener("input",renderFonts);
 $("#nsearch").addEventListener("input",function(){nlimit=30;renderNoto()});
 /* fonts render lazily on first opening the Fonts/Noto section */
});
})();
