/* ASEEL public storefront — aseel-rugs.github.io
   Reads the live catalog from the ASEEL app (Apps Script, public calls only)
   and sends orders / quote requests back into the app as Status "Quote". */
(function () {
'use strict';
var API = 'https://script.google.com/macros/s/AKfycbzmu8wehXm_O02eW6vuRqbaKlLXNQiLdPZ3qdi6v-5Vc9DfJDpsJcTjZsiu2ukKlvZfsA/exec';
var CAT_KEY = 'aseel_shop_cat_v1', BAG_KEY = 'aseel_shop_bag_v1', LANG_KEY = 'aseel_shop_lang';

/* ---------- text EN / AR ---------- */
var T = {
en: {
 'nav.collection':'Collection','nav.custom':'Custom rugs','nav.about':'About','nav.contact':'Contact','nav.basket':'Basket','nav.care':'Rug care',
 'foot.tag':'Hand-tufted rugs, made to last.','foot.shop':'Shop','foot.help':'Help','foot.egp':'Prices in EGP, excluding 14% VAT','foot.reach':'Get in touch',
 'hero.eyebrow':'Hand-tufted rugs','hero.title':'Rooted in craft.<br>Made for the way you live.','hero.lead':'Original designs drawn from the land, the river and the old crafts — tufted by hand and finished piece by piece.',
 'hero.shop':'Shop the collection','hero.custom':'Make it your size',
 'strip.1':'Hand-tufted','strip.2':'Original designs','strip.3':'Custom sizes','strip.4':'Delivered to your door',
 'home.coll':'The collection','home.collsub':'Our first collection','home.all':'View all',
 'home.custom.e':'Made to order','home.custom.t':'Your room, your size.','home.custom.l':'Any design in a size or colour that fits your space — or bring us your own idea. Tell us what you need and we’ll send a quote.','home.custom.b':'Request a quote',
 'how.e':'How it works','how.t':'From order to your floor',
 'how.1t':'Choose','how.1p':'Pick a design and size, or ask for a custom one.','how.2t':'Confirm','how.2p':'We call you to confirm the details, price and delivery date.','how.3t':'Made for you','how.3p':'Your rug is tufted and finished by hand.','how.4t':'Delivered','how.4p':'We deliver it to your door, ready for your room.',
 'coll.e':'Shop','coll.t':'The collection','coll.l':'Every rug is hand-tufted. Choose your size — and if you don’t see it, ask for a custom one.','coll.all':'All','coll.sort':'Sort','sort.feat':'Featured','sort.low':'Price: low to high','sort.high':'Price: high to low','coll.none':'No rugs match this filter.',
 'from':'from','sizes':'sizes','size':'Size','qty':'Quantity','add':'Add to basket','added':'Added to basket','price.each':'each','other.size':'Need another size or colour?','ask.quote':'Request a quote',
 'f.made.t':'Made to order','f.made.p':'Each rug is hand-tufted for you. We confirm the delivery date when we call to confirm your order.',
 'f.care.t':'Care','f.care.p':'Vacuum regularly without a beater bar, rotate every few months, and blot spills straight away. See our rug care guide.',
 'f.del.t':'Delivery & payment','f.del.p':'We deliver to your door. Pay cash on delivery, by InstaPay or by bank transfer — we confirm everything with you first.',
 'bag.t':'Your basket','bag.empty':'Your basket is empty.','bag.browse':'Browse the collection','bag.remove':'Remove','bag.sub':'Subtotal','bag.del':'Delivery','bag.delv':'Confirmed by phone','bag.total':'Total','bag.checkout':'Checkout','bag.cont':'Continue shopping',
 'co.t':'Checkout','co.l':'No payment is taken online. We’ll call you to confirm your order, delivery date and payment.','co.you':'Your details','co.name':'Full name','co.phone':'Mobile number','co.email':'Email (optional)','co.city':'City / area','co.addr':'Delivery address','co.pay':'How would you like to pay?','co.note':'Notes (optional)',
 'pay.cod':'Cash on delivery','pay.cod.s':'Pay when your rug arrives','pay.insta':'InstaPay','pay.insta.s':'We send you the details after we confirm','pay.bank':'Bank transfer','pay.bank.s':'We send you the account details after we confirm',
 'co.place':'Place order','co.sending':'Sending…','co.summary':'Order summary',
 'cu.e':'Custom rugs','cu.t':'Request a quote','cu.l':'Tell us the design, size and room. We’ll come back to you with a price and timing — usually by phone or WhatsApp.','cu.design':'Design','cu.own':'My own design / idea','cu.size':'Size (cm)','cu.sizeph':'e.g. 200 × 300','cu.qty':'How many','cu.msg':'Tell us more','cu.msgph':'Colours, room, where it will go, a link to a photo…','cu.send':'Send request',
 'done.t':'Thank you','done.order':'We’ve received your order. We’ll call you shortly to confirm the details, delivery date and payment.','done.quote':'We’ve received your request. We’ll get back to you with a quote shortly.','done.ref':'Your reference','done.wa':'Message us on WhatsApp','done.home':'Back to the shop',
 'err.req':'Please enter your name and a valid mobile number.','err.addr':'Please add your city and delivery address.','err.net':'Something went wrong. Please try again, or message us on WhatsApp.','err.load':'We couldn’t load the collection. Please refresh the page.',
 'ab.e':'About','ab.t':'ASEEL — أصيل','ab.1':'ASEEL means authentic — something rooted, true to where it comes from. Our rugs start from that idea: original designs drawn from Egypt’s land, river and old crafts, made for modern homes.',
 'ab.2':'Every piece is hand-tufted by skilled weavers and finished by hand. We work in small batches, so each rug gets the time it needs.','ab.3t':'Made to order','ab.3':'Because we make to order, most designs can be made in the size you need. If you have your own idea, we can help you turn it into a rug.',
 'care.e':'Help','care.t':'Rug care','care.1t':'Everyday','care.1':'Vacuum once or twice a week on a low setting without the beater bar. Shake out small rugs outdoors.','care.2t':'Spills','care.2':'Act fast: blot (don’t rub) with a clean white cloth, working from the edge inwards. Use cold water and a little mild soap if needed, then blot dry.','care.3t':'Shedding','care.3':'New tufted rugs shed loose fibres for the first weeks. This is normal and settles with regular vacuuming. Trim any loose tufts with scissors — never pull them.','care.4t':'Long life','care.4':'Rotate your rug every few months for even wear, use a rug pad underneath, and keep it out of strong direct sun. For deep cleaning, use a professional rug cleaner.',
 'ct.e':'Contact','ct.t':'Get in touch','ct.l':'Questions about a design, a size or an order? We’re happy to help.','ct.wa':'WhatsApp','ct.ig':'Instagram','ct.mail':'Email','ct.ph':'Phone','ct.form':'Or send us a message','ct.send':'Send message','ct.none':'Send us a message below and we’ll get back to you.',
 'kind.Carpet':'Rugs','kind.Kilim':'Kilims','kind.Set':'Sets','vat.note':'Prices exclude 14% VAT','bag.vat':'VAT (14%)','nf':'This page doesn’t exist.'
},
ar: {
 'nav.collection':'التشكيلة','nav.custom':'سجاد حسب الطلب','nav.about':'عن أصيل','nav.contact':'تواصل معنا','nav.basket':'السلة','nav.care':'العناية بالسجاد',
 'foot.tag':'سجاد مصنوع يدويًا، ليدوم طويلًا.','foot.shop':'تسوّق','foot.help':'مساعدة','foot.egp':'الأسعار بالجنيه المصري ولا تشمل ضريبة القيمة المضافة ١٤٪','foot.reach':'تواصل معنا',
 'hero.eyebrow':'سجاد يدوي الصنع','hero.title':'أصالة الحِرفة.<br>لبيتك وطريقة حياتك.','hero.lead':'تصميمات أصلية مستوحاة من الأرض والنهر والحِرف القديمة — منسوجة يدويًا ومشطّبة قطعةً قطعة.',
 'hero.shop':'تسوّق التشكيلة','hero.custom':'اطلبها بمقاسك',
 'strip.1':'صناعة يدوية','strip.2':'تصميمات أصلية','strip.3':'مقاسات حسب الطلب','strip.4':'توصيل حتى باب البيت',
 'home.coll':'التشكيلة','home.collsub':'تشكيلتنا الأولى','home.all':'عرض الكل',
 'home.custom.e':'حسب الطلب','home.custom.t':'مساحتك، بمقاسك.','home.custom.l':'أي تصميم بالمقاس أو اللون المناسب لمساحتك — أو شاركنا فكرتك الخاصة. أخبرنا بما تحتاجه وسنرسل لك عرض سعر.','home.custom.b':'اطلب عرض سعر',
 'how.e':'كيف نعمل','how.t':'من الطلب حتى أرضية بيتك',
 'how.1t':'اختر','how.1p':'اختر التصميم والمقاس، أو اطلب مقاسًا خاصًا.','how.2t':'نؤكد معك','how.2p':'نتصل بك لتأكيد التفاصيل والسعر وموعد التسليم.','how.3t':'نصنعها لك','how.3p':'تُنسج سجادتك وتُشطّب يدويًا.','how.4t':'التوصيل','how.4p':'نوصلها إلى باب بيتك جاهزة لمساحتك.',
 'coll.e':'تسوّق','coll.t':'التشكيلة','coll.l':'كل سجادة مصنوعة يدويًا. اختر المقاس — وإن لم تجده، اطلب مقاسًا خاصًا.','coll.all':'الكل','coll.sort':'ترتيب','sort.feat':'المميّز','sort.low':'السعر: من الأقل','sort.high':'السعر: من الأعلى','coll.none':'لا توجد قطع تطابق هذا الاختيار.',
 'from':'يبدأ من','sizes':'مقاسات','size':'المقاس','qty':'الكمية','add':'أضف إلى السلة','added':'تمت الإضافة إلى السلة','price.each':'للقطعة','other.size':'تحتاج مقاسًا أو لونًا آخر؟','ask.quote':'اطلب عرض سعر',
 'f.made.t':'تُصنع حسب الطلب','f.made.p':'كل سجادة تُنسج يدويًا خصيصًا لك. نؤكد موعد التسليم عند الاتصال بك لتأكيد الطلب.',
 'f.care.t':'العناية','f.care.p':'نظّفها بالمكنسة بانتظام بدون الفرشاة الدوّارة، وغيّر اتجاهها كل بضعة أشهر، وجفّف أي سائل فورًا. اطّلع على دليل العناية.',
 'f.del.t':'التوصيل والدفع','f.del.p':'نوصل حتى باب البيت. ادفع نقدًا عند الاستلام أو عبر إنستاباي أو تحويل بنكي — ونؤكد كل شيء معك أولًا.',
 'bag.t':'سلتك','bag.empty':'سلتك فارغة.','bag.browse':'تصفح التشكيلة','bag.remove':'حذف','bag.sub':'المجموع الفرعي','bag.del':'التوصيل','bag.delv':'يُؤكد بالهاتف','bag.total':'الإجمالي','bag.checkout':'إتمام الطلب','bag.cont':'متابعة التسوق',
 'co.t':'إتمام الطلب','co.l':'لا يتم الدفع عبر الموقع. سنتصل بك لتأكيد الطلب وموعد التسليم وطريقة الدفع.','co.you':'بياناتك','co.name':'الاسم بالكامل','co.phone':'رقم الموبايل','co.email':'البريد الإلكتروني (اختياري)','co.city':'المدينة / المنطقة','co.addr':'عنوان التوصيل','co.pay':'كيف تفضّل الدفع؟','co.note':'ملاحظات (اختياري)',
 'pay.cod':'الدفع عند الاستلام','pay.cod.s':'ادفع عند وصول السجادة','pay.insta':'إنستاباي','pay.insta.s':'نرسل لك البيانات بعد التأكيد','pay.bank':'تحويل بنكي','pay.bank.s':'نرسل لك بيانات الحساب بعد التأكيد',
 'co.place':'تأكيد الطلب','co.sending':'جارٍ الإرسال…','co.summary':'ملخص الطلب',
 'cu.e':'سجاد حسب الطلب','cu.t':'اطلب عرض سعر','cu.l':'أخبرنا بالتصميم والمقاس والمكان. سنعود إليك بالسعر والموعد — غالبًا عبر الهاتف أو واتساب.','cu.design':'التصميم','cu.own':'تصميمي / فكرتي الخاصة','cu.size':'المقاس (سم)','cu.sizeph':'مثال: ٢٠٠ × ٣٠٠','cu.qty':'العدد','cu.msg':'أخبرنا أكثر','cu.msgph':'الألوان، الغرفة، مكان السجادة، رابط صورة…','cu.send':'إرسال الطلب',
 'done.t':'شكرًا لك','done.order':'استلمنا طلبك. سنتصل بك قريبًا لتأكيد التفاصيل وموعد التسليم والدفع.','done.quote':'استلمنا طلبك. سنعود إليك بعرض السعر قريبًا.','done.ref':'رقمك المرجعي','done.wa':'راسلنا على واتساب','done.home':'العودة إلى المتجر',
 'err.req':'من فضلك اكتب اسمك ورقم موبايل صحيح.','err.addr':'من فضلك أضف المدينة وعنوان التوصيل.','err.net':'حدث خطأ. حاول مرة أخرى أو راسلنا على واتساب.','err.load':'تعذّر تحميل التشكيلة. من فضلك أعد تحميل الصفحة.',
 'ab.e':'عن أصيل','ab.t':'أصيل — ASEEL','ab.1':'أصيل تعني الحقيقي المتجذّر، الصادق لأصله. من هذه الفكرة تبدأ سجادتنا: تصميمات أصلية مستوحاة من أرض مصر ونيلها وحِرفها القديمة، لبيوت اليوم.',
 'ab.2':'كل قطعة تُنسج يدويًا على أيدي حِرفيين مهرة وتُشطّب باليد. نعمل بدفعات صغيرة لتأخذ كل سجادة الوقت الذي تستحقه.','ab.3t':'حسب الطلب','ab.3':'لأننا نصنع حسب الطلب، يمكن تنفيذ معظم التصميمات بالمقاس الذي تحتاجه. وإن كانت لديك فكرتك الخاصة، نساعدك في تحويلها إلى سجادة.',
 'care.e':'مساعدة','care.t':'العناية بالسجاد','care.1t':'يوميًا','care.1':'نظّفها بالمكنسة مرة أو مرتين أسبوعيًا على قوة منخفضة بدون الفرشاة الدوّارة. انفض السجاد الصغير في الهواء الطلق.','care.2t':'الانسكابات','care.2':'تصرّف بسرعة: جفّف (ولا تفرك) بقطعة قماش بيضاء نظيفة من الأطراف إلى الداخل. استخدم ماءً باردًا وقليلًا من صابون خفيف عند الحاجة، ثم جفّف.','care.3t':'تساقط الوبر','care.3':'يتساقط بعض الوبر من السجاد الجديد في الأسابيع الأولى، وهذا طبيعي ويقل مع التنظيف المنتظم. قصّ أي خيط بارز بالمقص — ولا تسحبه أبدًا.','care.4t':'عمر أطول','care.4':'غيّر اتجاه السجادة كل بضعة أشهر ليتوزع الاستخدام، واستخدم طبقة مانعة للانزلاق تحتها، وأبعدها عن الشمس المباشرة القوية. للتنظيف العميق استعن بمتخصص.',
 'ct.e':'تواصل معنا','ct.t':'تواصل معنا','ct.l':'لديك سؤال عن تصميم أو مقاس أو طلب؟ يسعدنا مساعدتك.','ct.wa':'واتساب','ct.ig':'إنستجرام','ct.mail':'البريد الإلكتروني','ct.ph':'الهاتف','ct.form':'أو أرسل لنا رسالة','ct.send':'إرسال الرسالة','ct.none':'أرسل لنا رسالة وسنعود إليك.',
 'kind.Carpet':'سجاد','kind.Kilim':'كليم','kind.Set':'أطقم','vat.note':'الأسعار لا تشمل ضريبة القيمة المضافة ١٤٪','bag.vat':'ضريبة القيمة المضافة (١٤٪)','nf':'هذه الصفحة غير موجودة.'
}};

/* ---------- state ---------- */
var lang = (function () { try { return localStorage.getItem(LANG_KEY) || 'en'; } catch (e) { return 'en'; } })();
var CAT = null, bag = load(BAG_KEY) || [], sortBy = 'feat', kindF = '';
function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function $(id) { return document.getElementById(id); }
function money(n) {
  var s = Math.round(+n || 0).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US');
  return lang === 'ar' ? s + ' ج.م' : 'EGP ' + s;
}
function pname(p) { return lang === 'ar' ? (p.nameAr || p.name) : p.name; }
function palt(p) { return lang === 'ar' ? p.name : (p.nameAr || ''); }
function pdesc(p) { return lang === 'ar' ? (p.descAr || p.desc) : (p.desc || p.descAr); }
function sizeTxt(v) {
  if (v.w && v.l) return lang === 'ar' ? (v.w + ' × ' + v.l + ' سم') : (v.w + ' × ' + v.l + ' cm');
  return v.size;
}
function photoUrl(id, w) { return 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(id) + '=w' + (w || 900); }

/* ---------- API ---------- */
function call(fn, args) {
  return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args || [] }) })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j.ok) throw new Error(j.error || 'Error'); return j.result; });
}
function getCatalog() {
  var c = load(CAT_KEY);
  var fresh = call('pub_catalog').then(function (r) { save(CAT_KEY, { at: Date.now(), d: r }); return r; });
  if (c && c.d) { fresh.then(function (r) { var was = JSON.stringify(c.d.products), now = JSON.stringify(r.products); CAT = r; if (was !== now) route(); paintContact(); }).catch(function () {}); return Promise.resolve(c.d); }
  return fresh;
}

