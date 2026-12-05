

const $=s=>document.querySelector(s);
let lang='fr';try{lang=localStorage.getItem('eb_lang')||'fr'}catch(e){}
const LI={fr:0,en:1,ar:2},L=s=>{const a=s.split('|');return a[LI[lang]]||a[0]};
const TR={boss:'sûr de lui et gourmand|confident and food-loving|واثق ومحب للطعام',fresh:'frais et dynamique|fresh and lively|منعش ونشيط',cozy:'chaleureux et câlin|warm and cuddly|دافئ وحنون',calm:'calme et créatif|calm and creative|هادئ ومبدع',sweet:'doux et romantique|sweet and romantic|لطيف ورومانسي',sunny:'joyeux et solaire|joyful and sunny|مرح ومشرق',zen:'zen et paisible|zen and peaceful|هادئ ومسالم',party:'roi de la fête|the life of the party|نجم الحفلة'};
const CAT={m:'Plat|Meal|وجبة',s:'En-cas|Snack|وجبة خفيفة',d:'Boisson|Drink|مشروب',t:'Dessert|Dessert|حلوى'};
// nom|cat|prix DH|chaud|goût|humeur|trait|visage (ok:true = disponible) → modifier ici prix et disponibilité
const P=`Rocky|m|69|1|go|en|boss|😎
Don Carni|m|62|1|go|en|boss|😎
BBQ|m|72|1|go|en|boss|😎
Fungi|m|75|1|go|en|boss|😎
Pizza Lou|m|59|1|sa|ha|party|😋
Margherita|m|55|1|sa|ha|party|😋
Don Veggie|m|57|1|sa|ha|party|😋
Chicken Ranch|m|62|1|sa|ha|party|😋
Lucy|m|59|1|go|ro|cozy|🤗
Bolognese|m|55|1|go|ro|cozy|🤗
Pesto|m|54|1|go|ro|cozy|🤗
Marinara|m|52|1|go|ro|cozy|🤗
Steako|m|95|1|go|en|boss|😎
Salmon Steak|m|89|1|go|en|boss|😎
Dajajo|m|64|1|go|en|boss|😎
Shrimp Rio|m|79|1|go|en|boss|😎
Frido|s|26|1|sa|ha|party|😋
Cheezo|s|34|1|sa|ha|party|😋
Onion|s|28|1|sa|ha|party|😋
Mozzarella Sticks|s|32|1|sa|ha|party|😋
Caesar|m|49|0|li|st|fresh|😊
Green|m|45|0|li|st|fresh|😊
Tuna|m|47|0|li|st|fresh|😊
Cheesecake|t|36|0|sw|ro|sweet|🥰
Berry Pana|t|34|0|sw|ro|sweet|🥰
Chocolat|t|36|0|sw|ro|sweet|🥰
Tiramisu|t|38|0|sw|ro|sweet|🥰
Ice Coffee|d|28|0|sw|ha|sunny|😄
Milkshake|d|32|0|sw|ha|sunny|😄
Lemonade|d|26|0|sw|ha|sunny|😄
Mojito|d|29|0|sw|ha|sunny|😄`.split('\n').map((l,i)=>{const a=l.split('|');return{i,img:IMG[i],n:a[0],c:a[1],p:+a[2],hot:+a[3],ta:a[4],mo:a[5],tr:a[6],f:a[7],ok:true}});
const Q=[
['mood','Ton humeur du moment ?|Your mood right now?|ما هو مزاجك الآن؟',[['ha','😄','Heureux|Happy|سعيد'],['st','😵','Stressé|Stressed|متوتر'],['ti','😴','Fatigué|Tired|متعب'],['en','⚡','Énergique|Energetic|نشيط'],['ro','🥰','Romantique|Romantic|رومانسي']]],
['taste','Tes goûts ?|Your taste?|ما ذوقك؟',[['sw','🍬','Sucré|Sweet|حلو'],['sa','🧂','Salé|Salty|مالح'],['sp','🌶️','Épicé|Spicy|حار'],['li','🥗','Léger|Light|خفيف'],['go','🧀','Gourmand|Indulgent|دسم']]],
['crave','Tu as envie de…|You feel like…|ماذا تشتهي؟',[['m','🍔','Un repas|A meal|وجبة'],['s','🍟','Un en-cas|A snack|وجبة خفيفة'],['t','🍰','Un dessert|A dessert|حلوى'],['d','🥤','Une boisson|A drink|مشروب']]],
['temp','Chaud ou froid ?|Hot or cold?|ساخن أم بارد؟',[['1','🔥','Chaud|Hot|ساخن'],['0','🧊','Froid|Cold|بارد']]],
['bud','Ton budget ?|Your budget?|ميزانيتك؟',[['30','💸','Économique|Budget|اقتصادي'],['55','💰','Moyen|Medium|متوسط'],['999','💎','Premium|Premium|فاخر']]]];
const S={step:0,qi:0,a:{},rec:null,pick:null,photos:[],sel:-1,filt:0,acc:-1,frame:0,consent:false,cam:false,facing:'user',up:null,tk:null,busy:false};
const FILT=['none','sepia(.7) contrast(.9) brightness(1.05)','sepia(.3) saturate(1.3) hue-rotate(-12deg)','saturate(2) contrast(1.1)','hue-rotate(80deg) saturate(1.6)'];
const FN=['Normal|Normal|عادي','Rétro|Vintage|كلاسيكي','Chaleureux|Warm|دافئ','Coloré|Colorful|ألوان زاهية','Fantaisie|Playful|مرح'];
const ACC=['🕶️','🎩','👑','🥸','👨‍🍳'],ACN=['Lunettes|Glasses|نظارات','Chapeau|Hat|قبعة','Couronne|Crown|تاج','Moustache|Mustache|شارب','Chef|Chef|شيف'];
const FRN=['Aucun|None|بدون','EAT BOX|EAT BOX|EAT BOX','Ticket|Ticket|تذكرة'];
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',3200)};
const week=P[Math.floor(Date.now()/6048e5)%P.length];

