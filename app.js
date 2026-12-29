// رقم الواتساب ديال المطعم بالصيغة الدولية بلا +. ملي يتعمر، الأزرار كيحلو الواتساب نيشان.
const WHATSAPP = '212752370307';

// الأطباق المغربية: الأثمنة هنا (p) مؤقتة حتى يعطيها المطعم. بدل السميات، الأثمنة، الألوان والتصاور من هنا
const L = '#fdf0d5', D = '#2c1d15';
const DISHES = [
 {id:'couscous',c:'#e9d6a4',i:D,p:70,ar:['الكسكس','لمة نهار الجمعة','سميد مفور على مهلو، سبع خضاري ولحم كيدوب. الطبق اللي كيجمع العائلة كاملة.','سميد · سبع خضاري · لحم بگري'],fr:['Couscous','Le rendez-vous du vendredi','Semoule cuite à la vapeur, sept légumes et viande fondante. Le plat qui réunit toute la famille.','Semoule · sept légumes · bœuf']},
 {id:'tajine',c:'#7c1f27',i:L,p:90,ar:['الطاجين','حلو ومالح فمرقة وحدة','لحم الغنمي بالبرقوق واللوز المحمر، ومرقة ديال الزعفران والبصلة المعسلة.','لحم غنمي · برقوق · لوز'],fr:['Tajine','Sucré-salé, tout en douceur','Agneau aux pruneaux et amandes grillées, sauce au safran et oignons confits.','Agneau · pruneaux · amandes']},
 {id:'rfissa',c:'#5f7137',i:L,p:80,ar:['الرفيسة','دفا الدار فطبسيل','مسمن مقطع، دجاج بلدي، عدس وحلبة. ريحتها بوحدها كترجعك لدار الواليدة.','مسمن · دجاج · عدس وحلبة'],fr:['Rfissa','La chaleur de la maison','Msemen effeuillé, poulet, lentilles et fenugrec. Une odeur qui ramène chez maman.','Msemen · poulet · lentilles']},
 {id:'tanjia',c:'#b2461f',i:L,p:110,ar:['الطنجية','على نار الفرناتشي','لحم مراكشي طايب ساعات فالرماد، بالحامض المصير والكامون والسمن.','ملج بگري · حامض مصير · كامون'],fr:['Tanjia','Au feu du four de quartier','Viande à la marrakchia, cuite des heures sous la cendre, citron confit, cumin et smen.','Jarret · citron confit · cumin']},
 {id:'pastilla',c:'#22377f',i:L,p:85,ar:['البسطيلة','ديال الفراح والمناسبات','ورقة مقرمشة، دجاج ولوز، ورشة ديال السكر والقرفة من الفوق.','ورقة · دجاج · لوز وقرفة'],fr:['Pastilla','Le goût des jours de fête','Feuilles croustillantes, poulet et amandes, un voile de sucre et de cannelle.','Warqa · poulet · amandes']},
 {id:'daghmira',c:'#e5a52d',i:D,p:85,ar:['الدجاج بالدغميرة','ديال العراضات الكبار','دجاج محمر فالفران، ودغميرة ديال البصلة معسلة على نار هادية، بالزعفران والزيتون والحامض المصير.','دجاج · دغميرة · زيتون وحامض مصير'],fr:['Poulet daghmira','Le plat des grandes tablées','Poulet doré au four, daghmira d’oignons longuement confits au safran, olives et citron confit.','Poulet · oignons confits · olives et citron']}
];