/* ---------- rug drawings (used until a product photo is added in the app) ---------- */
var PAL = [
  ['#F4EEE2', '#2F3A2C', '#A8833F', '#D8CBB3'],
  ['#E9DFCB', '#8A6F5A', '#2F3A2C', '#CDBB9C'],
  ['#2F3A2C', '#E9DFCB', '#A8833F', '#45543F'],
  ['#EDE5D6', '#A8833F', '#6B5644', '#D9CCB4'],
  ['#D9C9AC', '#3B4836', '#F4EEE2', '#C3B08F'],
  ['#8A6F5A', '#F2ECE0', '#D9B77A', '#7A604C']
];
function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return Math.abs(h); }
var uid = 0;
function rugSVG(p, v, pi) {
  var name = (p && p.name) || 'rug', h = hash(name), pal = PAL[pi != null ? pi : h % PAL.length];
  var w = (v && v.w) || 160, l = (v && v.l) || 230, W = 100, H = Math.round(100 * l / w);
  if (H < 60) H = 60; if (H > 220) H = 220;
  var bg = pal[0], fg = pal[1], ac = pal[2], soft = pal[3], id = 'r' + (++uid), n = name.toLowerCase();
  var b = 7, m = 4; // border width, margin
  var motif;
  var kind = /lotus/.test(n) ? 0 : /khayt/.test(n) ? 1 : /naseem|wadi/.test(n) ? 2 : /hajar/.test(n) ? 3 : /qaws/.test(n) ? 4 : /nakheel/.test(n) ? 5 : /hala/.test(n) ? 6 : h % 7;
  var fx = m + b + 2, fy = m + b + 2, fw = W - 2 * fx, fh = H - 2 * fy, s = '';
  if (kind === 0) { // lotus: circles grid
    s += '<pattern id="' + id + 'p" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="4.6" fill="none" stroke="' + fg + '" stroke-width=".7"/><circle cx="7" cy="7" r="1.6" fill="' + ac + '"/><path d="M7 0v2.4M7 11.6V14M0 7h2.4M11.6 7H14" stroke="' + soft + '" stroke-width=".6"/></pattern>';
    motif = '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" fill="url(#' + id + 'p)"/>';
  } else if (kind === 1) { // khayt: fine threads
    s += '<pattern id="' + id + 'p" width="6" height="40" patternUnits="userSpaceOnUse"><path d="M1 0v40" stroke="' + fg + '" stroke-width=".5"/><path d="M4 0v40" stroke="' + soft + '" stroke-width="1.4"/></pattern>';
    motif = '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" fill="url(#' + id + 'p)"/><rect x="' + (fx + fw * .3) + '" y="' + fy + '" width="1.4" height="' + fh + '" fill="' + ac + '"/>';
  } else if (kind === 2) { // waves
    s += '<pattern id="' + id + 'p" width="20" height="9" patternUnits="userSpaceOnUse"><path d="M0 5 Q5 0 10 5 T20 5" fill="none" stroke="' + fg + '" stroke-width=".9"/><path d="M0 8 Q5 3 10 8 T20 8" fill="none" stroke="' + soft + '" stroke-width=".6"/></pattern>';
    motif = '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" fill="url(#' + id + 'p)"/>';
  } else if (kind === 3) { // stones
    var st = '', r = h;
    for (var i = 0; i < 26; i++) { r = (r * 1103515245 + 12345) >>> 0; var x = fx + (r % 1000) / 1000 * (fw - 12); r = (r * 1103515245 + 12345) >>> 0; var y = fy + (r % 1000) / 1000 * (fh - 9); st += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (6 + i % 5) + '" height="' + (4 + i % 4) + '" rx="2.6" fill="' + (i % 4 ? soft : ac) + '" stroke="' + fg + '" stroke-width=".35"/>'; }
    motif = st;
  } else if (kind === 4) { // arches
    s += '<pattern id="' + id + 'p" width="16" height="18" patternUnits="userSpaceOnUse"><path d="M2 18V9a6 6 0 0 1 12 0v9" fill="none" stroke="' + fg + '" stroke-width=".8"/><path d="M5.5 18v-8a2.5 2.5 0 0 1 5 0v8" fill="' + soft + '"/></pattern>';
    motif = '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" fill="url(#' + id + 'p)"/>';
  } else if (kind === 5) { // palm chevrons
    s += '<pattern id="' + id + 'p" width="12" height="10" patternUnits="userSpaceOnUse"><path d="M0 8 L6 2 L12 8" fill="none" stroke="' + fg + '" stroke-width=".9"/><path d="M6 2v8" stroke="' + ac + '" stroke-width=".5"/></pattern>';
    motif = '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" fill="url(#' + id + 'p)"/>';
  } else { // halo: nested frames
    var fr = '';
    for (var k = 0; k < 6; k++) { var d = k * 5; if (fw - 2 * d < 8 || fh - 2 * d < 8) break; fr += '<rect x="' + (fx + d) + '" y="' + (fy + d) + '" width="' + (fw - 2 * d) + '" height="' + (fh - 2 * d) + '" rx="' + (k * 3) + '" fill="none" stroke="' + (k % 2 ? ac : fg) + '" stroke-width="' + (k % 2 ? .6 : 1) + '"/>'; }
    motif = fr + '<ellipse cx="' + (W / 2) + '" cy="' + (H / 2) + '" rx="6" ry="9" fill="' + ac + '"/>';
  }
  // border band with small diamonds
  s += '<pattern id="' + id + 'b" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M3 .6L5.4 3 3 5.4 .6 3Z" fill="' + ac + '"/></pattern>';
  var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(name) + '"><defs>' + s + '</defs>' +
    '<rect width="' + W + '" height="' + H + '" fill="' + bg + '"/>' +
    '<rect x="' + m + '" y="' + m + '" width="' + (W - 2 * m) + '" height="' + (H - 2 * m) + '" fill="none" stroke="' + fg + '" stroke-width="1"/>' +
    '<rect x="' + (m + 1.6) + '" y="' + (m + 1.6) + '" width="' + (W - 2 * m - 3.2) + '" height="' + (H - 2 * m - 3.2) + '" fill="none" stroke="url(#' + id + 'b)" stroke-width="4"/>' +
    '<rect x="' + (m + b) + '" y="' + (m + b) + '" width="' + (W - 2 * (m + b)) + '" height="' + (H - 2 * (m + b)) + '" fill="none" stroke="' + fg + '" stroke-width=".6"/>' +
    motif + '</svg>';
  return '<div class="rugwrap">' + svg + '</div>';
}
function visual(p, v, cls, w) {
  if (p && p.photo) return '<div class="' + cls + ' photo"><img src="' + esc(photoUrl(p.photo, w)) + '" alt="' + esc(pname(p)) + '" loading="lazy"></div>';
  return '<div class="' + cls + '">' + rugSVG(p, v) + '</div>';
}