function setLang(l){if(S.busy)return;lang=l;try{localStorage.setItem('eb_lang',l)}catch(e){}document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';if(S.step===5&&S.photos.length&&S.tk){if(document.getElementById("editCanvas")){editorUI();return}if(ed){ticketUI();return}makeTicket(false);return}render()}
function go(n){if(S.busy)return;S.step=n;if(n!=4)stopCam();render();scrollTo(0,0)}
function score(p,a){if(a.s)return Math.random();let s=Math.random()*.5;if(p.ta==a.taste)s+=3;if(p.mo==a.mood)s+=3;if(p.c==a.crave)s+=4;if(a.temp==null||p.hot==+a.temp)s+=2;if(p.p<=+(a.bud||999))s+=3;return s}
function compute(){
 const av=P.filter(p=>p.ok),r=av.map(p=>[p,score(p,S.a)]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);
 const food=r.find(p=>p.c!='d')||r[0],dr=r.find(p=>p.c=='d'&&p!=food)||r[1];
 S.rec={best:r[0]};S.pick=null}
function why(p){const m=(Q[0][2].find(o=>o[0]==S.a.mood)||[0,0,'😊'])[2],t=(Q[1][2].find(o=>o[0]==S.a.taste)||[0,0,'…'])[2];
 if(S.a.s)return L('Le hasard a bien fait les choses : {c} est {tr} !|Luck chose well: {c} is {tr}!|الحظ أحسن الاختيار: {c} {tr}!').replace('{c}',p.n).replace('{tr}',L(TR[p.tr]));
 return L('Tu es {m} et tu veux du {t} : {c} est {tr} comme toi !|You are {m} and want {t}: {c} is {tr} just like you!|أنت {m} وتريد {t}: {c} {tr} مثلك!').replace('{m}',L(m).toLowerCase()).replace('{t}',L(t).toLowerCase()).replace('{c}',p.n).replace('{tr}',L(TR[p.tr]))}
const characterColors=["#FFCA26", "#FFCA26", "#FFCA26", "#FFCA26", "#D42518", "#D42518", "#D42518", "#D42518", "#F86015", "#F86015", "#F86015", "#F86015", "#F86015", "#F86015", "#F86015", "#F86015", "#FFCA26", "#FFCA26", "#FFCA26", "#FFCA26", "#9ABC04", "#9ABC04", "#9ABC04", "#D42518", "#D42518", "#D42518", "#D42518", "#9ABC04", "#9ABC04", "#9ABC04", "#9ABC04"];
function prod(p,tag,i){return `<div style="--character-color:${characterColors[p.i]}" class="card ${S.pick&&S.pick.k==tag?'sel':''}" tabindex="0" onclick="choose('${tag}')"><span class="badge">${tag=='best'?L('Meilleur choix|Best match|الأفضل'):tag=='alt'?L('Alternative|Alternative|بديل'):L('Surprise|Surprise|مفاجأة')}</span><span class="face">${p.f}</span><img src="${p.img}" alt="${p.n}"><h3>${p.n}</h3><div class="dish">${L(DISH[p.i])}</div><div class="pr">${p.p} ${L('DH|MAD|د.م.')}</div><div class="ok">${p.ok?L('Disponible|Available|متوفر'):''} · ${L(CAT[p.c])}</div><div class="why">${why(p)}</div></div>`}
function choose(k){const R=S.rec;S.pick=k=='combo'?{k,items:R.combo,n:R.combo.map(x=>x.n).join(' + '),p:R.combo[0].p+R.combo[1].p}:{k,items:[R[k]],n:R[k].n,p:R[k].p};render()}

function render(){
 $('#footnote').textContent=L('Prototype restaurant · Prix indicatifs|Restaurant prototype · Sample prices|نموذج مطعم · أسعار استرشادية');
 $('#lang').innerHTML=['fr','en','ar'].map(l=>`<button class="${l==lang?'on':''}" onclick="setLang('${l}')">${({fr:"FR",en:"EN",ar:"العربية"})[l]}</button>`).join('');
 $('#bar').style.width=(S.step===6?0:[0,15,35,55,75,100][Math.min(S.step,5)])+'%';
 const A=$('#app');
 if(S.step==6){menuUI();return}
 if(S.step==0){A.innerHTML=`<div class="hero"><div><div class="eyebrow">${L('À table !|Made for your appetite|شهية طيبة')}</div><h1>${L('À chacun son plat.|Good food. Your mood.|لكل مزاج طبق')}</h1><p>${L('Une envie précise ou aucune idée ? Trouve ton plat, rencontre son personnage et garde un souvenir de ton passage.|Know what you want, or still deciding? Find your dish, meet its character and take home a little memory.|اختر طبقك وقابل شخصيته واحتفظ بذكرى جميلة.')}</p><div class="row"><button class="btn pri" onclick="S.a={};S.qi=0;go(1)">${L('Trouver mon plat|Find my dish|اختر طبقي')}</button><button class="btn" onclick="S.a={s:1};compute();go(3)">🎲 ${L('Surprends-moi !|Surprise me!|فاجئني!')}</button><button class="btn" onclick="go(6)">${L('Voir la carte|Browse menu|عرض القائمة')}</button></div><p class="note"> ${L('Personnage de la semaine|Character of the week|شخصية الأسبوع')} : <b>${week.n}</b> ${week.f}</p></div><div class="stick">${[0,4,8,16,20,27].map(i=>`<img src="${P[i].img}" alt="">`).join('')}</div></div>`;return}
 if(S.step==1){const [k,t,o]=Q[S.qi];A.innerHTML=`<p class="note">${L('Découvre ton profil gourmand|Discover your food mood|اكتشف ذوقك ومزاجك')} · ${S.qi+1}/${Q.length}</p><div class="steps"><i style="width:${(S.qi+1)/Q.length*100}%"></i></div><h2>${L(t)}</h2><div class="opts">${o.map(x=>`<button class="opt ${S.a[k]==x[0]?'sel':''}" onclick="ans('${k}','${x[0]}')"><span>${x[1]}</span>${L(x[2])}</button>`).join('')}</div><div class="row"><button class="btn" onclick="S.qi?S.qi--:S.step=0;render()">← ${L('Retour|Back|رجوع')}</button><button class="btn" onclick="S.a={s:1};compute();go(3)">🎲 ${L('Surprends-moi !|Surprise me!|فاجئني!')}</button></div>`;return}
 if(S.step==3){const R=S.rec,c=R.best;A.innerHTML=`<h2>${L('Notre suggestion pour toi|Our pick for you|اقتراحنا لك')} : ${c.n} ${c.f}</h2><p class="note">${L(TR[c.tr])}</p><div class="grid" style="max-width:420px;margin-inline:auto">${prod(R.best,'best')}</div><div class="row"><button class="btn" onclick="S.step=1;S.qi=0;render()">← ${L('Refaire le quiz|Retake quiz|أعد الاختبار')}</button><button class="btn pri" ${S.pick?'':'disabled'} onclick="go(4)">📸 ${L("Place aux photos !|Let's take a picture!|حان وقت التصوير!")}</button></div>`;return}
 if(S.step==4){photoUI();return}
 if(S.step==5)ticketUI()}
let menuCat='all';
function menuUI(){const A=$('#app');A.innerHTML=`<div class="eyebrow">EAT BOX / ${L('La carte|The menu|القائمة')}</div><h1>${L('À la carte|Explore the menu|اختر من القائمة')}</h1><p>${L('Choisis ton personnage et découvre ton plat.|Pick a character and discover your dish.|اختر شخصيتك وطبقك.')}</p><div class="menu-tabs">${['all','m','s','t','d'].map(k=>`<button class="${menuCat===k?'active':''}" onclick="menuCat='${k}';menuUI()">${k==='all'?L('Tout|All|الكل'):L(CAT[k])}</button>`).join('')}</div><div class="grid">${P.filter(p=>p.ok&&(menuCat==='all'||p.c===menuCat)).map(p=>`<article class="card menu-card" style="--character-color:${characterColors[p.i]}"><img src="${p.img}" alt="${p.n}"><h3>${p.n}</h3><div class="dish">${L(DISH[p.i])}</div><div class="pr">${p.p} ${L('DH|MAD|د.م.')}</div><button class="btn" onclick="pickMenu(${p.i})">${L('Choisir|Select|اختيار')}</button></article>`).join('')}</div><p class="notice">${L('Allergies ou intolérances ? Vérifie les ingrédients auprès du personnel avant de commander.|Allergies or intolerances? Confirm ingredients with restaurant staff before ordering.|هل لديك حساسية أو عدم تحمّل لبعض الأطعمة؟ تحقق من المكونات مع موظفي المطعم قبل الطلب.')}</p><button class="btn" onclick="go(0)">${L('Retour à l’accueil|Back to home|العودة إلى الصفحة الرئيسية')}</button>`}
const DISH=['Burger|Burger|برغر','Burger|Burger|برغر','Burger BBQ|BBQ burger|برغر بصلصة الباربكيو','Burger champignons|Mushroom burger|برغر بالفطر','Pizza|Pizza|بيتزا','Pizza Margherita|Margherita pizza|بيتزا مارغريتا','Pizza végétale|Vegetable pizza|بيتزا بالخضروات','Pizza poulet|Chicken pizza|بيتزا بالدجاج','Pâtes|Pasta|معكرونة','Pâtes bolognaise|Bolognese pasta|معكرونة بصلصة البولونيز','Pâtes pesto|Pesto pasta|معكرونة بصلصة البيستو','Pâtes marinara|Marinara pasta|معكرونة بصلصة المارينارا','Steak|Steak|شريحة لحم','Saumon|Salmon|سلمون','Poulet|Chicken|دجاج','Crevettes|Shrimp|روبيان','Frites|Fries|بطاطس مقلية','Snack fromage|Cheese snack|وجبة خفيفة بالجبن','Snack oignon|Onion snack|وجبة خفيفة بالبصل','Bâtonnets mozzarella|Mozzarella sticks|أصابع الموزاريلا','Salade César|Caesar salad|سلطة سيزر','Salade verte|Green salad|سلطة خضراء','Salade thon|Tuna salad|سلطة التونة','Cheesecake|Cheesecake|تشيز كيك','Dessert fruits rouges|Berry dessert|حلوى بالتوت','Dessert chocolat|Chocolate dessert|حلوى بالشوكولاتة','Tiramisu|Tiramisu|تيراميسو','Café glacé|Iced coffee|قهوة مثلجة','Milkshake|Milkshake|ميلك شيك','Citronnade|Lemonade|ليمونادة','Mojito|Mojito|موهيتو'];
function pickMenu(i){const p=P[i];S.pick={k:'menu',items:[p],n:p.n,p:p.p};go(4)}
function ans(k,v){S.a[k]=v;if(k=='temp')S.a.temp=v;if(S.qi<Q.length-1)S.qi++,render();else{compute();go(3)}}

/* ---------- Photobooth ---------- */
const vid=$('#vid');let cv,cx,W=640,H=480,raf; let mode=4, shot=0, run=0, connecting=false;
const POSES=[['😊','Souris naturellement|Smile naturally|ابتسم بشكل طبيعي'],['✌️','Fais le signe de la victoire|Make a peace sign|ارفع إصبعين بعلامة النصر'],['😮','Montre ta surprise gourmande|Show your foodie reaction|أظهر دهشتك'],['🫶','Fais un cœur avec tes mains|Make a heart with your hands|اصنع قلبا بيديك']];
function poseGuide(i){return `<strong>${POSES[i][0]} ${L(POSES[i][1])}</strong>`}
function stripPreview(){return `<aside class="live-strip"><h3>EAT BOX</h3><small>${L("Ton plat. Ton moment.|Your food. Your moment.|طبقك. لحظتك.")}</small>${Array.from({length:4},(_,i)=>`<div class="strip-slot ${S.busy&&shot===i?'current':''}">${S.photos[i]?`<img src="${S.photos[i]}" alt="${L('Photo|Photo|صورة')} ${i+1}">`:`<span>${POSES[i][0]}</span><small>${L(POSES[i][1])}</small>`}<b>${String(i+1).padStart(2,'0')}</b></div>`).join('')}<strong>#EatBoxMoment</strong></aside>`}
function updateStrip(){const e=$('#stripPreview');if(e)e.innerHTML=stripPreview()}
function photoUI(){
 const f=S.facing;
 $('#app').innerHTML=`<h2>${L("Place aux photos !|Let's take a picture!|حان وقت التصوير!")}</h2><div class="chips"><button class="chip ${mode===1?'on':''}" onclick="setMode(1)">${L('Une photo|Single photo|صورة واحدة')}</button><button class="chip ${mode===4?'on':''}" onclick="setMode(4)">${L('Photobooth classique (4 photos)|Classic 4-photo booth|كابينة تصوير كلاسيكية (٤ صور)')}</button></div><p id="shotStatus" class="note">${mode===4?L('4 poses · 5 secondes chacune|4 poses · 5 seconds each|٤ لقطات · ٥ ثوان لكل لقطة'):''}</p><div class="booth-layout"><div><div id="poseGuide" class="pose-guide">${mode===4?poseGuide(0):''}</div><div class="stage"><canvas id="cv" width="640" height="480"></canvas><div class="cd" id="cd"></div><div class="fl" id="fl"></div></div></div><div id="stripPreview">${mode===4?stripPreview():''}</div></div>
 <div class="row"><button class="btn" onclick="toggleCam()">📷 ${S.cam?L('Désactiver la caméra|Turn off camera|إيقاف الكاميرا'):L('Activer la caméra|Turn on camera|تشغيل الكاميرا')}</button><button class="btn" ${S.cam?'':'disabled'} onclick="flip()" title="${L('Changer de caméra|Switch camera|تبديل الكاميرا')}" aria-label="${L('Changer de caméra|Switch camera|تبديل الكاميرا')}">🔄</button><button class="btn" onclick="$('#fi').click()">🤳 ${L('Importer une photo|Upload a photo|تحميل صورة')}</button><input id="fi" type="file" accept="image/*" capture="user" hidden onchange="fromFile(this)"></div>
 <div class="chips">${FN.map((n,i)=>`<button class="chip ${S.filt==i?'on':''}" onclick="S.filt=${i};photoUI()">${L(n)}</button>`).join('')}</div>
 <div class="chips">${ACC.map((a,i)=>`<button class="chip ${S.acc==i?'on':''}" title="${L(ACN[i])}" onclick="S.acc=S.acc==${i}?-1:${i};photoUI()">${a}</button>`).join('')}${FRN.map((n,i)=>`<button class="chip ${S.frame==i?'on':''}" onclick="S.frame=${i};photoUI()">🖼️ ${L(n)}</button>`).join('')}</div>
 <label class="note" style="display:block"><input type="checkbox" ${S.consent?'checked':''} onchange="S.consent=this.checked;photoUI()"> ${L("J'accepte que ma photo reste uniquement sur cet appareil, le temps de la session (effacée après 15 min).|I agree my photo stays only on this device for the session (erased after 15 min).|أوافق أن تبقى صورتي على هذا الجهاز فقط خلال الجلسة (تُمحى بعد 15 دقيقة).")}</label>
 <div class="row"><button class="btn pri" id="cap" ${S.consent&&!S.busy&&(S.cam||(mode===1&&S.up))?'':'disabled'} onclick="capture()">📸 ${(mode===4?L('Démarrer les 4 photos|Start 4 photos|ابدأ ٤ صور'):L('Capturer|Capture|التقاط'))}</button><button class="btn" ${S.sel>=0?'':'disabled'} onclick="delPhoto(S.sel)">↺ ${L('Refaire|Retake|إعادة')}</button><button class="btn" ${S.photos.length?'':'disabled'} onclick="wipe()">🗑️ ${L('Tout supprimer|Delete all|حذف الكل')}</button></div>
 <div class="gal">${S.photos.map((p,i)=>`<div class="${i==S.sel?'on':''}"><img src="${p}" alt="" onclick="S.sel=${i};photoUI()"><b onclick="delPhoto(${i})">✕</b></div>`).join('')}</div>
 <div class="row"><button class="btn" onclick="go(S.pick?.k==='menu'?6:3)">← ${L('Retour|Back|رجوع')}</button><button class="btn pri" ${(mode===4?S.photos.length===4:S.sel>=0)?'':'disabled'} onclick="makeTicket()">🎟️ ${L('Créer mon ticket|Make my ticket|أنشئ تذكرتي')}</button></div>`;
 if(S.busy)document.querySelectorAll('#app button,#app input,#lang button').forEach(e=>e.disabled=true);else document.querySelectorAll('#lang button').forEach(e=>e.disabled=false);cv=$('#cv');cx=cv.getContext('2d');cancelAnimationFrame(raf);loop(0)}
function stud(t){const g=cx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#FFCA26');g.addColorStop(1,'#9ABC04');cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.fillStyle='#19532B';cx.textAlign='center';cx.font='800 26px Baloo 2,sans-serif';cx.fillText(L('Active la caméra ou choisis une photo|Turn on the camera or pick a photo|فعّل الكاميرا أو اختر صورة'),W/2,60)}
function cover(src,sw,sh,mir){const r=W/H;let cw=sw,ch=sw/r;if(ch>sh){ch=sh;cw=sh*r}cx.save();if(mir){cx.translate(W,0);cx.scale(-1,1)}cx.drawImage(src,(sw-cw)/2,(sh-ch)/2,cw,ch,0,0,W,H);cx.restore()}
// Portable pixel filters: no dependency on CanvasRenderingContext2D.filter.
function applyPhotoFilter(ctx,x,y,w,h,filter){
 if(!filter||filter==='none')return;
 const data=ctx.getImageData(x,y,w,h),d=data.data;
 const ops=[...filter.matchAll(/([a-z-]+)\(([-.\d]+)(?:deg)?\)/g)].map(m=>{
 const a=Number(m[2]),c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return [m[1],a,c,s];});
 for(let i=0;i<d.length;i+=4){let r=d[i],g=d[i+1],b=d[i+2];
 for(const [op,a,c,s] of ops){let R=r,G=g,B=b,l=.2126*r+.7152*g+.0722*b;
 if(op==='grayscale'){R=r+(l-r)*a;G=g+(l-g)*a;B=b+(l-b)*a;}
 else if(op==='sepia'){R=r+( .393*r+.769*g+.189*b-r)*a;G=g+(.349*r+.686*g+.168*b-g)*a;B=b+(.272*r+.534*g+.131*b-b)*a;}
 else if(op==='saturate'){R=l+(r-l)*a;G=l+(g-l)*a;B=l+(b-l)*a;}
 else if(op==='contrast'){R=(r-127.5)*a+127.5;G=(g-127.5)*a+127.5;B=(b-127.5)*a+127.5;}
 else if(op==='brightness'){R=r*a;G=g*a;B=b*a;}
 else if(op==='hue-rotate'){R=(.213+.787*c-.213*s)*r+(.715-.715*c-.715*s)*g+(.072-.072*c+.928*s)*b;G=(.213-.213*c+.143*s)*r+(.715+.285*c+.140*s)*g+(.072-.072*c-.283*s)*b;B=(.213-.213*c-.787*s)*r+(.715-.715*c+.715*s)*g+(.072+.928*c+.072*s)*b;}
 r=Math.max(0,Math.min(255,R));g=Math.max(0,Math.min(255,G));b=Math.max(0,Math.min(255,B));}
 d[i]=r;d[i+1]=g;d[i+2]=b;
 }ctx.putImageData(data,x,y);
}

function loop(t){
 if(S.step!=4||!cv.isConnected)return;
 cx.save();
 if(S.cam&&vid.videoWidth)cover(vid,vid.videoWidth,vid.videoHeight,S.facing=='user');else if(S.up)cover(S.up,S.up.naturalWidth,S.up.naturalHeight,false);else stud(t);
 cx.restore();
 if((S.cam&&vid.videoWidth)||S.up)applyPhotoFilter(cx,0,0,W,H,FILT[S.filt]);
 const p=S.pick.items[0],b=Math.sin(t/350)*6;
 if(S.frame){cx.strokeStyle='#F86015';cx.lineWidth=S.frame==1?16:8;cx.strokeRect(0,0,W,H);cx.fillStyle='#F3E8CC';cx.fillRect(0,H-54,W,54);cx.fillStyle='#19532B';cx.textAlign='left';cx.font='800 24px Baloo 2,sans-serif';cx.fillText('EAT BOX × Tcheezebox 2030',16,H-18)}
 S.pick.items.forEach((q,j)=>{const im=imgC(q.img);if(im.complete&&im.naturalWidth){const h=130,w=h*im.naturalWidth/im.naturalHeight;const pos=(shot+j*2)%4;const x=pos%2===0?14:W-w-14;const y=pos<2?H-h-(S.frame?58:12):18;cx.drawImage(im,x,y+b,w,h)}});
 if(S.acc>=0){cx.font='110px serif';cx.textAlign='center';cx.fillText(ACC[S.acc],W/2,S.acc==3?300:S.acc==0?250:150)}
 raf=requestAnimationFrame(loop)}
const IC={};
function imgC(s){
 if(!IC[s]){const im=new Image();im.crossOrigin='anonymous';im.src=s;IC[s]=im;}
 return IC[s];
}
function setMode(n){if(S.busy||connecting)return;mode=n;shot=0;S.photos=[];S.sel=-1;S.tk=null;photoUI()}
async function startCam(){
 if(connecting)return; if(!navigator.mediaDevices?.getUserMedia){toast(L('Ouvre via HTTPS ou localhost dans Chrome.|Open via HTTPS or localhost in Chrome.|افتح عبر HTTPS أو localhost'));return}
 connecting=true;stopCam();const token=run;let stream;
 try{try{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:S.facing},width:{ideal:1280},height:{ideal:960}}})}catch(e){if(!['OverconstrainedError','NotFoundError'].includes(e.name))throw e;stream=await navigator.mediaDevices.getUserMedia({audio:false,video:true})}
 if(S.step!==4||token!==run){stream.getTracks().forEach(t=>t.stop());return}vid.srcObject=stream;vid.muted=true;await vid.play();
 if(!vid.videoWidth)await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Camera timeout')),8000);vid.addEventListener('loadeddata',()=>{clearTimeout(timer);resolve()},{once:true})});
 if(S.step!==4||token!==run){stream.getTracks().forEach(t=>t.stop());return}S.cam=true;S.up=null;stream.getVideoTracks()[0].addEventListener('ended',()=>{stopCam();if(S.step===4)photoUI()},{once:true});
 }catch(e){stream?.getTracks().forEach(t=>t.stop());stopCam();toast(e.name==='NotAllowedError'?L('Autorise la caméra dans Chrome.|Allow camera access in Chrome.|اسمح بالكاميرا'):L('Caméra indisponible. Vérifie les autorisations et ferme les autres applications utilisant la caméra.|Camera unavailable. Check permissions and close other apps using the camera.|الكاميرا غير متاحة. تحقق من الأذونات وأغلق التطبيقات الأخرى التي تستخدم الكاميرا.'))}finally{connecting=false}
}
function stopCam(){run++;S.busy=false;document.querySelectorAll('#lang button').forEach(e=>e.disabled=false);vid.srcObject?.getTracks().forEach(t=>t.stop());vid.srcObject=null;S.cam=false}
async function toggleCam(){if(S.busy||connecting)return;S.cam?stopCam():await startCam();if(S.step===4)photoUI()}
async function flip(){if(S.busy||connecting)return;S.facing=S.facing==='user'?'environment':'user';await startCam();if(S.step===4)photoUI()}
function fromFile(i){if(S.busy)return;const f=i.files[0];if(!f)return;const im=new Image(),url=URL.createObjectURL(f);im.onload=()=>{URL.revokeObjectURL(url);if(S.step!==4)return;stopCam();S.up=im;photoUI()};im.onerror=()=>{URL.revokeObjectURL(url);toast(L('Image invalide|Invalid image|صورة غير صالحة'))};im.src=url}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function capture(){
 if(S.busy||!S.consent||(!S.cam&&!S.up))return;
 if(mode===4&&!S.cam){toast(L('Active la caméra pour quatre poses réelles.|Enable the camera for four real poses.|فعّل الكاميرا لأربع لقطات'));return}
 S.busy=true;const token=++run;S.photos=[];S.sel=-1;S.tk=null;shot=0;photoUI();
 const valid=()=>token===run&&S.step===4&&S.consent&&(S.cam||S.up);
 try{for(let i=0;i<mode;i++){if(!valid())return;shot=i;$('#shotStatus').textContent=`${i+1} / ${mode}`;$('#poseGuide').innerHTML=mode===4?poseGuide(i):'';updateStrip();for(let n=mode===4?5:3;n>0;n--){if(!valid())return;const cd=$('#cd');cd.style.display='grid';cd.textContent=n;await wait(1000)}if(!valid())return;$('#cd').style.display='none';if(S.cam){for(let attempts=0;(!vid.videoWidth||vid.readyState<2)&&attempts<30;attempts++){await wait(100);if(!valid())return;}if(!vid.videoWidth||vid.readyState<2)throw new Error('Camera not ready');}cancelAnimationFrame(raf);loop(performance.now());S.photos.push(cv.toDataURL('image/jpeg',.94));S.sel=S.photos.length-1;updateStrip();resetTimer();$('#fl').classList.add('go');await wait(450);if(!valid())return;$('#fl').classList.remove('go');if(i+1<mode)await wait(550)}toast(L('Photos prêtes !|Photos ready!|الصور جاهزة'))}catch(e){console.error('Capture error:',e);toast('Capture error: '+e.message)}finally{if(token===run){S.busy=false;if(S.step===4)photoUI()}}
}
function delPhoto(i){if(S.busy)return;if(mode===4){wipe();return;}S.photos.splice(i,1);S.sel=S.photos.length-1;photoUI()}
function wipe(){ed=null;run++;S.busy=false;S.photos=[];S.sel=-1;S.tk=null;if(S.step==4)photoUI();else render();toast(L('Photos supprimées ✔|Photos deleted ✔|تم حذف الصور ✔'))}
let tm;function resetTimer(){clearTimeout(tm);tm=setTimeout(()=>{if(S.photos.length){S.photos=[];S.sel=-1;S.tk=null;stopCam();toast(L('Session expirée : photos effacées.|Session expired: photos erased.|انتهت الجلسة: تم مسح الصور.'));go(0)}},9e5)}