{
const $ = s => document.querySelector(s), N = DISHES.length;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang = 'ar', cart = {}, cur = 0, pos = 0, goal = 0, G = {}, raf = 0;
const T = {ar:{mine:'المائدة ديالك',add:'زيدو للمائدة',cur:'درهم',items:n=>n+' ديال الأطباق',one:'طبق واحد',empty:'المائدة باقة خاوية. ختار أول طبق.',order:'الطلب ديالك',book:'احجز طبلة',name:'السمية',date:'النهار والوقت',ppl:'شحال من واحد',go:'كمل',send:'صيفط فالواتساب',demo:'هادي معاينة. ملي نزيدو رقم المطعم، هاد الميساج غادي يمشي نيشان للواتساب.',plus:'زيد',minus:'نقص',del:'مسح',tot:'المجموع'},
 fr:{mine:'Votre table',add:'Ajouter à ma table',cur:'DH',items:n=>n+' plats',one:'1 plat',empty:'Votre table est vide. Choisissez un premier plat.',order:'Votre commande',book:'Réserver une table',name:'Nom',date:'Date et heure',ppl:'Nombre de personnes',go:'Continuer',send:'Envoyer sur WhatsApp',demo:'Ceci est un aperçu. Une fois le numéro du restaurant ajouté, ce message partira sur WhatsApp.',plus:'Ajouter',minus:'Retirer',del:'Supprimer',tot:'Total'}};
const t = k => T[lang][k], src = d => `assets/${d.id}.webp`, srcm = m => `assets/m-${m.id}.webp`, price = n => `<b>${n} ${t('cur')}</b>`;
// زر النقصان/المسح اللي كيبان حدا أي طبق ملي كيتختار
const sub = k => `<button class="sub" data-sub="${k}" hidden></button>`;
function subs(){
  document.querySelectorAll('.sub').forEach(b => {
    const k = b.dataset.sub, q = cart[k]||0, w = q>1 ? t('minus') : t('del'), s = q>1 ? '−' : '×';
    b.hidden = !q; b.setAttribute('aria-label', `${w} ${CAT[k][lang]}`);
    b.textContent = b.closest('#wood') ? s : b.closest('.opts') || q<2 ? `${s} ${w}` : `${s} ${w} (${q})`;
  });
}
// كاتالوگ واحد للأطباق المغربية والمنيو كامل
const CAT = {};
DISHES.forEach((d,i) => CAT['d'+i] = {p:d.p, ar:d.ar[0], fr:d.fr[0]});
MENU.forEach(m => { m.rows = m.items.map((line,r) => {
  const [ar,fr,ps] = line.split(' | '), prices = ps.split(' ').map(Number);
  return {ar, fr, opts: prices.map((p,k) => {
    const key = `${m.id}-${r}-${k}`, z = l => prices.length>1 ? m.sizes[l][k] : '', full = l => `${m[l]}: ${l==='ar'?ar:fr}` + (z(l) ? ` (${z(l)})` : '');
    CAT[key] = {p, ar:full('ar'), fr:full('fr')};
    return {key, p, ar:z('ar'), fr:z('fr')};
  })};
}) });
let sec = 0;
const mod = n => ((n % N) + N) % N;

$('#wheel').innerHTML = DISHES.map((d,i)=>`<img src="${src(d)}" data-i="${i}" alt="${d.ar[0]}" draggable="false">`).join('');
const plates = [...$('#wheel').children], hero = $('.hero');

// السميات الطوال كيصغارو بوحدهم باش يبقاو داخل الشاشة
function fit(){
  const w = $('#word'); w.style.cssText = 'display:inline-block';
  const k = Math.min(1, hero.clientWidth*(hero.clientWidth<900?.93:.73)/w.offsetWidth);
  w.style.cssText = k<1 ? `font-size:${k}em;position:relative;top:${(1-k)*.3/k}em` : '';
}
function measure(){
  const W = hero.clientWidth, H = hero.clientHeight, m = W < 900;
  const d = m ? Math.min(W*.68, H*.36) : Math.min(W*.29, H*.47), cy = m ? H*.47 : H*.625;
  const fs = (lang==='fr' ? .8 : 1) * (m ? Math.min(W*.23, H*.17) : Math.min(W*.155, H*.26)), th = fs*1.6;
  G = {W, d, cy, sx: m ? Math.max(W*.5, d*.86) : Math.max(W*.31, d*1.08), sy: m ? H*.09 : H*.2};
  const set = {d, cy, fs, th, tt: cy - d/2 - th + fs*(m?.38:.5), at: cy - d*.12, aw: Math.max(W*.5, d*1.7), it: cy + d/2 + 12, ib: H - (cy + G.sy - d*.45) + 14};
  for (const k in set) hero.style.setProperty('--'+k, set[k]+'px');
  fit(); draw();
}
function draw(){
  plates.forEach((el,i)=>{
    let o = mod(i - pos + N/2) - N/2, a = Math.abs(o);
    const x = G.W/2 + o*G.sx - G.d/2, y = G.cy + G.sy*Math.pow(a,1.35) - G.d/2, s = 1 - Math.min(a,1)*.1;
    el.style.transform = `translate3d(${x}px,${y}px,0) scale(${s}) rotate(${o*42}deg)`;
    el.style.visibility = a > 2.4 ? 'hidden' : 'visible';
    el.style.zIndex = a < .5 ? 3 : 2;
  });
}
function tick(){
  pos += (goal - pos) * .085;
  if (Math.abs(goal - pos) < .001) { pos = goal; raf = 0; draw(); return }
  draw(); raf = requestAnimationFrame(tick);
}
function go(n){
  goal = n;
  if (calm) { pos = n; draw() } else if (!raf) raf = requestAnimationFrame(tick);
  if (mod(n) !== cur) { cur = mod(n); paint(true) }
}
function paint(anim){
  const d = DISHES[cur], x = d[lang];
  hero.style.setProperty('--i', d.i);
  if (anim && !calm) {
    const w = document.createElement('i'); w.style.background = d.c; $('#wash').append(w);
    w.animate({clipPath:['circle(0% at 50% 100%)','circle(125% at 50% 100%)']},{duration:950,easing:'cubic-bezier(.6,0,.2,1)',fill:'both'}).onfinish = () => { while (w.previousSibling) w.previousSibling.remove() };
  } else { $('#wash').innerHTML = ''; hero.style.setProperty('--c', d.c) }
  $('#word').textContent = x[0]; fit(); $('#num').textContent = cur+1;
  $('#info').innerHTML = `<h2>${x[1]}</h2><p>${x[2]}</p><button class="add" data-add="d${cur}"><span>+</span>${t('add')} ${price(d.p)}</button>${sub('d'+cur)}`; subs();
  if (anim && !calm) {
    $('#word').animate({transform:['translateY(100%)','none']},{duration:800,easing:'cubic-bezier(.16,1,.3,1)'});
    $('#info').animate({opacity:[0,1],translate:['0 18px','0 0']},{duration:600,easing:'ease-out'});
  }
  [...$('#tabs').children].forEach((b,i)=>b.setAttribute('aria-current', i===cur));
}

// السحب بالماوس والصبع
let g = null;
hero.addEventListener('pointerdown', e => { if (e.button || e.target.closest('button,a')) return; g = {x:e.clientX, p:pos, m:0, el:e.target}; cancelAnimationFrame(raf); raf = 0 });
addEventListener('pointermove', e => { if (!g) return; const dx = e.clientX - g.x; g.m = Math.max(g.m, Math.abs(dx)); if (g.m > 6) { hero.classList.add('drag'); pos = g.p - dx/G.sx; draw() } });
const drop = e => {
  if (!g) return; const {m, p, el, x} = g; g = null; hero.classList.remove('drag');
  if (e.type === 'pointerup' && m <= 6 && el.dataset.i) { let o = mod(+el.dataset.i - Math.round(p) + N/2) - N/2; return go(Math.round(p) + o) }
  const moved = pos - p; go(m > 6 && Math.abs(moved) > .12 && Math.abs(moved) < .5 ? Math.round(p) + Math.sign(moved) : Math.round(pos));
};
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
$('#next').onclick = () => go(Math.round(goal)+1); $('#prev').onclick = () => go(Math.round(goal)-1);
hero.addEventListener('keydown', e => { if (e.key==='ArrowRight') go(goal+1); if (e.key==='ArrowLeft') go(goal-1) });

function render(){
  $('#tabs').innerHTML = DISHES.map((d,i)=>`<button data-go="${i}">${d[lang][0]}</button>`).join('');
  $('#dishes').innerHTML = DISHES.map((d,i)=>{const x=d[lang];return `<section class="dish" style="--c:${d.c};--i:${d.i}"><div><h2>${x[0]}</h2><h3>${x[1]}</h3><p>${x[2]}</p><p class="ing">${x[3]}</p><button class="pill" data-add="d${i}"><span>+</span>${t('add')} ${price(d.p)}</button>${sub('d'+i)}</div><div class="pic"><span class="turn"><img src="${src(d)}" alt="${x[0]}" loading="lazy"></span></div><span class="ghost lat" aria-hidden="true">${d.id}</span></section>`}).join('');
  $('#wood').innerHTML = DISHES.map((d,i)=>`<div><button data-add="d${i}" aria-label="${t('plus')} ${d[lang][0]}"><span class="turn"><img src="${src(d)}" alt=""></span><i class="lat">+</i>${d[lang][0]}<small>${d.p} ${t('cur')}</small></button>${sub('d'+i)}</div>`).join('');
  paint(false); openCat(sec); bill();
}
function bill(){
  const on = Object.keys(CAT).filter(k=>cart[k]), n = on.reduce((s,k)=>s+cart[k],0), sum = on.reduce((s,k)=>s+cart[k]*CAT[k].p,0);
  $('#count').textContent = n; $('#nb').textContent = n===1 ? t('one') : n ? t('items')(n) : '';
  $('#total').textContent = sum+' '+t('cur'); $('#review').disabled = !n;
  document.querySelectorAll('#wood [data-add]').forEach(b=>{const q=cart[b.dataset.add]; b.classList.toggle('on',!!q); b.querySelector('i').textContent = q||'+'});
  document.querySelectorAll('.opts [data-add]').forEach(b=>{const q=cart[b.dataset.add]; if (q) b.dataset.n = q; else delete b.dataset.n});
  subs();
  $('#lines').innerHTML = on.length ? on.map(k=>`<div class="line"><span>${CAT[k][lang]}</span><button data-add="${k}" aria-label="${t('plus')} ${CAT[k][lang]}">+</button><b class="lat">${cart[k]}</b><button data-sub="${k}" aria-label="${t('minus')} ${CAT[k][lang]}">−</button></div>`).join('') : `<p class="empty">${t('empty')}</p>`;
  $('#float').textContent = `${t('mine')} · ${n} · ${sum} ${t('cur')}`; float();
  return {on, sum};
}
function change(k, by){
  const f = document.activeElement?.closest('#lines button')?.dataset, key = f?.add ? `[data-add="${f.add}"]` : f?.sub ? `[data-sub="${f.sub}"]` : '';
  const s = document.activeElement?.closest('.sub');
  cart[k] = Math.max(0,(cart[k]||0)+by); bill();
  if (s?.hidden) s.previousElementSibling.focus({preventScroll:true});
  if (key) document.querySelector(`#lines ${key}`)?.focus({preventScroll:true});
  if (!calm) $('.cart').animate({scale:[1,1.35,1]},{duration:350});
}
const seen = new Set();
function float(){ $('#float').hidden = !+$('#count').textContent || seen.size > 0 }

// المنيو بالتصنيفات
function openCat(i, focus){
  sec = i; const m = MENU[i], pn = $('#panel');
  $('#chips').innerHTML ||= MENU.map((_,k)=>`<button data-cat="${k}"></button>`).join('');
  [...$('#chips').children].forEach((b,k)=>{ b.textContent = MENU[k][lang]; b.setAttribute('aria-pressed',k===i); b.style.cssText = `--c:${MENU[k].c};--i:${MENU[k].i}` });
  pn.style.setProperty('--c',m.c); pn.style.setProperty('--i',m.i);
  pn.innerHTML = `<div class="pic"><span class="turn"><img src="${srcm(m)}" alt="${m[lang]}"></span></div><div><h3>${m[lang]}</h3>${m.note?`<p class="note">${m.note[lang]}</p>`:''}${m.rows.map(r=>`<div class="item"><span>${r[lang]}</span><span class="opts">${r.opts.map(o=>`<span class="opt"><button data-add="${o.key}" aria-label="${t('plus')} ${CAT[o.key][lang]}, ${o.p} ${t('cur')}">${o[lang]?`<small>${o[lang]}</small>`:''}<b>${o.p}</b> ${t('cur')}</button>${sub(o.key)}</span>`).join('')}</span></div>`).join('')}</div>`;
  if (focus) {
    const b = $('#chips').children[i], c = $('#chips'), r = b.getBoundingClientRect(), q = c.getBoundingClientRect();
    c.scrollBy({left:r.left+r.width/2-q.left-q.width/2, behavior: calm?'auto':'smooth'});
    if (!calm) pn.lastChild.animate({opacity:[0,1],translate:['0 16px','0 0']},{duration:450,easing:'ease-out'}), pn.querySelector('.turn').animate({scale:[.7,1]},{duration:700,easing:'cubic-bezier(.16,1,.3,1)'});
  }
}

// النوافذ: الطلب والحجز
const dlg = $('#dlg'), box = $('#body');
function preview(title, msg){
  box.innerHTML = `<h3></h3><p class="msg"></p>` + (WHATSAPP ? `<a class="solid" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}">${t('send')}</a>` : `<p style="margin-top:14px">${t('demo')}</p>`);
  box.querySelector('h3').textContent = title; box.querySelector('.msg').textContent = msg;
  if (!dlg.open) dlg.showModal();
}
$('#review').onclick = () => { const {on,sum} = bill(); preview(t('order'), on.map(k=>`${cart[k]} × ${CAT[k][lang]}`).join('\n')+`\n${t('tot')}: ${sum} ${t('cur')}`) };
function book(){
  box.innerHTML = `<h3>${t('book')}</h3><form><label>${t('name')}<input id="b-name" required autocomplete="name"></label><label>${t('date')}<input id="b-date" type="datetime-local" required></label><label>${t('ppl')}<input id="b-ppl" type="number" min="1" max="40" value="2" required></label><button class="solid">${t('go')}</button></form>`;
  box.querySelector('form').onsubmit = e => { e.preventDefault(); const v = $('#b-date').value; preview(t('book'), `${t('name')}: ${$('#b-name').value}\n${t('date')}: ${v.replace('T',' ')}\n${t('ppl')}: ${$('#b-ppl').value}`) };
  dlg.showModal();
}
$('.x').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() });

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.add) change(b.dataset.add, 1);
  else if (b.dataset.sub) change(b.dataset.sub, -1);
  else if (b.dataset.cat) { openCat(+b.dataset.cat, true); bill() }
  else if (b.dataset.go) { let o = mod(+b.dataset.go - mod(goal) + N/2) - N/2; go(goal+o) }
  else if (b.classList.contains('book')) book();
});
$('#lang').onclick = () => {
  lang = lang==='ar' ? 'fr' : 'ar';
  document.documentElement.lang = lang; document.documentElement.dir = lang==='ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-fr]').forEach(el => { el.dataset.ar ??= el.textContent; el.textContent = el.dataset[lang] });
  $('#lang').textContent = lang==='ar' ? 'FR' : 'ع'; $('#lang').setAttribute('aria-label', lang==='ar' ? 'Français' : 'العربية');
  render(); measure();
};
const ring = 'RESTAURANT · ESPACE JEUX · ';
$('#ring').innerHTML = [...ring].map((ch,i)=>`<text x="60" y="19" text-anchor="middle" transform="rotate(${i*360/ring.length} 60 60)">${ch}</text>`).join('');
render(); measure();
// خريطة Google. إلا كانت ممنوعة فشي بلاصة (بحال المعاينة) كتبقى التصويرة ديال الخريطة فبلاصتها
const gm = document.createElement('iframe');
gm.title = 'Google Maps - Marah'; gm.loading = 'lazy'; gm.allowFullscreen = true; gm.referrerPolicy = 'no-referrer-when-downgrade';
gm.src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2600!2d-4.7326914!3d32.6789451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd98bf0054cd8923%3A0x3110c906cf148b1f!2sMarah!5e0!3m2!1sar!2sma';
document.addEventListener('securitypolicyviolation', e => { if (/frame|child|default/.test(e.effectiveDirective)) gm.remove() });
$('#frame').append(gm);
const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); float() }); io.observe(hero); io.observe($('#table'));
const ro = new ResizeObserver(measure); ro.observe(hero);
}