/* ---------- helpers ---------- */
function products() { return (CAT && CAT.products) || []; }
function findP(id) { return products().filter(function (p) { return p.id === id; })[0]; }
function findV(sku) { var r = null; products().forEach(function (p) { p.variants.forEach(function (v) { if (v.sku === sku) r = { p: p, v: v }; }); }); return r; }
function minPrice(p) { return Math.min.apply(null, p.variants.map(function (v) { return v.price; })); }
function bagCount() { return bag.reduce(function (a, b) { return a + b.qty; }, 0); }
function paintBag() { var n = bagCount(), el = $('bagCount'); el.textContent = n; el.hidden = !n; }
function toast(msg) { var el = $('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 2600); }
function waLink(text) {
  var n = CAT && CAT.contact && CAT.contact.whatsapp; if (!n) return '';
  n = String(n).replace(/\D/g, ''); if (n.indexOf('0') === 0) n = '2' + n;
  return 'https://wa.me/' + n + (text ? '?text=' + encodeURIComponent(text) : '');
}
function card(p) {
  var v = p.variants[0], alt = palt(p);
  return '<a class="card fade" href="#/p/' + encodeURIComponent(p.id) + '">' + visual(p, v, 'ph', 700) +
    '<div class="meta"><span class="nm">' + esc(pname(p)) + '</span>' + (alt ? '<span class="alt">' + esc(alt) + '</span>' : '') + '</div>' +
    '<div class="pr">' + (p.variants.length > 1 ? t('from') + ' ' : '') + money(minPrice(p)) + (p.variants.length > 1 ? ' · ' + p.variants.length + ' ' + t('sizes') : ' · ' + esc(sizeTxt(v))) + '</div></a>';
}
function skel(n) { var s = ''; for (var i = 0; i < n; i++) s += '<div><div class="skel"></div></div>'; return s; }

/* ---------- views ---------- */
var V = {};
V.home = function () {
  var ps = products(), a = ps[0], b = ps[1];
  return '<section class="hero"><div class="pat"></div><div class="wrap">' +
    '<div class="fade"><p class="eyebrow">' + t('hero.eyebrow') + '</p><h1 class="serif">' + t('hero.title') + '</h1><p class="lead">' + t('hero.lead') + '</p>' +
    '<div class="cta"><a class="btn gold" href="#/collection">' + t('hero.shop') + '</a><a class="btn light" href="#/custom">' + t('hero.custom') + '</a></div></div>' +
    '<div class="hero-art">' + (a ? rugSVG(a, a.variants[0], 0) : rugSVG({ name: 'Lotus' }, null, 0)) + (b ? rugSVG(b, b.variants[0], 3).replace('class="rugwrap"', 'class="rugwrap b"') : '') + '</div>' +
    '</div></section>' +
    '<section class="strip"><div class="wrap"><div>' + t('strip.1') + '</div><div>' + t('strip.2') + '</div><div>' + t('strip.3') + '</div><div>' + t('strip.4') + '</div></div></section>' +
    '<section class="sec"><div class="wrap"><div class="head"><div><p class="eyebrow">' + t('home.collsub') + '</p><h2>' + t('home.coll') + '</h2></div><a class="btn ghost" href="#/collection">' + t('home.all') + '</a></div>' +
    '<div class="grid">' + (ps.length ? ps.slice(0, 8).map(card).join('') : skel(4)) + '</div></div></section>' +
    '<section class="feature"><div class="tx"><p class="eyebrow">' + t('home.custom.e') + '</p><h2>' + t('home.custom.t') + '</h2><p class="lead">' + t('home.custom.l') + '</p><div><a class="btn" href="#/custom">' + t('home.custom.b') + '</a></div></div>' +
    '<div class="vis">' + rugSVG(ps[2] || { name: 'Qaws' }, { w: 160, l: 230 }) + '</div></section>' +
    '<section class="sec"><div class="wrap"><p class="eyebrow">' + t('how.e') + '</p><h2 style="margin-bottom:40px">' + t('how.t') + '</h2><div class="steps">' +
    [1, 2, 3, 4].map(function (i) { return '<div class="step"><h3>' + t('how.' + i + 't') + '</h3><p>' + t('how.' + i + 'p') + '</p></div>'; }).join('') + '</div></div></section>';
};
V.collection = function () {
  var ps = products().slice(), kinds = [];
  ps.forEach(function (p) { if (p.kind && kinds.indexOf(p.kind) < 0) kinds.push(p.kind); });
  if (kindF) ps = ps.filter(function (p) { return p.kind === kindF; });
  if (sortBy === 'low') ps.sort(function (a, b) { return minPrice(a) - minPrice(b); });
  if (sortBy === 'high') ps.sort(function (a, b) { return minPrice(b) - minPrice(a); });
  var chips = kinds.length > 1 ? '<button class="chip' + (kindF ? '' : ' on') + '" data-kind="">' + t('coll.all') + '</button>' + kinds.map(function (k) { return '<button class="chip' + (kindF === k ? ' on' : '') + '" data-kind="' + esc(k) + '">' + esc(T[lang]['kind.' + k] || k) + '</button>'; }).join('') : '';
  return '<div class="wrap"><div class="pagehead"><p class="eyebrow">' + t('coll.e') + '</p><h1>' + t('coll.t') + '</h1><p class="lead">' + t('coll.l') + '</p></div>' +
    '<div class="filters">' + chips + '<select id="sort" aria-label="' + t('coll.sort') + '"><option value="feat">' + t('sort.feat') + '</option><option value="low">' + t('sort.low') + '</option><option value="high">' + t('sort.high') + '</option></select></div>' +
    '<div class="grid" style="padding-bottom:80px">' + (CAT ? (ps.length ? ps.map(card).join('') : '<p class="muted">' + t('coll.none') + '</p>') : skel(8)) + '</div></div>';
};
V.product = function (id) {
  var p = findP(id);
  if (!p) return CAT ? V.nf() : '<div class="wrap" style="padding:80px 22px"><div class="skel" style="max-width:480px"></div></div>';
  var sel = V.product.sel && findV(V.product.sel) && findV(V.product.sel).p.id === p.id ? V.product.sel : p.variants[0].sku;
  var v = findV(sel).v, desc = pdesc(p), alt = palt(p);
  return '<div class="wrap"><div class="crumbs"><a href="#/collection">' + t('nav.collection') + '</a> / ' + esc(pname(p)) + '</div>' +
    '<div class="pd"><div>' + visual(p, v, 'gal', 1400) + '</div><div class="fade">' +
    (p.collection ? '<p class="eyebrow">' + esc(lang === 'ar' ? (colAr(p.collection) || p.collection) : p.collection) + '</p>' : '') +
    '<h1>' + esc(pname(p)) + '</h1>' + (alt ? '<div class="alt">' + esc(alt) + '</div>' : '') +
    '<div class="price" id="price">' + money(v.price) + '</div><div class="note">' + t('vat.note') + '</div>' +
    (desc ? '<p class="muted" style="margin-top:18px">' + esc(desc) + '</p>' : '') +
    '<div class="opt">' + t('size') + '</div><div class="sizes">' + p.variants.map(function (x) {
      return '<button class="size' + (x.sku === sel ? ' on' : '') + '" data-sku="' + esc(x.sku) + '"><b>' + esc(sizeTxt(x)) + '</b><span>' + money(x.price) + '</span></button>'; }).join('') + '</div>' +
    '<div class="buy"><div class="qty"><button type="button" data-q="-1" aria-label="-">−</button><input id="qty" value="1" inputmode="numeric" aria-label="' + t('qty') + '"><button type="button" data-q="1" aria-label="+">+</button></div>' +
    '<button class="btn" id="add" data-sku="' + esc(sel) + '">' + t('add') + '</button></div>' +
    '<p style="margin-top:18px;font-size:14px">' + t('other.size') + ' <a class="link" href="#/custom/' + encodeURIComponent(p.id) + '">' + t('ask.quote') + '</a></p>' +
    '<div class="facts"><details open><summary>' + t('f.made.t') + '</summary><p>' + t('f.made.p') + '</p></details><details><summary>' + t('f.del.t') + '</summary><p>' + t('f.del.p') + '</p></details><details><summary>' + t('f.care.t') + '</summary><p>' + t('f.care.p') + ' <a class="link" href="#/care">' + t('nav.care') + '</a></p></details></div>' +
    '</div></div>' + related(p) + '</div>';
};
function colAr(name) { var c = ((CAT && CAT.collections) || []).filter(function (x) { return x.name === name; })[0]; return c && c.nameAr; }
function related(p) {
  var r = products().filter(function (x) { return x.id !== p.id; }).slice(0, 4);
  return r.length ? '<div style="padding:24px 0 88px;border-top:1px solid var(--line)"><h2 style="margin:40px 0 30px">' + t('home.coll') + '</h2><div class="grid">' + r.map(card).join('') + '</div></div>' : '';
}
V.basket = function () {
  clean();
  if (!bag.length) return '<div class="wrap empty"><h1 style="margin-bottom:12px">' + t('bag.t') + '</h1><p class="muted">' + t('bag.empty') + '</p><p style="margin-top:28px"><a class="btn" href="#/collection">' + t('bag.browse') + '</a></p></div>';
  var sub = 0, rows = bag.map(function (it, i) {
    var f = findV(it.sku); if (!f) return ''; var line = f.v.price * it.qty; sub += line;
    return '<div class="line">' + visual(f.p, f.v, 'th', 200) + '<div><div class="nm">' + esc(pname(f.p)) + '</div><div class="sub">' + esc(sizeTxt(f.v)) + ' · ' + money(f.v.price) + ' ' + t('price.each') + '</div>' +
      '<div class="qty"><button type="button" data-lq="' + i + '" data-d="-1">−</button><input value="' + it.qty + '" readonly aria-label="' + t('qty') + '"><button type="button" data-lq="' + i + '" data-d="1">+</button></div></div>' +
      '<div class="rt"><div>' + money(line) + '</div><button class="link" data-rm="' + i + '" style="margin-top:8px">' + t('bag.remove') + '</button></div></div>';
  }).join('');
  return '<div class="wrap"><div class="pagehead"><h1>' + t('bag.t') + '</h1></div><div class="cart"><div>' + rows +
    '<p style="margin-top:24px"><a class="link" href="#/collection">' + t('bag.cont') + '</a></p></div>' +
    '<aside class="sum"><div class="row"><span>' + t('bag.sub') + '</span><span>' + money(sub) + '</span></div><div class="row muted"><span>' + t('bag.del') + '</span><span>' + t('bag.delv') + '</span></div>' +
    '<div class="row"><span>' + t('bag.vat') + '</span><span>' + money(sub * 0.14) + '</span></div><div class="row tot"><span>' + t('bag.total') + '</span><span>' + money(sub * 1.14) + '</span></div>' +
    '<a class="btn wide" style="margin-top:18px" href="#/checkout">' + t('bag.checkout') + '</a></aside></div></div>';
};
function clean() { if (!CAT) return; var b = bag.filter(function (it) { return findV(it.sku); }); if (b.length !== bag.length) { bag = b; save(BAG_KEY, bag); paintBag(); } }
function fld(id, label, type, extra, full) {
  return '<div class="fld' + (full ? ' full' : '') + '"><label for="' + id + '">' + label + '</label>' +
    (type === 'textarea' ? '<textarea id="' + id + '" ' + (extra || '') + '></textarea>' : '<input id="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '>') + '</div>';
}
function honeypot() { return '<div class="hp" aria-hidden="true"><label>Website<input id="website" tabindex="-1" autocomplete="off"></label></div>'; }
V.checkout = function () {
  clean();
  if (!bag.length) return V.basket();
  var sub = 0, list = bag.map(function (it) { var f = findV(it.sku); if (!f) return ''; sub += f.v.price * it.qty; return '<div class="row"><span>' + esc(pname(f.p)) + ' · ' + esc(sizeTxt(f.v)) + ' × ' + it.qty + '</span><span>' + money(f.v.price * it.qty) + '</span></div>'; }).join('');
  var me = load('aseel_shop_me') || {};
  return '<div class="wrap"><div class="pagehead"><h1>' + t('co.t') + '</h1><p class="lead">' + t('co.l') + '</p></div><div class="cart"><form id="coForm" novalidate>' +
    '<h3 style="margin-bottom:18px">' + t('co.you') + '</h3><div class="form">' +
    fld('name', t('co.name'), 'text', 'autocomplete="name" required value="' + esc(me.name || '') + '"') +
    fld('phone', t('co.phone'), 'tel', 'autocomplete="tel" inputmode="tel" required dir="ltr" value="' + esc(me.phone || '') + '"') +
    fld('email', t('co.email'), 'email', 'autocomplete="email" dir="ltr" value="' + esc(me.email || '') + '"') +
    fld('city', t('co.city'), 'text', 'autocomplete="address-level2" value="' + esc(me.city || '') + '"') +
    fld('address', t('co.addr'), 'text', 'autocomplete="street-address" value="' + esc(me.address || '') + '"', true) +
    '<div class="fld full"><label>' + t('co.pay') + '</label><div class="radios">' +
    ['cod', 'insta', 'bank'].map(function (k, i) { return '<label class="radio"><input type="radio" name="pay" value="' + k + '"' + (i ? '' : ' checked') + '><span>' + t('pay.' + k) + '<small>' + t('pay.' + k + '.s') + '</small></span></label>'; }).join('') + '</div></div>' +
    fld('message', t('co.note'), 'textarea', 'maxlength="1500"', true) + honeypot() +
    '<div class="full"><div class="err" id="err"></div><button class="btn wide" id="send" type="submit">' + t('co.place') + '</button></div></div></form>' +
    '<aside class="sum"><h3 style="margin-bottom:14px">' + t('co.summary') + '</h3>' + list + '<div class="row muted"><span>' + t('bag.del') + '</span><span>' + t('bag.delv') + '</span></div><div class="row"><span>' + t('bag.vat') + '</span><span>' + money(sub * 0.14) + '</span></div><div class="row tot"><span>' + t('bag.total') + '</span><span>' + money(sub * 1.14) + '</span></div></aside></div></div>';
};
V.custom = function (pid) {
  var p = pid && findP(pid);
  var opts = '<option value="">' + t('cu.own') + '</option>' + products().map(function (x) { return '<option value="' + esc(x.name) + '"' + (p && p.id === x.id ? ' selected' : '') + '>' + esc(pname(x)) + (palt(x) ? ' — ' + esc(palt(x)) : '') + '</option>'; }).join('');
  var me = load('aseel_shop_me') || {};
  return '<div class="wrap"><div class="pagehead"><p class="eyebrow">' + t('cu.e') + '</p><h1>' + t('cu.t') + '</h1><p class="lead">' + t('cu.l') + '</p></div>' +
    '<form id="quForm" class="prose" style="padding-bottom:88px;max-width:760px" novalidate><div class="form">' +
    '<div class="fld"><label for="design">' + t('cu.design') + '</label><select id="design">' + opts + '</select></div>' +
    fld('size', t('cu.size'), 'text', 'placeholder="' + t('cu.sizeph') + '"') +
    fld('qty', t('cu.qty'), 'number', 'min="1" max="50" value="1"') +
    fld('city', t('co.city'), 'text', 'value="' + esc(me.city || '') + '"') +
    fld('name', t('co.name'), 'text', 'autocomplete="name" value="' + esc(me.name || '') + '"') +
    fld('phone', t('co.phone'), 'tel', 'autocomplete="tel" dir="ltr" value="' + esc(me.phone || '') + '"') +
    fld('email', t('co.email'), 'email', 'autocomplete="email" dir="ltr" value="' + esc(me.email || '') + '"', true) +
    fld('message', t('cu.msg'), 'textarea', 'maxlength="1500" placeholder="' + t('cu.msgph') + '"', true) + honeypot() +
    '<div class="full"><div class="err" id="err"></div><button class="btn" id="send" type="submit">' + t('cu.send') + '</button></div></div></form></div>';
};
V.done = function (ref, kind) {
  var wa = waLink((lang === 'ar' ? 'مرحبًا، رقم طلبي ' : 'Hello, my reference is ') + ref);
  return '<div class="wrap done fade"><svg class="emb" aria-hidden="true"><use href="logo.svg#emblem"></use></svg><h1>' + t('done.t') + '</h1>' +
    '<p class="lead" style="margin:16px auto 0">' + t(kind === 'order' ? 'done.order' : 'done.quote') + '</p>' +
    '<div class="muted" style="margin-top:22px;font-size:13px">' + t('done.ref') + '</div><div class="ref" dir="ltr">' + esc(ref) + '</div>' +
    '<p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:18px">' + (wa ? '<a class="btn" href="' + esc(wa) + '" target="_blank" rel="noopener">' + t('done.wa') + '</a>' : '') + '<a class="btn ghost" href="#/">' + t('done.home') + '</a></p></div>';
};
V.about = function () {
  var ps = products();
  return '<div class="wrap"><div class="pagehead"><p class="eyebrow">' + t('ab.e') + '</p><h1>' + t('ab.t') + '</h1></div>' +
    '<div class="pd" style="grid-template-columns:1fr 1fr"><div class="prose"><p>' + t('ab.1') + '</p><p>' + t('ab.2') + '</p><h3>' + t('ab.3t') + '</h3><p>' + t('ab.3') + '</p>' +
    '<p style="margin-top:30px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#/collection">' + t('hero.shop') + '</a><a class="btn ghost" href="#/custom">' + t('home.custom.b') + '</a></p></div>' +
    '<div class="gal">' + rugSVG(ps[3] || { name: 'Hajar' }, { w: 160, l: 230 }) + '</div></div></div>';
};
V.care = function () {
  return '<div class="wrap"><div class="pagehead"><p class="eyebrow">' + t('care.e') + '</p><h1>' + t('care.t') + '</h1></div><div class="prose" style="padding-bottom:88px">' +
    [1, 2, 3, 4].map(function (i) { return '<h3>' + t('care.' + i + 't') + '</h3><p>' + t('care.' + i) + '</p>'; }).join('') + '</div></div>';
};
V.contact = function () {
  return '<div class="wrap"><div class="pagehead"><p class="eyebrow">' + t('ct.e') + '</p><h1>' + t('ct.t') + '</h1><p class="lead">' + t('ct.l') + '</p></div>' +
    '<div id="cboxes">' + contactBoxes() + '</div>' +
    '<h3 style="margin:56px 0 18px">' + t('ct.form') + '</h3><form id="ctForm" style="max-width:760px;padding-bottom:88px" novalidate><div class="form">' +
    fld('name', t('co.name'), 'text', 'autocomplete="name"') + fld('phone', t('co.phone'), 'tel', 'autocomplete="tel" dir="ltr"') +
    fld('email', t('co.email'), 'email', 'autocomplete="email" dir="ltr"', true) + fld('message', t('cu.msg'), 'textarea', 'maxlength="1500"', true) + honeypot() +
    '<div class="full"><div class="err" id="err"></div><button class="btn" id="send" type="submit">' + t('ct.send') + '</button></div></div></form></div>';
};
function contactBoxes() {
  var c = (CAT && CAT.contact) || {}, out = [];
  if (c.whatsapp) out.push('<a class="cbox" href="' + esc(waLink()) + '" target="_blank" rel="noopener"><b>' + t('ct.wa') + '</b><span>' + esc(c.whatsapp) + '</span></a>');
  if (c.instagram) out.push('<a class="cbox" href="https://instagram.com/' + esc(String(c.instagram).replace(/^@/, '')) + '" target="_blank" rel="noopener"><b>' + t('ct.ig') + '</b><span>@' + esc(String(c.instagram).replace(/^@/, '')) + '</span></a>');
  if (c.email) out.push('<a class="cbox" href="mailto:' + esc(c.email) + '"><b>' + t('ct.mail') + '</b><span>' + esc(c.email) + '</span></a>');
  if (c.phone) out.push('<a class="cbox" href="tel:' + esc(String(c.phone).replace(/[^\d+]/g, '')) + '"><b>' + t('ct.ph') + '</b><span>' + esc(c.phone) + '</span></a>');
  return out.length ? '<div class="contact-grid">' + out.join('') + '</div>' : '<p class="muted">' + t('ct.none') + '</p>';
}
function paintContact() {
  var c = (CAT && CAT.contact) || {}, h = '<h4>' + t('foot.reach') + '</h4>';
  if (c.whatsapp) h += '<a href="' + esc(waLink()) + '" target="_blank" rel="noopener">WhatsApp</a>';
  if (c.instagram) h += '<a href="https://instagram.com/' + esc(String(c.instagram).replace(/^@/, '')) + '" target="_blank" rel="noopener">Instagram</a>';
  if (c.email) h += '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>';
  h += '<a href="#/contact">' + t('nav.contact') + '</a>';
  $('fcontact').innerHTML = h;
  var w = document.querySelector('.wa');
  if (c.whatsapp && !w) { w = document.createElement('a'); w.className = 'wa'; w.target = '_blank'; w.rel = 'noopener'; w.setAttribute('aria-label', 'WhatsApp'); w.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.7 11.5 11.5 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>'; document.body.appendChild(w); }
  if (w) w.href = waLink();
}
V.nf = function () { return '<div class="wrap empty"><h1>404</h1><p class="muted">' + t('nf') + '</p><p style="margin-top:24px"><a class="btn" href="#/">' + t('done.home') + '</a></p></div>'; };

/* ---------- router ---------- */
var last = '';
function route() {
  var h = location.hash.replace(/^#\/?/, ''), parts = h.split('/'), v = $('view'), html;
  var page = parts[0] || 'home';
  switch (page) {
    case 'home': html = V.home(); break;
    case 'collection': html = V.collection(); break;
    case 'p': html = V.product(decodeURIComponent(parts[1] || '')); break;
    case 'basket': html = V.basket(); break;
    case 'checkout': html = V.checkout(); break;
    case 'custom': html = V.custom(decodeURIComponent(parts[1] || '')); break;
    case 'done': html = V.done(decodeURIComponent(parts[1] || ''), parts[2]); break;
    case 'about': html = V.about(); break;
    case 'care': html = V.care(); break;
    case 'contact': html = V.contact(); break;
    default: html = V.nf();
  }
  v.innerHTML = html;
  document.querySelectorAll('.nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#/' + page || (page === 'p' && a.getAttribute('href') === '#/collection')); });
  var s = $('sort'); if (s) s.value = sortBy;
  if (last !== h) { window.scrollTo(0, 0); last = h; }
  closeNav();
}
function paintStatic() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
  $('lang').textContent = lang === 'ar' ? 'English' : 'عربي';
  paintContact();
}
function closeNav() { $('nav').classList.remove('open'); $('burger').setAttribute('aria-expanded', 'false'); }

/* ---------- events ---------- */
document.addEventListener('click', function (e) {
  var el = e.target.closest('button, [data-kind]'); if (!el) return;
  if (el.id === 'lang') { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem(LANG_KEY, lang); } catch (x) {} paintStatic(); route(); return; }
  if (el.id === 'burger') { var o = !$('nav').classList.contains('open'); $('nav').classList.toggle('open', o); el.setAttribute('aria-expanded', String(o)); return; }
  if (el.hasAttribute('data-kind')) { kindF = el.getAttribute('data-kind'); route(); return; }
  if (el.classList.contains('size')) {
    var sk = el.getAttribute('data-sku'), fv = findV(sk); V.product.sel = sk; if (!fv) return;
    document.querySelectorAll('.size').forEach(function (b) { b.classList.toggle('on', b === el); });
    $('price').textContent = money(fv.v.price); $('add').setAttribute('data-sku', sk);
    var g = document.querySelector('.pd .gal'); if (g && !fv.p.photo) g.innerHTML = rugSVG(fv.p, fv.v);
    return;
  }
  if (el.hasAttribute('data-q')) { var q = $('qty'); q.value = Math.max(1, Math.min(20, (parseInt(q.value, 10) || 1) + (+el.getAttribute('data-q')))); return; }
  if (el.id === 'add') {
    var sku = el.getAttribute('data-sku'), n = Math.max(1, Math.min(20, parseInt($('qty').value, 10) || 1)), ex = bag.filter(function (b) { return b.sku === sku; })[0];
    if (ex) ex.qty = Math.min(20, ex.qty + n); else bag.push({ sku: sku, qty: n });
    save(BAG_KEY, bag); paintBag(); toast(t('added')); return;
  }
  if (el.hasAttribute('data-lq')) { var i = +el.getAttribute('data-lq'); bag[i].qty = Math.max(1, Math.min(20, bag[i].qty + (+el.getAttribute('data-d')))); save(BAG_KEY, bag); paintBag(); route(); return; }
  if (el.hasAttribute('data-rm')) { bag.splice(+el.getAttribute('data-rm'), 1); save(BAG_KEY, bag); paintBag(); route(); return; }
});
document.addEventListener('change', function (e) { if (e.target.id === 'sort') { sortBy = e.target.value; route(); } });
function val(id) { var el = $(id); return el ? String(el.value || '').trim() : ''; }
function remember() { save('aseel_shop_me', { name: val('name'), phone: val('phone'), email: val('email'), city: val('city') || (load('aseel_shop_me') || {}).city, address: val('address') || (load('aseel_shop_me') || {}).address }); }
document.addEventListener('submit', function (e) {
  var f = e.target; if (!/^(coForm|quForm|ctForm)$/.test(f.id)) return;
  e.preventDefault();
  var err = $('err'), btn = $('send'); err.textContent = '';
  if (!val('name') || val('phone').replace(/\D/g, '').length < 8) { err.textContent = t('err.req'); return; }
  var payload = { name: val('name'), phone: val('phone'), email: val('email'), city: val('city'), message: val('message'), website: val('website') };
  if (f.id === 'coForm') {
    if (!val('city') || !val('address')) { err.textContent = t('err.addr'); return; }
    var pay = (f.querySelector('input[name=pay]:checked') || {}).value || 'cod';
    payload.type = 'order'; payload.address = val('address'); payload.payment = T.en['pay.' + pay]; payload.items = bag.map(function (b) { return { sku: b.sku, qty: b.qty }; });
  } else if (f.id === 'quForm') {
    payload.type = 'quote'; payload.design = val('design') || 'Custom / own design'; payload.size = val('size'); payload.qty = val('qty');
  } else {
    payload.type = 'quote'; payload.design = 'Contact form message';
  }
  remember();
  var label = btn.textContent; btn.disabled = true; btn.textContent = t('co.sending');
  call('pub_submit', [payload]).then(function (r) {
    if (payload.type === 'order') { bag = []; save(BAG_KEY, bag); paintBag(); }
    location.hash = '#/done/' + encodeURIComponent(r.ref) + '/' + payload.type;
  }).catch(function (x) {
    btn.disabled = false; btn.textContent = label;
    var m = String((x && x.message) || '');
    err.textContent = /phone|name|basket|Too many/i.test(m) && lang === 'en' ? m : t('err.net');
  });
});
window.addEventListener('hashchange', route);
window.addEventListener('scroll', function () { $('top').classList.toggle('sc', window.scrollY > 8); }, { passive: true });

/* ---------- start ---------- */
$('yr').textContent = new Date().getFullYear();
paintStatic(); paintBag(); route();
getCatalog().then(function (r) { CAT = r; paintStatic(); route(); }).catch(function () { if (!CAT) { $('view').insertAdjacentHTML('afterbegin', '<div class="wrap"><p class="err" style="padding-top:24px">' + t('err.load') + '</p></div>'); } });
})();