/* ---------- Ticket ---------- */
function loadI(s){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s})}
async function makeTicket(award=true){if(award)ed=null;
 if(S.busy||!S.photos.length)return;
 if(mode===4){if(S.photos.length!==4)return;const c=document.createElement('canvas');c.width=480;c.height=1580;const g=c.getContext('2d');g.fillStyle='#F3E8CC';g.fillRect(0,0,480,1580);g.fillStyle='#19532B';g.direction=lang==='ar'?'rtl':'ltr';g.textAlign='center';g.font='bold 44px sans-serif';g.fillText('EAT BOX',240,62);g.font='18px sans-serif';g.fillText(L('Ton plat. Ton moment.|Your food. Your moment.|طبقك. لحظتك.'),240,94);for(let i=0;i<4;i++){const im=await loadI(S.photos[i]);if(!im)return;g.save();g.beginPath();g.roundRect(24,120+i*344,432,324,8);g.clip();g.drawImage(im,24,120+i*344,432,324);g.restore();g.fillStyle='#F3E8CC';g.fillRect(32,128+i*344,36,26);g.fillStyle='#19532B';g.font='16px sans-serif';g.fillText(String(i+1).padStart(2,'0'),50,147+i*344)}g.font='bold 24px sans-serif';g.fillText(S.pick.n,240,1520,440);g.font='18px sans-serif';g.fillText('#EatBoxMoment',240,1550);S.tk=c.toDataURL('image/png');if(award)pts(10);go(5);return}

 S.step=5;$('#bar').style.width='100%';$('#app').innerHTML=`<h2>⏳ ${L('Création du ticket…|Creating your ticket…|جارٍ إنشاء التذكرة…')}</h2>`;stopCam();
 const ph=await loadI(S.photos[S.sel]),W2=480,H2=820,c=document.createElement('canvas');c.width=W2;c.height=H2;const g=c.getContext('2d');
 g.fillStyle='#F3E8CC';g.fillRect(0,0,W2,H2);g.strokeStyle='#F86015';g.lineWidth=6;g.setLineDash([14,10]);g.strokeRect(10,10,W2-20,H2-20);g.setLineDash([]);
 g.direction=lang==='ar'?'rtl':'ltr';g.textAlign='center';g.fillStyle='#F86015';g.font='800 38px Baloo 2,Nunito,sans-serif';g.fillText('EAT BOX',W2/2,62);g.fillStyle='#456747';g.font='700 20px Nunito,sans-serif';g.fillText('× Tcheezebox 2030',W2/2,90);
 g.save();g.beginPath();g.roundRect(40,110,400,300,18);g.clip();g.drawImage(ph,40,110,400,300);g.restore();
 let x=70;for(const q of S.pick.items){const im=await loadI(q.img);if(im){const h=120,w=h*im.width/im.height;g.drawImage(im,W2/2-(S.pick.items.length*w)/2+(x-70),430,w,h);x+=w}}
 g.fillStyle='#19532B';g.font='800 30px Baloo 2,Nunito,sans-serif';const nm=S.pick.n;g.fillText(nm.length>26?nm.slice(0,25)+'…':nm,W2/2,598);
 g.fillStyle='#F86015';g.font='800 32px Baloo 2,sans-serif';g.fillText(S.pick.p+' '+L('DH|MAD|د.م.'),W2/2,640);
 g.fillStyle='#19532B';g.font='700 18px Nunito,sans-serif';wrap(g,why(S.pick.items[0]),W2/2,684,400,24);
 g.fillStyle='#456747';g.font='700 16px Nunito,sans-serif';g.fillText(new Date().toLocaleString(lang=='ar'?'ar':lang),W2/2,770);g.fillText('#EatBoxMoment',W2/2,794);
 S.tk=c.toDataURL('image/png');if(award)pts(10);go(5)}
