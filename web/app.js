/* TEaG3 Arabic web UI. Catalog entries are demonstration data, not download sources. */
(() => {
  "use strict";
  const $ = (selector, root=document) => root.querySelector(selector);
  const content = $("#app-content");
  const title = $("#page-title");
  const toastNode = $("#toast");
  const titles = {home:"الرئيسية",games:"الألعاب",apps:"التطبيقات",themes:"الثيمات",updates:"التحديثات وDLC",downloads:"التنزيلات",files:"الملفات",search:"البحث",settings:"الإعدادات"};
  const themes = [
    ["ameer","أمير — Ameer",["#080B10","#76FF03","#00C8FF","#F5B942"]],
    ["cyberpunk","سايبربنك — Cyberpunk",["#0B0B0F","#FCEE09","#00E5FF","#FF304F"]],
    ["red-dead","ريد ديد 2 — Red Dead",["#17130F","#A64B2A","#D49A55","#D8C6A5"]],
    ["last-of-us","ذا لاست أوف أس — The Last of Us",["#151A16","#64745A","#A5A18E","#D6C9A8"]],
    ["horizon","هورايزن — Horizon",["#101B20","#00B8B0","#E58B42","#D8C6A4"]],
    ["ghost-of-tsushima","شبح تسوشيما — Ghost of Tsushima",["#111111","#9E2028","#C9A45C","#E8DFCE"]],
    ["assassin-mirage","أساسنز كريد: ميراج",["#101820","#286D70","#C5A46D","#E8E0D0"]]
  ];
  const games = [
    {id:"demo-homebrew-game-1",name:"لعبة تجريبية 01",type:"Homebrew",genre:"منصة",size:"120 MB",status:"عينة واجهة",icon:"◉",color:"#76FF03"},
    {id:"demo-homebrew-game-2",name:"لعبة تجريبية 02",type:"Freeware",genre:"ألغاز",size:"85 MB",status:"عينة واجهة",icon:"◇",color:"#00C8FF"},
    {id:"demo-owned-backup",name:"نسخة احتياطية يملكها المستخدم",type:"User backup",genre:"محلي",size:"—",status:"ملفاتك الخاصة",icon:"▣",color:"#F5B942"},
    {id:"demo-homebrew-game-3",name:"لعبة تجريبية 03",type:"Homebrew",genre:"أركيد",size:"64 MB",status:"عينة واجهة",icon:"✦",color:"#D49A55"}
  ];
  const apps = [
    {id:"app-file-manager",name:"مدير الملفات",desc:"أداة منزلية لإدارة الملفات المحلية",version:"مثال توضيحي",icon:"▤"},
    {id:"app-save-manager",name:"إدارة ملفات الحفظ",desc:"واجهة توضيحية لأدوات النسخ الاحتياطي",version:"مثال توضيحي",icon:"◫"},
    {id:"app-media-player",name:"مشغل الوسائط",desc:"عنصر واجهة لتطبيقات الوسائط",version:"مثال توضيحي",icon:"▶"},
    {id:"app-system-tools",name:"أدوات النظام",desc:"مساحة مخصصة لأدوات المطورين",version:"مثال توضيحي",icon:"⚙"}
  ];
  function readArray(key){try{const value=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(value)?value:[];}catch(_){return[];}}
  const state = {
    tab:"home", gameQuery:"", gameType:"all", sort:"name", globalQuery:"",
    queue:readArray("teag3-web-queue"),
    favorites:readArray("teag3-web-favorites")
  };
  function esc(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function toast(message){toastNode.textContent=message;toastNode.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>toastNode.classList.remove("show"),2400);}
  function setTab(tab){if(!titles[tab])return;state.tab=tab;document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));title.textContent=titles[tab];render();content.focus({preventScroll:true});}
  function sectionHead(name,sub="",action=""){return `<div class="section-head"><div><h2>${name}</h2>${sub?`<p>${sub}</p>`:""}</div>${action}</div>`;}
  function card(item,kind="game"){
    const favorite=state.favorites.includes(item.id);
    return `<article class="card"><div class="card-art" style="--art:${esc(item.color||"#76FF03")}">${esc(item.icon||"◈")}</div><div class="card-body"><div class="card-title">${esc(item.name)}</div><div class="card-meta">${esc(item.genre||item.desc||item.type||"عنصر تجريبي")} · ${esc(item.size||item.version||"")}</div><div class="card-actions"><button class="button small primary" data-action="details" data-id="${esc(item.id)}" data-kind="${kind}">التفاصيل</button><button class="button small" data-action="favorite" data-id="${esc(item.id)}" aria-label="المفضلة">${favorite?"★":"☆"}</button></div></div></article>`;
  }
  function home(){return `
    <section class="hero"><div class="hero-copy"><div class="hero-kicker">واجهة TEaG3 · إصدار الويب</div><h2>مكتبتك الرقمية،<br>بتجربة عربية موحّدة.</h2><p>بوابة مستقلة لاستعراض الألعاب والتطبيقات المنزلية وإدارة قوائمك. صُممت لتعمل باللمس ولوحة المفاتيح ويد التحكم، مع دعم الثيمات السبعة.</p><button class="button primary" data-go="games">استعراض المكتبة</button> <button class="button ghost" data-go="settings">تخصيص الواجهة</button></div></section>
    ${sectionHead("نظرة عامة","بيانات محلية تجريبية لتجربة الواجهة")}
    <div class="row-cards"><div class="stat-card"><strong>${games.length}</strong><span>عناصر ألعاب تجريبية</span></div><div class="stat-card"><strong>${apps.length}</strong><span>أدوات وتطبيقات توضيحية</span></div><div class="stat-card"><strong>${state.queue.length}</strong><span>عناصر في قائمة التنزيلات</span></div></div>
    ${sectionHead("مختارات المكتبة","عناصر تجريبية — لا تحتوي روابط تنزيل")}
    <div class="grid">${games.slice(0,4).map(g=>card(g)).join("")}</div>
    <div class="notice" style="margin-top:18px">تنبيه: هذه نسخة واجهة أولية. بيانات الكتالوج وروابط التنزيل غير مفعّلة بعد. استخدم فقط ملفاتك ونسخك الاحتياطية التي تملكها، أو التطبيقات المنزلية والمواد المجانية المصرّح بها.</div>`;
  }
  function gamesPage(){let items=games.filter(g=>(state.gameType==="all"||g.type===state.gameType)&&g.name.toLowerCase().includes(state.gameQuery.toLowerCase()));if(state.sort==="name")items.sort((a,b)=>a.name.localeCompare(b.name,"ar"));return `
    ${sectionHead("مكتبة الألعاب","استعراض وفرز عناصر المكتبة التجريبية")}
    <div class="toolbar"><input class="field search" id="game-query" placeholder="ابحث باسم اللعبة..." aria-label="ابحث باسم اللعبة" value="${esc(state.gameQuery)}"><select class="field" id="game-type" aria-label="نوع المحتوى"><option value="all">كل الأنواع</option><option>Homebrew</option><option>Freeware</option><option>User backup</option></select><select class="field" id="game-sort" aria-label="الترتيب"><option value="name">الاسم</option><option value="recent">الأحدث</option></select></div>
    <div class="grid">${items.map(g=>card(g)).join("")||'<div class="empty-state"><strong>لا توجد نتائج</strong>جرّب تغيير كلمات البحث أو عامل التصفية.</div>'}</div>
    <div class="notice" style="margin-top:18px">لن نوفر روابط لمحتوى محمي بحقوق النشر دون إذن. تكامل مصادر Homebrew وFreeware ونسخ المستخدم الاحتياطية سيضاف بعد اعتماد مصدر بيانات موثوق.</div>`;
  }
  function appsPage(){return `${sectionHead("التطبيقات المنزلية","أمثلة لتصنيف أدوات المطورين والتطبيقات الحرة")}<div class="grid">${apps.map(a=>card(a,"app")).join("")}</div><div class="notice" style="margin-top:18px">قائمة الأدوات هنا تجريبية. ستُربط لاحقاً بإصدارات المطورين الرسمية بعد التحقق من المصدر والترخيص.</div>`;}
  function themesPage(){const current=window.AmeerTheme.get().theme;return `${sectionHead("مركز الثيمات","سبعة أنماط لونية مع حفظ الاختيار على هذا الجهاز")}<div class="theme-grid">${themes.map(([id,name,colors])=>`<button class="theme-card" data-action="theme" data-theme="${id}" aria-pressed="${current===id}"><span class="swatches">${colors.map(c=>`<i style="--swatch:${c}"></i>`).join("")}</span><strong>${name}</strong><div class="card-meta">${current===id?"الثيم الحالي":"تطبيق الثيم"}</div></button>`).join("")}</div><div class="panel"><h3>تخصيص الألوان</h3><div class="toolbar"><label>اللون الرئيسي <input class="color-input" type="color" id="color-main" value="${window.AmeerTheme.get().overrides["--theme-accent"]||"#76ff03"}"></label><label>اللون الثانوي <input class="color-input" type="color" id="color-second" value="${window.AmeerTheme.get().overrides["--theme-accent-2"]||"#00c8ff"}"></label><button class="button" data-action="reset-theme">استعادة أمير</button></div></div>`;}
  function updatesPage(){return `${sectionHead("التحديثات وDLC","عرض توضيحي لحالة الألعاب المثبتة")}<div class="empty-state"><strong>لا توجد بيانات أجهزة متصلة في نسخة الويب</strong>سيعرض إصدار PS4 معلومات الإصدارات والتحديثات وDLC عند ربط واجهة النظام بمصدر بيانات محلي موثوق.</div><div class="panel"><h3>ما سيظهر في هذا التبويب</h3><div class="list"><div class="list-row"><span class="list-icon">↻</span><div class="list-main"><strong>إصدار اللعبة المثبت</strong><small>قراءة معلومات التطبيق المحلي</small></div></div><div class="list-row"><span class="list-icon">⬆</span><div class="list-main"><strong>التحديثات المتاحة</strong><small>مقارنة الإصدار المحلي بالمصدر الرسمي</small></div></div><div class="list-row"><span class="list-icon">＋</span><div class="list-main"><strong>المحتوى الإضافي DLC</strong><small>عرض المحتوى المصرّح به والمتوافق</small></div></div></div></div>`;}
  function downloadsPage(){return `${sectionHead("قائمة التنزيلات","واجهة إدارة قائمة التنزيل — التنفيذ الفعلي يحتاج خدمة PS4 أصلية")}<div class="toolbar"><button class="button" data-action="clear-queue" ${state.queue.length?"":"disabled"}>مسح القائمة</button></div>${state.queue.length?'<div class="list">'+state.queue.map((item,i)=>`<div class="list-row"><span class="list-icon">⇩</span><div class="list-main"><strong>${esc(item.name)}</strong><small>عنصر تجريبي · لم يبدأ أي نقل بيانات</small><div class="progress"><span style="--progress:0%"></span></div></div><button class="button small" data-action="remove-queue" data-index="${i}">إزالة</button></div>`).join("")+'</div>':'<div class="empty-state"><strong>قائمة التنزيلات فارغة</strong>أضف عناصر تجريبية من تبويب الألعاب لاختبار شكل القائمة.</div>'}<div class="notice" style="margin-top:18px">هذه القائمة تحفظ أسماء العناصر محلياً فقط ولا تنزّل ملفات. لن يتم عرض سرعة أو نسبة إنجاز وهمية.</div>`;}
  function filesPage(){return `${sectionHead("مدير الملفات","عرض معلومات حول حدود المتصفح وإدارة ملفات الجهاز")}<div class="row-cards"><div class="stat-card"><strong>WEB</strong><span>ملفات الموقع</span></div><div class="stat-card"><strong>USB</strong><span>غير متاح من المتصفح</span></div><div class="stat-card"><strong>PS4</strong><span>يتطلب إصدار PKG وصلاحيات GoldHEN</span></div></div><div class="panel"><h3>إدارة ملفاتك</h3><p class="card-meta" style="line-height:2">لا يستطيع موقع الويب قراءة قرص PS4 أو وحدات USB مباشرة. في تطبيق PS4 الأصلي سيُبنى هذا التبويب على واجهات النظام المصرّح بها لعرض ملفات المستخدم وملفات PKG التي يختارها بنفسه.</p><button class="button" data-action="pick-file">اختيار ملف من هذا الجهاز</button><input id="local-file" type="file" class="hidden" aria-label="اختيار ملف محلي"></div><div id="file-result" class="panel hidden"></div>`;}
  function searchPage(){return `${sectionHead("البحث الشامل","ابحث في عناصر الواجهة التجريبية")}<div class="toolbar"><input class="field search" id="global-query" placeholder="اسم لعبة أو تطبيق..." aria-label="البحث الشامل" value="${esc(state.globalQuery)}"></div><div id="search-results" class="grid">${searchResults()}</div>`;}
  function searchResults(){const q=state.globalQuery.trim().toLowerCase();const all=[...games.map(x=>({...x,kind:"game"})),...apps.map(x=>({...x,kind:"app"}))];const found=q?all.filter(x=>(x.name+" "+(x.desc||"")+" "+(x.type||"")).toLowerCase().includes(q)):all;return found.map(x=>card(x,x.kind)).join("")||'<div class="empty-state"><strong>لا توجد نتائج</strong>غيّر عبارة البحث.</div>';}
  function settingsPage(){const current=window.AmeerTheme.get().theme;return `${sectionHead("الإعدادات","خيارات نسخة الويب")}<div class="settings-grid"><section class="panel"><h3>المظهر</h3><div class="setting"><div><strong>الثيم الحالي</strong><small>${esc(themes.find(t=>t[0]===current)?.[1]||current)}</small></div><button class="button small" data-go="themes">تغيير</button></div><div class="setting"><div><strong>تقليل الحركة</strong><small>احترام إعدادات الجهاز</small></div><span class="tag">تلقائي</span></div></section><section class="panel"><h3>التطبيق</h3><div class="setting"><div><strong>اللغة</strong><small>العربية — RTL</small></div><span class="tag">مفعّلة</span></div><div class="setting"><div><strong>التثبيت كتطبيق ويب</strong><small>عند دعم المتصفح</small></div><button class="button small" data-action="install-pwa">تثبيت</button></div></section></div><div class="panel"><h3>حول TEaG3</h3><p class="card-meta" style="line-height:2">واجهة مستقلة قيد التطوير. لا تتصل بخدمات خارجية ولا تحتوي على مفاتيح أو بيانات اعتماد. عناصر الكتالوج المعروضة حالياً بيانات اختبارية.</p><div class="toolbar"><button class="button" data-action="export-settings">تصدير الإعدادات</button><button class="button" data-action="reset-all">إعادة ضبط بيانات الويب</button></div></div>`;}
  function render(){const views={home,games:gamesPage,apps:appsPage,themes:themesPage,updates:updatesPage,downloads:downloadsPage,files:filesPage,search:searchPage,settings:settingsPage};content.innerHTML=views[state.tab]();}
  function persistQueue(){localStorage.setItem("teag3-web-queue",JSON.stringify(state.queue));}
  function persistFavorites(){localStorage.setItem("teag3-web-favorites",JSON.stringify(state.favorites));}
  function details(id,kind){const item=(kind==="app"?apps:games).find(x=>x.id===id);if(!item)return;const add=kind==="game"&&item.type!=="User backup";if(add){state.queue.push({id:item.id,name:item.name});persistQueue();}toast(add?"أُضيف العنصر التجريبي إلى القائمة. لم يبدأ تنزيل فعلي.":item.desc||"هذه بطاقة معلومات تجريبية.");}
  document.addEventListener("click",event=>{
    const nav=event.target.closest("[data-tab]");if(nav){setTab(nav.dataset.tab);return;}
    const go=event.target.closest("[data-go]");if(go){setTab(go.dataset.go);return;}
    const action=event.target.closest("[data-action]");if(!action)return;
    switch(action.dataset.action){
      case "details":details(action.dataset.id,action.dataset.kind);break;
      case "favorite":state.favorites=state.favorites.includes(action.dataset.id)?state.favorites.filter(x=>x!==action.dataset.id):[...state.favorites,action.dataset.id];persistFavorites();render();break;
      case "theme":window.AmeerTheme.set(action.dataset.theme);render();toast("تم تغيير الثيم وحفظه.");break;
      case "reset-theme":window.AmeerTheme.reset();render();toast("تمت استعادة ثيم أمير.");break;
      case "clear-queue":state.queue=[];persistQueue();render();toast("تم مسح القائمة.");break;
      case "remove-queue":state.queue.splice(Number(action.dataset.index),1);persistQueue();render();break;
      case "pick-file":$("#local-file").click();break;
      case "install-pwa":if(deferredInstall){deferredInstall.prompt();deferredInstall=null;}else toast("يمكنك إضافة الموقع إلى الشاشة الرئيسية من قائمة المتصفح.");break;
      case "export-settings":{const blob=new Blob([JSON.stringify({theme:window.AmeerTheme.get(),favorites:state.favorites},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="teag3-settings.json";a.click();URL.revokeObjectURL(url);toast("تم تجهيز ملف الإعدادات.");break;}
      case "reset-all":if(confirm("إعادة ضبط قائمة التنزيل والمفضلة والثيم؟")){state.queue=[];state.favorites=[];persistQueue();persistFavorites();window.AmeerTheme.reset();render();toast("تمت إعادة ضبط بيانات الويب.");}break;
    }
  });
  document.addEventListener("input",event=>{
    if(event.target.id==="game-query"){state.gameQuery=event.target.value;const p=event.target.selectionStart;render();const el=$("#game-query");el.focus();el.setSelectionRange(p,p);}
    if(event.target.id==="global-query"){state.globalQuery=event.target.value;$("#search-results").innerHTML=searchResults();}
    if(event.target.id==="color-main")window.AmeerTheme.setColor("--theme-accent",event.target.value);
    if(event.target.id==="color-second")window.AmeerTheme.setColor("--theme-accent-2",event.target.value);
  });
  document.addEventListener("change",event=>{
    if(event.target.id==="game-type"){state.gameType=event.target.value;render();$("#game-type").value=state.gameType;}
    if(event.target.id==="game-sort"){state.sort=event.target.value;render();}
    if(event.target.id==="local-file"){const file=event.target.files?.[0];if(file){const box=$("#file-result");box.classList.remove("hidden");box.innerHTML=`<strong>${esc(file.name)}</strong><p class="card-meta">الحجم: ${(file.size/1048576).toFixed(2)} MB · هذا الملف لم يُرفع أو يُرسل إلى أي خادم.</p>`;}}
  });
  window.addEventListener("ameer-theme-change",()=>{if(state.tab==="themes"||state.tab==="settings")render();});
  let deferredInstall=null;
  window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredInstall=event;});
  if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
  // Keyboard navigation mirrors the PS4 controller mapping for browsers with keyboard events.
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"||event.key==="Backspace"){if(state.tab!=="home"){event.preventDefault();setTab("home");}}
    if(event.altKey&&event.key==="ArrowLeft"){event.preventDefault();const keys=Object.keys(titles);setTab(keys[(keys.indexOf(state.tab)+1)%keys.length]);}
    if(event.altKey&&event.key==="ArrowRight"){event.preventDefault();const keys=Object.keys(titles);setTab(keys[(keys.indexOf(state.tab)+keys.length-1)%keys.length]);}
  });
  // Gamepad support: standard mapping (Cross=0, Circle=1, D-pad=12..15).
  let previousCross=false,previousCircle=false,lastPadMove=0;
  function pollGamepad(){
    const pads=navigator.getGamepads?navigator.getGamepads():[];
    const pad=Array.from(pads).find(Boolean);
    if(pad){
      const target=document.activeElement;
      const editing=target&&(/^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName));
      const now=Date.now();
      if(!editing&&now-lastPadMove>190){
        const controls=[...document.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled)')];
        let index=controls.indexOf(target);
        if(index<0)index=controls.findIndex(el=>el.dataset.tab===state.tab);
        let delta=0;
        if(pad.buttons[12]?.pressed||pad.axes[1]<-0.65)delta=-1;
        else if(pad.buttons[13]?.pressed||pad.axes[1]>0.65)delta=1;
        else if(pad.buttons[14]?.pressed||pad.axes[0]<-0.65)delta=1;
        else if(pad.buttons[15]?.pressed||pad.axes[0]>0.65)delta=-1;
        if(delta&&controls.length){controls[(Math.max(0,index)+delta+controls.length)%controls.length].focus();lastPadMove=now;}
      }
      const cross=!!pad.buttons[0]?.pressed;
      if(cross&&!previousCross&&!editing)document.activeElement?.click?.();
      previousCross=cross;
      const circle=!!pad.buttons[1]?.pressed;
      if(circle&&!previousCircle&&!editing&&state.tab!=="home")setTab("home");
      previousCircle=circle;
    }else{previousCross=false;previousCircle=false;}
    requestAnimationFrame(pollGamepad);
  }
  window.addEventListener("gamepadconnected",()=>toast("تم التعرف على يد التحكم."));
  requestAnimationFrame(pollGamepad);
  render();
})();