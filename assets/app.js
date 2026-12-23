(function(){
"use strict";
var K=[75,105,99,111,110,55,120,33,81,122],D=[],CH=[],loaded=0,totalChunks=window.__N||0;
var state={q:"",sort:"popular",shown:120,cur:null,tab:"android",fmt:"xml",size:24,color:"#000000",primary:"#000000",bg:"white",unlockedFor:-1,cat:"all",fill:true};
var $=function(s){return document.querySelector(s)};
function dec(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^K[i%K.length];return JSON.parse(new TextDecoder().decode(u))}
window.__c=function(s){try{var a=dec(s);for(var i=0;i<a.length;i++)D[a[i][0]]=a[i][1]}catch(e){}loaded++;render();if(loaded>=totalChunks)$("#loading").style.display="none"};
function loadChunks(){for(var i=0;i<totalChunks;i++){var sc=document.createElement("script");sc.src="assets/d"+(i<10?"0":"")+i+".js";sc.async=true;document.head.appendChild(sc)}}
function norm(s){return (s||"").toLowerCase().replace(/\s*\.(xml|svg|png)\s*$/,"").replace(/[\s_-]+/g,"")}
var AI=["claude","gemini","grok","deepseek","muse","chatgpt","copilot","perplexity","metaai","mistral"],PAY=["paypal","bkash","nagad","rocket2","rocket3","visa","mastercard","upay","cellfin","mcash","sendmoney2","sendmoney3","mobilerecharge","payment4","addmoney","billpay","saving","reward","paylater","transfermoney","cashout2"];
function bn(n){return n.replace(/\d+$/,"")}
function inCat(i,cat){cat=cat||state.cat;var n=D[i].name;
if(cat==="all")return true;if(cat==="ui")return i<4004;
if(cat==="locked")return i>=4004&&i<4111||i>=4132;
if(cat==="free")return!(i>=4004&&i<4111||i>=4132);
if(cat==="ai")return AI.indexOf(bn(n))>-1||AI.indexOf(n)>-1;
if(cat==="payment")return i>=4004&&PAY.some(function(x){return n===x||n===x+"2"||bn(n)===bn(x)&&i>=4004});
if(cat==="social")return i>=4004&&!inCat(i,"ai")&&!inCat(i,"payment")&&bn(n)!=="penis";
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
function svg(ic,size,picked,grid,bg){var p="";for(var i=0;i<ic.paths.length;i++)p+='<path d="'+ic.paths[i]+'" fill="'+fillFor(ic,i,picked,grid)+'" fill-rule="evenodd"/>';
return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24">'+(bg?'<rect width="24" height="24" fill="'+bg+'"/>':"")+p+"</svg>"}
function render(){var a=idxs(),g=$("#grid"),h="",n=Math.min(state.shown,a.length);
$("#count").textContent="4152+ icons";
for(var j=0;j<n;j++){var i=a[j],ic=D[i],locked=(i>=4004&&i<4111||i>=4132);
h+='<button class="card'+(i===state.cur?" sel":"")+'" data-i="'+i+'"><span class="badges">'+(i>=4004?'<span class="b new">NEW</span>'+(locked?'<span class="b lock">LOCKED</span>':""):"")+'</span><span class="ic">'+svg(ic,40,primary(ic),true)+'</span><span class="nm">'+ic.name+'.xml</span><span class="no">#'+(i+1)+"</span></button>"}
g.innerHTML=h||'<p class="empty">No icons found</p>';
var cards=g.querySelectorAll(".card");for(var k=0;k<cards.length;k++)cards[k].onclick=function(){open(+this.dataset.i)}}
function lockedNow(){return (state.cur>=4004&&state.cur<4111||state.cur>=4132)&&state.unlockedFor!==state.cur}
function open(i){state.cur=i;state.unlockedFor=-1;var ic=D[i];state.primary=primary(ic);state.color=state.primary;state.tab="android";state.fmt="xml";state.size=24;
$("#detail").classList.add("open");document.body.classList.add("detail-open");render();$("#dname").textContent=ic.name.charAt(0).toUpperCase()+ic.name.slice(1);$("#dno").textContent=ic.name+".xml · #"+(i+1)+" of 4152+";$("#dicon").innerHTML=svg(ic,34,state.primary,true);
$("#picker").value=state.color;$("#hex").textContent=state.color.toUpperCase();$("#unlockbox").style.display=(i>=4004&&i<4111||i>=4132)?"block":"none";$("#codein").value="";$("#err").textContent="";updateDetail()}
function close(){state.unlockedFor=-1;state.cur=null;$("#detail").classList.remove("open");document.body.classList.remove("detail-open");render()}
function xmlCode(ic){var s='<vector xmlns:android="http://schemas.android.com/apk/res/android"\n    android:width="'+state.size+'dp"\n    android:height="'+state.size+'dp"\n    android:viewportWidth="24"\n    android:viewportHeight="24">\n';
for(var i=0;i<ic.paths.length;i++){var fc=fillFor(ic,i,state.color,false);s+='    <path\n        android:fillColor="'+(fc.toLowerCase()==="#000000"?"@android:color/black":fc)+'"\n        android:fillType="evenOdd"\n        android:pathData="'+ic.paths[i]+'"/>\n'}
return s+"</vector>"}
function composeCode(ic){var s="val "+ic.name.replace(/[^a-zA-Z0-9]/g,"")+"Icon: ImageVector\n    get() = ImageVector.Builder(\n        name = \""+ic.name+"\", defaultWidth = "+state.size+".dp,\n        defaultHeight = "+state.size+".dp, viewportWidth = 24f,\n        viewportHeight = 24f\n    ).apply {\n";
for(var i=0;i<ic.paths.length;i++)s+='        path(fill = SolidColor(Color(0xFF'+fillFor(ic,i,state.color,false).slice(1).toUpperCase()+'))) {\n            addPathNodes("'+ic.paths[i]+'")\n        }\n';
return s+"    }.build()"}

function codeTexts(ic){var cap=ic.name.charAt(0).toUpperCase()+ic.name.slice(1),hex=state.color.replace("#","").toUpperCase(),sp="";
for(var i=0;i<ic.paths.length;i++)sp+='  <path d="'+ic.paths[i]+'" fill="'+fillFor(ic,i,state.color,false)+'" fill-rule="evenodd"/>\n';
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
$("#unlockbox").style.display=(state.cur>=4004&&state.cur<4111||state.cur>=4132)&&lk?"block":"none"}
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