function wrap(g,t,x,y,mw,lh){let l='';for(const w of t.split(' ')){if(g.measureText(l+w).width>mw&&l){g.fillText(l,x,y);y+=lh;l=''}l+=w+' '}g.fillText(l,x,y)}
function pts(n){try{const v=(+localStorage.getItem('eb_pts')||0)+n;localStorage.setItem('eb_pts',v);S.pts=v}catch(e){S.pts=n}}
function ticketUI(){
 $('#app').innerHTML=`<h2>${L('Ton souvenir est prêt !|Your keepsake is ready!|صورتك التذكارية جاهزة!')}</h2><img class="tk" src="${S.tk}" alt="${L('Ticket souvenir|Souvenir ticket|تذكرة تذكارية')}"><p class="note" style="text-align:center">⭐ ${L('Points fidélité (sur cet appareil)|Loyalty points (on this device)|نقاط الولاء (على هذا الجهاز)')} : <b>${S.pts}</b></p>
 <h3 style="margin-top:14px">${L('Partage ton moment EAT BOX !|Share your EAT BOX moment!|شارك لحظتك مع EAT BOX!')}</h3>
 <div class="row"><button class="btn pri" onclick="share()">📤 ${L('Partager (WhatsApp, Instagram, TikTok…)|Share (WhatsApp, Instagram, TikTok…)|مشاركة (واتساب، إنستغرام، تيك توك…)')}</button><button class="btn" onclick="wa()">💬 WhatsApp</button></div>
 <div class="row"><button class="btn pri" onclick="openEditor()">✦ ${L("Personnaliser le ticket|Customize photo strip|تخصيص شريط الصور")}</button></div><div class="row"><button class="btn pri" onclick="dl(S.tk,'full-ticket')">⬇️ ${L('Télécharger le ticket complet|Download full photo strip|تحميل شريط الصور الكامل')}</button><button class="btn" onclick="prt()">🖨️ ${L('Imprimer|Print|طباعة')}</button><button class="btn" onclick="wipe();go(0)">🗑️ ${L('Supprimer et terminer|Delete & finish|حذف وإنهاء')}</button></div>
 <div class="row"><button class="btn" onclick="go(4)">← ${L('Nouvelle photo|New photo|صورة جديدة')}</button></div>
 <p class="note">${L("Le ticket n'a pas de QR : la photo n'est hébergée nulle part, elle reste sur ton appareil jusqu'à suppression.|The ticket has no QR: the photo isn't hosted anywhere, it stays on your device until deleted.|لا يوجد رمز QR: الصورة غير مستضافة، وتبقى على جهازك حتى تحذفها.")}</p>`}
function dl(u,n){const a=document.createElement('a');a.href=u;a.download='eatbox-'+n+(u.includes('jpeg')?'.jpg':'.png');document.body.appendChild(a);a.click();a.remove();toast(L('Téléchargé ✔|Downloaded ✔|تم التنزيل ✔'))}
function prt(){$('#pr').innerHTML=`<img src="${S.tk}" alt="">`;setTimeout(()=>print(),150)}
async function share(){const txt=L('Mon moment EAT BOX ! #EatBoxMoment|My EAT BOX moment! #EatBoxMoment|لحظتي مع EAT BOX! #EatBoxMoment');
 try{const b=await (await fetch(S.tk)).blob(),f=new File([b],'eatbox.png',{type:'image/png'});
  if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],text:txt});return}}catch(e){if(e.name=='AbortError')return}
 toast(L('Partage direct indisponible ici : télécharge puis publie.|Direct share unavailable here: download then post.|المشاركة المباشرة غير متاحة: نزّل ثم انشر.'));dl(S.tk,'full-ticket')}
function wa(){open('https://wa.me/?text='+encodeURIComponent(L('Mon moment EAT BOX ! #EatBoxMoment|My EAT BOX moment! #EatBoxMoment|لحظتي مع EAT BOX! #EatBoxMoment')),'_blank')}
addEventListener('pagehide',stopCam);document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.cam){stopCam();if(S.step==4)photoUI()}});
let ed=null, edVersion=0;
const edThemes=[['Classic|Classic|كلاسيكي','#F3E8CC','#19532B'],['Pois rétro|Retro dots|نقاط كلاسيكية','#fffaf0','#302a25'],['Vintage|Vintage|قديم','#d9c4a0','#563c29'],['Vert forêt|Forest green|أخضر غابي','#19532B','#F3E8CC'],['Soleil|Sunshine|شمسي','#FFCA26','#19532B'],['Minimaliste|Minimal|بسيط','#ffffff','#222222']];
const edFilters=[['Original|Original|أصلي','none'],['Noir et blanc|Black & white|أبيض وأسود','grayscale(1)'],['Sépia|Sepia|بني دافئ','sepia(.85)'],['Chaud|Warm|دافئ','sepia(.25) saturate(1.3)'],['Vintage|Vintage|قديم','sepia(.4) contrast(.85)'],['Doux|Soft|ناعم','brightness(1.1) contrast(.85)']];
function openEditor(){if(!ed||ed.source!==S.photos.join('|'))ed={source:S.photos.join('|'),theme:0,idx:0,filters:S.photos.map(()=>0),stickers:[],message:'',color:'#19532B',size:24};editorUI()}
function editorUI(){const n=S.photos.length;$('#app').innerHTML=`<h2>${L('Personnalise ton souvenir|Make it yours|خصص صورتك التذكارية')}</h2><div class="edit-layout"><div><canvas id="editCanvas" style="width:100%;height:auto;touch-action:none;border-radius:8px"></canvas><p class="note">${L('Glisse les stickers pour les déplacer.|Drag stickers to move them.|اسحب الملصقات لتحريكها.')}</p></div><div class="edit-panel"><h3>${L('Modèles|Templates|القوالب')}</h3><div class="chips">${edThemes.map((t,i)=>`<button class="chip ${ed.theme===i?'on':''}" onclick="ed.theme=${i};editorUI()">${L(t[0])}</button>`).join('')}</div><h3>${L('Choisir une photo|Select a photo|اختر صورة')}</h3><div class="chips">${Array.from({length:n},(_,i)=>`<button class="chip ${ed.idx===i?'on':''}" onclick="ed.idx=${i};editorUI()">${L('Photo|Photo|صورة')} ${i+1}</button>`).join('')}</div><h3>${L('Filtres|Filters|الفلاتر')}</h3><div class="chips">${edFilters.map((t,i)=>`<button class="chip ${ed.filters[ed.idx]===i?'on':''}" onclick="ed.filters[ed.idx]=${i};editorUI()">${L(t[0])}</button>`).join('')}</div><h3>${L('Stickers|Stickers|ملصقات')}</h3><div class="chips">${['💗','❤️','✨','⭐','🎀','🌸','🌼','🫶','🍒','🍔'].map(x=>`<button class="chip" onclick="addSticker('${x}')">${x}</button>`).join('')}${S.pick.items.map((p,i)=>`<button class="chip" onclick="addSticker('',${i})"><img src="${p.img}" style="width:40px;height:40px;object-fit:contain" alt="${p.n}"></button>`).join('')}</div><button class="btn" onclick="ed.stickers.pop();drawEditor()">${L('Annuler le dernier sticker|Undo last sticker|إزالة آخر ملصق')}</button><h3>${L('Message personnel|Personal message|رسالة شخصية')}</h3><input id="edMsg" maxlength="60" placeholder="${L('Ton message…|Your message…|رسالتك…')}" oninput="ed.message=this.value;drawEditor()"><div class="row"><input type="color" aria-label="${L('Couleur|Color|اللون')}" value="${ed.color}" oninput="ed.color=this.value;drawEditor()"><input type="range" min="14" max="36" value="${ed.size}" aria-label="${L('Taille|Size|الحجم')}" oninput="ed.size=+this.value;drawEditor()"></div><div class="row"><button class="btn pri" onclick="saveEditor()">${L('Enregistrer et continuer|Save & continue|حفظ ومتابعة')}</button><button class="btn" onclick="ticketUI()">${L('Retour|Back|رجوع')}</button></div></div></div>`;$('#edMsg').value=ed.message;drawEditor();const c=$('#editCanvas');let drag=null;const xy=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};c.onpointerdown=e=>{const [x,y]=xy(e);drag=[...ed.stickers].reverse().find(s=>Math.hypot(s.x-x,s.y-y)<50);if(drag)c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(drag){const [x,y]=xy(e);drag.x=Math.max(30,Math.min(450,x));drag.y=Math.max(30,Math.min(c.height-30,y));drawEditor()}};c.onpointerup=c.onpointercancel=()=>drag=null;}
function addSticker(t,i){ed.stickers.push({t,i,x:360,y:150+ed.idx*344});drawEditor()}
async function drawEditor(){const v=++edVersion,c=$('#editCanvas');if(!c)return;const photos=await Promise.all(S.photos.map(loadI));const stickers=await Promise.all(ed.stickers.map(s=>s.i==null?null:loadI(S.pick.items[s.i].img)));if(v!==edVersion||!c.isConnected)return;const n=photos.length,h=204+n*344;c.width=480;c.height=h;const g=c.getContext('2d'),t=edThemes[ed.theme];g.fillStyle=t[1];g.fillRect(0,0,480,h);if(ed.theme===1){g.fillStyle=t[2];for(let y=12;y<h;y+=25)for(let x=12;x<480;x+=25){g.beginPath();g.arc(x,y,3,0,Math.PI*2);g.fill()}}g.fillStyle=t[1];g.fillRect(45,22,390,84);g.fillRect(24,h-85,432,75);g.fillStyle=t[2];g.textAlign='center';g.direction=lang==='ar'?'rtl':'ltr';g.font='bold 44px sans-serif';g.fillText('EAT BOX',240,62);g.font='18px sans-serif';g.fillText(L('Ton plat. Ton moment.|Your food. Your moment.|طبقك. لحظتك.'),240,94);photos.forEach((im,i)=>{if(!im)return;g.save();g.drawImage(im,24,120+i*344,432,324);applyPhotoFilter(g,24,120+i*344,432,324,edFilters[ed.filters[i]][1]);g.restore()});ed.stickers.forEach((s,i)=>{if(stickers[i])g.drawImage(stickers[i],s.x-40,s.y-40,80,80);else{g.font='44px sans-serif';g.textBaseline='middle';g.fillText(s.t,s.x,s.y);g.textBaseline='alphabetic'}});g.fillStyle=t[2];g.font='bold 20px sans-serif';g.fillText(S.pick.n,240,h-59,432);g.fillStyle=ed.color;g.font=`bold ${ed.size}px sans-serif`;g.fillText(ed.message,240,h-32,432);g.fillStyle=t[2];g.font='16px sans-serif';g.fillText('#EatBoxMoment',240,h-10);return c.toDataURL('image/png')}
async function saveEditor(){const u=await drawEditor();if(u){S.tk=u;ticketUI()}}

setLang(lang);
