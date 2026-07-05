import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShoppingCart, Search, Plus, Minus, X, Star, Phone, Mail, MapPin, Clock,
  Flame, ChevronDown, ChevronRight, Menu as MenuIcon, Leaf, Truck, ShoppingBag,
  Calendar, Users, Globe, Check, Trash2, Instagram, Facebook, Utensils, Heart,
} from 'lucide-react';

/* ------------------------------------------------------------------ *
 *  Sizzling Bites — premium restaurant frontend (single-file demo)
 *  Menu is data-driven: add rows to MENU (or load from an API) to grow
 *  toward 500+ items. UI strings are keyed for full i18n (8 languages).
 * ------------------------------------------------------------------ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Nastaliq+Urdu:wght@400;700&family=Noto+Kufi+Arabic:wght@400;700&display=swap');

:root{
  --char:#141010; --char2:#1B1513; --surf:#221A16; --surf2:#2B211B;
  --line:#3A2E26; --ember:#FF5B24; --flame:#E11D2A; --gold:#E8B04B;
  --cream:#F6EFE6; --ash:#B8AA9E; --ash2:#8C7E72;
}
*{box-sizing:border-box;}
body{margin:0;background:var(--char);}
.sb{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--char);color:var(--cream);min-height:100vh;}
.sb[dir="rtl"]{font-family:'Noto Nastaliq Urdu','Plus Jakarta Sans',sans-serif;}
.sb.ar[dir="rtl"]{font-family:'Noto Kufi Arabic','Plus Jakarta Sans',sans-serif;}
.dp{font-family:'Bricolage Grotesque','Plus Jakarta Sans',sans-serif;letter-spacing:-.02em;line-height:1.02;}
.sb[dir="rtl"] .dp{font-family:inherit;letter-spacing:0;line-height:1.5;}

.txt-cream{color:var(--cream);} .txt-ash{color:var(--ash);} .txt-ash2{color:var(--ash2);}
.txt-ember{color:var(--ember);} .txt-gold{color:var(--gold);}
.bg-char{background:var(--char);} .bg-char2{background:var(--char2);} .bg-surf{background:var(--surf);} .bg-surf2{background:var(--surf2);}
.brd{border-color:var(--line);}
.flame-grad{background:linear-gradient(135deg,var(--flame),var(--ember));}
.flame-text{background:linear-gradient(115deg,var(--gold) 0%,var(--ember) 50%,var(--flame) 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}
.chip-ember{background:radial-gradient(120% 120% at 30% 20%, rgba(255,91,36,.22), rgba(20,16,16,.2));}
.dish-thumb{width:100%;height:150px;}
.dish-thumb img{width:100%;height:100%;object-fit:cover;display:block;}

.btn-flame{background:linear-gradient(135deg,var(--flame),var(--ember));color:#fff;border:none;transition:filter .2s ease, transform .2s ease;}
.btn-flame:hover{filter:brightness(1.08);}
.btn-flame:active{transform:translateY(1px);}
.btn-ghost{background:transparent;border:1px solid var(--line);color:var(--cream);transition:border-color .2s ease,background .2s ease;}
.btn-ghost:hover{border-color:var(--gold);background:rgba(232,176,75,.06);}

.card{background:var(--surf);border:1px solid var(--line);transition:transform .25s ease,border-color .25s ease,background .25s ease;}
.card:hover{transform:translateY(-4px);border-color:var(--ember);background:var(--surf2);}

.field{background:var(--char2);border:1px solid var(--line);color:var(--cream);transition:border-color .2s ease;}
.field:focus{outline:none;border-color:var(--ember);}
.field::placeholder{color:var(--ash2);}

.tab{border:1px solid var(--line);color:var(--ash);background:transparent;transition:all .2s ease;white-space:nowrap;}
.tab:hover{color:var(--cream);border-color:var(--ash2);}
.tab.on{background:linear-gradient(135deg,var(--flame),var(--ember));border-color:transparent;color:#fff;}

.hairline{height:1px;background:linear-gradient(90deg,transparent,var(--line),transparent);}
*:focus-visible{outline:2px solid var(--gold);outline-offset:2px;border-radius:4px;}

@keyframes rise{0%{transform:translateY(0) scale(1);opacity:0;}12%{opacity:.9;}100%{transform:translateY(-150px) scale(.25);opacity:0;}}
.ember-dot{position:absolute;bottom:-4px;width:7px;height:7px;border-radius:9999px;background:radial-gradient(circle,var(--gold),var(--ember) 55%,transparent 75%);animation:rise linear infinite;pointer-events:none;}
@keyframes glow{0%,100%{opacity:.45;transform:scale(1);}50%{opacity:.8;transform:scale(1.06);}}
.heat{animation:glow 6s ease-in-out infinite;}
@keyframes floatup{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
.reveal{animation:floatup .7s cubic-bezier(.2,.7,.3,1) both;}
.drawer{transition:transform .3s cubic-bezier(.2,.7,.3,1);}
.toast{animation:floatup .3s ease both;}
@keyframes hb{0%,100%{transform:scale(1);}30%{transform:scale(1.35);}}
.heart-on{animation:hb .4s ease;}

/* category showcase — arched cards */
.showcase{display:flex;gap:16px;overflow-x:auto;scroll-behavior:smooth;padding:8px 2px 20px;scroll-snap-type:x proximity;scrollbar-width:none;-ms-overflow-style:none;}
.showcase::-webkit-scrollbar{display:none;}
.cat-card{position:relative;flex:0 0 auto;width:176px;min-height:226px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;padding:26px 16px 20px;cursor:pointer;background:linear-gradient(180deg,var(--surf2),var(--surf));border:1px solid var(--line);border-radius:88px 88px 26px 26px;overflow:hidden;transition:transform .28s cubic-bezier(.2,.7,.3,1),border-color .28s ease,box-shadow .28s ease;}
.cat-card::before{content:"";position:absolute;top:-32%;left:50%;transform:translateX(-50%);width:150px;height:150px;border-radius:9999px;background:radial-gradient(circle,rgba(255,91,36,.20),transparent 68%);opacity:.75;pointer-events:none;}
.cat-card:hover{transform:translateY(-6px);border-color:var(--ember);box-shadow:0 18px 42px -18px rgba(255,91,36,.55);}
.cat-card.on{border-color:var(--ember);box-shadow:0 14px 34px -18px rgba(255,91,36,.5);}
.cat-plate{position:relative;z-index:1;width:106px;height:106px;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:52px;line-height:1;background:radial-gradient(120% 120% at 30% 22%,rgba(255,91,36,.30),rgba(20,16,16,.4));border:1px solid var(--line);overflow:hidden;box-shadow:inset 0 0 26px rgba(0,0,0,.4);transition:transform .28s ease;}
.cat-card:hover .cat-plate{transform:scale(1.06);}
.cat-plate img{width:100%;height:100%;object-fit:cover;display:block;}
.cat-name{position:relative;z-index:1;margin-top:16px;text-align:center;font-weight:800;font-size:15px;line-height:1.2;letter-spacing:-.01em;color:var(--cream);}
.cat-underline{position:relative;z-index:1;margin-top:10px;width:34px;height:4px;border-radius:9999px;background:linear-gradient(90deg,var(--ember),var(--flame));}
.cat-dot{position:absolute;bottom:14px;right:16px;width:26px;height:26px;border-radius:9999px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--flame),var(--ember));color:#fff;box-shadow:0 4px 12px -3px rgba(225,29,42,.7);transition:transform .28s ease;}
.sb[dir="rtl"] .cat-dot{right:auto;left:16px;}
.cat-card:hover .cat-dot{transform:scale(1.14);}
.sc-arrow{flex:0 0 auto;width:44px;height:44px;border-radius:9999px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--flame),var(--ember));color:#fff;border:none;cursor:pointer;box-shadow:0 10px 24px -10px rgba(225,29,42,.8);transition:filter .2s ease,transform .15s ease;}
.sc-arrow:hover{filter:brightness(1.08);}
.sc-arrow:active{transform:scale(.94);}

@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important;}}
`;

const LANGS = [
  { code: 'en', label: 'English',  flag: '🇬🇧' },
  { code: 'ur', label: 'اردو',     flag: '🇵🇰' },
  { code: 'ar', label: 'العربية',  flag: '🇸🇦' },
  { code: 'tr', label: 'Türkçe',   flag: '🇹🇷' },
  { code: 'zh', label: '中文',      flag: '🇨🇳' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch',  flag: '🇩🇪' },
  { code: 'es', label: 'Español',  flag: '🇪🇸' },
];
const RTL = ['ur', 'ar'];

const T = {
  en: {
    'nav.menu':'Menu','nav.deals':'Deals','nav.reserve':'Reserve','nav.reviews':'Reviews','nav.contact':'Contact',
    'hero.badge':'North Nazimabad, Karachi','hero.title1':'Where Karachi comes','hero.title2':'to sizzle',
    'hero.sub':'500+ dishes across 21 cuisines — fried chicken, flame BBQ, wood-fired pizza, biryani and more. Delivered hot, or dine in with us.',
    'hero.order':'Order now','hero.reserve':'Reserve a table',
    'stat.dishes':'Dishes','stat.cuisines':'Cuisines','stat.delivery':'Avg. delivery','stat.deliveryVal':'35 min',
    'day.breakfast':'Breakfast','day.lunch':'Lunch','day.dinner':'Dinner','day.snacks':'Snacks',
    'menu.title':'The menu','menu.sub':'Every craving, one kitchen.','menu.search':'Search dishes…','menu.all':'All','menu.veg':'Veg','menu.spicy':'Spicy','menu.add':'Add','menu.none':'No dishes match your filters yet.',
    'deals.title':'Deals & family meals','deals.sub':'Built to share.','deals.add':'Add deal',
    'cats.sub':'Start here','cats.title':'Browse by category','cats.hint':'Tap a category to jump straight into the menu.',
    'res.title':'Reserve your table','res.sub':'Dine in at North Nazimabad. We’ll call to confirm within minutes.','res.name':'Full name','res.phone':'Phone number','res.date':'Date','res.time':'Time','res.guests':'Guests','res.book':'Request table','res.done':'Table requested — we’ll call you to confirm shortly.',
    'rev.title':'What Karachi says','rev.sub':'4.8 average from 3,200+ orders.',
    'cart.title':'Your order','cart.empty':'Nothing here yet','cart.emptySub':'Add something delicious from the menu.','cart.delivery':'Delivery','cart.takeaway':'Takeaway','cart.subtotal':'Subtotal','cart.fee':'Delivery fee','cart.free':'Free','cart.total':'Total','cart.checkout':'Checkout','cart.done':'Order placed!','cart.doneSub':'Track it live — we’ll text you updates.','cart.startOrder':'Browse the menu',
    'foot.tag':'Flame-grilled, freshly made, delivered hot across Karachi.','foot.hours':'Open daily · 11am – 2am','foot.quick':'Explore','foot.contact':'Reach us','foot.rights':'Sizzling Bites. All rights reserved.','foot.address':'Block H, North Nazimabad, Karachi, Pakistan','cur':'Rs.',
  },
  ur: {
    'nav.menu':'مینیو','nav.deals':'ڈیلز','nav.reserve':'بکنگ','nav.reviews':'ریویوز','nav.contact':'رابطہ',
    'hero.badge':'نارتھ ناظم آباد، کراچی','hero.title1':'جہاں کراچی آتا ہے','hero.title2':'سِزل کرنے',
    'hero.sub':'500 سے زائد پکوان، 21 کھانوں کی اقسام — فرائیڈ چکن، بی بی کیو، پیزا، بریانی اور بہت کچھ۔ گرم گرم ڈیلیوری یا ہمارے ساتھ ڈائن اِن۔',
    'hero.order':'ابھی آرڈر کریں','hero.reserve':'ٹیبل بک کریں',
    'stat.dishes':'پکوان','stat.cuisines':'کھانے','stat.delivery':'اوسط ڈیلیوری','stat.deliveryVal':'35 منٹ',
    'day.breakfast':'ناشتہ','day.lunch':'دوپہر کا کھانا','day.dinner':'رات کا کھانا','day.snacks':'سنیکس',
    'menu.title':'ہمارا مینیو','menu.sub':'ہر خواہش، ایک کچن۔','menu.search':'پکوان تلاش کریں…','menu.all':'تمام','menu.veg':'ویج','menu.spicy':'مصالحہ دار','menu.add':'شامل کریں','menu.none':'آپ کے فلٹرز سے کوئی پکوان میل نہیں کھاتا۔',
    'deals.title':'ڈیلز اور فیملی میل','deals.sub':'مل بانٹ کر کھانے کے لیے۔','deals.add':'ڈیل شامل کریں',
    'cats.sub':'یہیں سے شروع کریں','cats.title':'زمرہ منتخب کریں','cats.hint':'مینیو میں جانے کے لیے کسی زمرے پر ٹیپ کریں۔',
    'res.title':'اپنا ٹیبل بک کریں','res.sub':'نارتھ ناظم آباد میں ڈائن اِن کریں۔ ہم چند منٹ میں کال کر کے تصدیق کریں گے۔','res.name':'پورا نام','res.phone':'فون نمبر','res.date':'تاریخ','res.time':'وقت','res.guests':'مہمان','res.book':'ٹیبل بک کریں','res.done':'ٹیبل کی درخواست موصول ہوئی — ہم جلد کال کریں گے۔',
    'rev.title':'کراچی کیا کہتا ہے','rev.sub':'3,200+ آرڈرز سے 4.8 اوسط۔',
    'cart.title':'آپ کا آرڈر','cart.empty':'ابھی کچھ نہیں','cart.emptySub':'مینیو سے کچھ مزیدار شامل کریں۔','cart.delivery':'ڈیلیوری','cart.takeaway':'ٹیک اوے','cart.subtotal':'ذیلی رقم','cart.fee':'ڈیلیوری فیس','cart.free':'مفت','cart.total':'کل','cart.checkout':'چیک آؤٹ','cart.done':'آرڈر ہو گیا!','cart.doneSub':'لائیو ٹریک کریں — ہم اپڈیٹ بھیجیں گے۔','cart.startOrder':'مینیو دیکھیں',
    'foot.tag':'شعلوں پر پکا، تازہ بنایا، کراچی بھر میں گرم پہنچایا۔','foot.hours':'روزانہ کھلا · 11am – 2am','foot.quick':'دریافت کریں','foot.contact':'ہم سے رابطہ','foot.rights':'سِزلنگ بائٹس۔ جملہ حقوق محفوظ ہیں۔','foot.address':'بلاک H، نارتھ ناظم آباد، کراچی، پاکستان','cur':'روپے',
  },
  ar: {
    'nav.menu':'القائمة','nav.deals':'العروض','nav.reserve':'الحجز','nav.reviews':'التقييمات','nav.contact':'تواصل',
    'hero.badge':'نورث ناظم آباد، كراتشي','hero.title1':'حيث تأتي كراتشي','hero.title2':'لتتلذّذ',
    'hero.sub':'أكثر من 500 طبق عبر 21 مطبخًا — دجاج مقلي، شواء، بيتزا، برياني والمزيد. توصيل ساخن أو تناول لدينا.',
    'hero.order':'اطلب الآن','hero.reserve':'احجز طاولة',
    'stat.dishes':'أطباق','stat.cuisines':'مطابخ','stat.delivery':'متوسط التوصيل','stat.deliveryVal':'35 دقيقة',
    'day.breakfast':'فطور','day.lunch':'غداء','day.dinner':'عشاء','day.snacks':'وجبات خفيفة',
    'menu.title':'قائمتنا','menu.sub':'كل رغبة، مطبخ واحد.','menu.search':'ابحث عن الأطباق…','menu.all':'الكل','menu.veg':'نباتي','menu.spicy':'حار','menu.add':'أضف','menu.none':'لا توجد أطباق تطابق عوامل التصفية.',
    'deals.title':'العروض ووجبات العائلة','deals.sub':'لِتشاركوها.','deals.add':'أضف العرض',
    'cats.sub':'ابدأ من هنا','cats.title':'تصفّح حسب الفئة','cats.hint':'اضغط على فئة للانتقال مباشرة إلى القائمة.',
    'res.title':'احجز طاولتك','res.sub':'تناول الطعام في نورث ناظم آباد. سنتصل للتأكيد خلال دقائق.','res.name':'الاسم الكامل','res.phone':'رقم الهاتف','res.date':'التاريخ','res.time':'الوقت','res.guests':'الضيوف','res.book':'اطلب طاولة','res.done':'تم استلام الطلب — سنتصل بك للتأكيد قريبًا.',
    'rev.title':'ماذا تقول كراتشي','rev.sub':'متوسط 4.8 من أكثر من 3200 طلب.',
    'cart.title':'طلبك','cart.empty':'لا شيء بعد','cart.emptySub':'أضف شيئًا لذيذًا من القائمة.','cart.delivery':'توصيل','cart.takeaway':'استلام','cart.subtotal':'المجموع الفرعي','cart.fee':'رسوم التوصيل','cart.free':'مجاني','cart.total':'الإجمالي','cart.checkout':'الدفع','cart.done':'تم الطلب!','cart.doneSub':'تتبعه مباشرة — سنرسل التحديثات.','cart.startOrder':'تصفح القائمة',
    'foot.tag':'مشوي على اللهب، طازج، ويصل ساخنًا في كل كراتشي.','foot.hours':'مفتوح يوميًا · 11ص – 2ص','foot.quick':'استكشف','foot.contact':'تواصل معنا','foot.rights':'سيزلنغ بايتس. جميع الحقوق محفوظة.','foot.address':'بلوك H، نورث ناظم آباد، كراتشي، باكستان','cur':'روبية',
  },
  tr: {
    'nav.menu':'Menü','nav.deals':'Fırsatlar','nav.reserve':'Rezervasyon','nav.reviews':'Yorumlar','nav.contact':'İletişim',
    'hero.badge':'North Nazimabad, Karaçi','hero.title1':'Karaçi’nin','hero.title2':'cızırtısı',
    'hero.sub':'21 mutfaktan 500+ yemek — kızarmış tavuk, mangal, pizza, biryani ve dahası. Sıcak teslimat ya da mekânımızda.',
    'hero.order':'Hemen sipariş ver','hero.reserve':'Masa ayır',
    'stat.dishes':'Yemek','stat.cuisines':'Mutfak','stat.delivery':'Ort. teslimat','stat.deliveryVal':'35 dk',
    'day.breakfast':'Kahvaltı','day.lunch':'Öğle','day.dinner':'Akşam','day.snacks':'Atıştırmalık',
    'menu.title':'Menümüz','menu.sub':'Her istek, tek mutfak.','menu.search':'Yemek ara…','menu.all':'Tümü','menu.veg':'Vejetaryen','menu.spicy':'Acılı','menu.add':'Ekle','menu.none':'Filtrenize uyan yemek yok.',
    'deals.title':'Fırsatlar ve aile menüleri','deals.sub':'Paylaşmak için.','deals.add':'Fırsatı ekle',
    'cats.sub':'Buradan başla','cats.title':'Kategoriye göz at','cats.hint':'Menüye geçmek için bir kategoriye dokun.',
    'res.title':'Masanı ayır','res.sub':'North Nazimabad’de yerinde ye. Birkaç dakika içinde arayıp onaylarız.','res.name':'Ad soyad','res.phone':'Telefon','res.date':'Tarih','res.time':'Saat','res.guests':'Kişi','res.book':'Masa iste','res.done':'Talep alındı — kısa süre içinde arayacağız.',
    'rev.title':'Karaçi ne diyor','rev.sub':'3.200+ siparişten 4,8 ortalama.',
    'cart.title':'Siparişin','cart.empty':'Henüz boş','cart.emptySub':'Menüden lezzetli bir şey ekle.','cart.delivery':'Teslimat','cart.takeaway':'Gel-al','cart.subtotal':'Ara toplam','cart.fee':'Teslimat ücreti','cart.free':'Ücretsiz','cart.total':'Toplam','cart.checkout':'Öde','cart.done':'Sipariş verildi!','cart.doneSub':'Canlı takip et — güncelleme göndeririz.','cart.startOrder':'Menüye göz at',
    'foot.tag':'Mangalda, taze, Karaçi’ye sıcak teslim.','foot.hours':'Her gün açık · 11:00 – 02:00','foot.quick':'Keşfet','foot.contact':'Bize ulaşın','foot.rights':'Sizzling Bites. Tüm hakları saklıdır.','foot.address':'Blok H, North Nazimabad, Karaçi, Pakistan','cur':'Rs.',
  },
  zh: {
    'nav.menu':'菜单','nav.deals':'优惠','nav.reserve':'订座','nav.reviews':'评价','nav.contact':'联系',
    'hero.badge':'卡拉奇 North Nazimabad','hero.title1':'卡拉奇在此','hero.title2':'滋滋作响',
    'hero.sub':'21 种菜系、500+ 道菜——炸鸡、烧烤、披萨、比尔亚尼等。热腾腾外送，或到店堂食。',
    'hero.order':'立即点餐','hero.reserve':'预订餐桌',
    'stat.dishes':'道菜','stat.cuisines':'菜系','stat.delivery':'平均送达','stat.deliveryVal':'35 分钟',
    'day.breakfast':'早餐','day.lunch':'午餐','day.dinner':'晚餐','day.snacks':'小吃',
    'menu.title':'我们的菜单','menu.sub':'所有渴望，一间厨房。','menu.search':'搜索菜品…','menu.all':'全部','menu.veg':'素食','menu.spicy':'辣','menu.add':'加入','menu.none':'没有符合筛选的菜品。',
    'deals.title':'优惠与家庭套餐','deals.sub':'适合分享。','deals.add':'加入套餐',
    'cats.sub':'从这里开始','cats.title':'按分类浏览','cats.hint':'点按分类即可直接进入菜单。',
    'res.title':'预订餐桌','res.sub':'到 North Nazimabad 堂食。我们会在几分钟内致电确认。','res.name':'姓名','res.phone':'电话','res.date':'日期','res.time':'时间','res.guests':'人数','res.book':'预订餐桌','res.done':'已收到预订——我们会尽快致电确认。',
    'rev.title':'卡拉奇怎么说','rev.sub':'3,200+ 订单，平均 4.8 分。',
    'cart.title':'你的订单','cart.empty':'还是空的','cart.emptySub':'从菜单里加点美味吧。','cart.delivery':'外送','cart.takeaway':'自取','cart.subtotal':'小计','cart.fee':'配送费','cart.free':'免费','cart.total':'合计','cart.checkout':'结账','cart.done':'下单成功！','cart.doneSub':'实时追踪——我们会发送更新。','cart.startOrder':'浏览菜单',
    'foot.tag':'炭火烤制，新鲜出品，热送全卡拉奇。','foot.hours':'每日营业 · 11:00 – 02:00','foot.quick':'探索','foot.contact':'联系我们','foot.rights':'Sizzling Bites 版权所有。','foot.address':'巴基斯坦卡拉奇 North Nazimabad H 区','cur':'Rs.',
  },
  fr: {
    'nav.menu':'Menu','nav.deals':'Offres','nav.reserve':'Réserver','nav.reviews':'Avis','nav.contact':'Contact',
    'hero.badge':'North Nazimabad, Karachi','hero.title1':'Là où Karachi vient','hero.title2':'grésiller',
    'hero.sub':'Plus de 500 plats, 21 cuisines — poulet frit, grillades, pizza, biryani et plus. Livré chaud ou sur place.',
    'hero.order':'Commander','hero.reserve':'Réserver une table',
    'stat.dishes':'Plats','stat.cuisines':'Cuisines','stat.delivery':'Livraison moy.','stat.deliveryVal':'35 min',
    'day.breakfast':'Petit-déj','day.lunch':'Déjeuner','day.dinner':'Dîner','day.snacks':'En-cas',
    'menu.title':'Le menu','menu.sub':'Chaque envie, une cuisine.','menu.search':'Rechercher des plats…','menu.all':'Tout','menu.veg':'Végé','menu.spicy':'Épicé','menu.add':'Ajouter','menu.none':'Aucun plat ne correspond à vos filtres.',
    'deals.title':'Offres et menus famille','deals.sub':'À partager.','deals.add':'Ajouter l’offre',
    'cats.sub':'Commencez ici','cats.title':'Parcourir par catégorie','cats.hint':'Touchez une catégorie pour accéder au menu.',
    'res.title':'Réservez votre table','res.sub':'Sur place à North Nazimabad. Nous appelons pour confirmer en quelques minutes.','res.name':'Nom complet','res.phone':'Téléphone','res.date':'Date','res.time':'Heure','res.guests':'Convives','res.book':'Demander une table','res.done':'Demande reçue — nous vous appellerons pour confirmer.',
    'rev.title':'Ce que dit Karachi','rev.sub':'4,8 de moyenne sur 3 200+ commandes.',
    'cart.title':'Votre commande','cart.empty':'Rien pour l’instant','cart.emptySub':'Ajoutez un délice du menu.','cart.delivery':'Livraison','cart.takeaway':'À emporter','cart.subtotal':'Sous-total','cart.fee':'Frais de livraison','cart.free':'Gratuit','cart.total':'Total','cart.checkout':'Payer','cart.done':'Commande passée !','cart.doneSub':'Suivez-la en direct — nous vous tiendrons informé.','cart.startOrder':'Voir le menu',
    'foot.tag':'Grillé à la flamme, frais, livré chaud dans tout Karachi.','foot.hours':'Ouvert tous les jours · 11h – 2h','foot.quick':'Explorer','foot.contact':'Nous joindre','foot.rights':'Sizzling Bites. Tous droits réservés.','foot.address':'Bloc H, North Nazimabad, Karachi, Pakistan','cur':'Rs.',
  },
  de: {
    'nav.menu':'Menü','nav.deals':'Angebote','nav.reserve':'Reservieren','nav.reviews':'Bewertungen','nav.contact':'Kontakt',
    'hero.badge':'North Nazimabad, Karatschi','hero.title1':'Wo Karatschi','hero.title2':'brutzelt',
    'hero.sub':'Über 500 Gerichte aus 21 Küchen — Brathähnchen, Grill, Pizza, Biryani und mehr. Heiß geliefert oder vor Ort.',
    'hero.order':'Jetzt bestellen','hero.reserve':'Tisch reservieren',
    'stat.dishes':'Gerichte','stat.cuisines':'Küchen','stat.delivery':'Ø Lieferung','stat.deliveryVal':'35 Min',
    'day.breakfast':'Frühstück','day.lunch':'Mittag','day.dinner':'Abend','day.snacks':'Snacks',
    'menu.title':'Die Karte','menu.sub':'Jeder Gusto, eine Küche.','menu.search':'Gerichte suchen…','menu.all':'Alle','menu.veg':'Veggie','menu.spicy':'Scharf','menu.add':'Hinzufügen','menu.none':'Keine Gerichte passen zu deinen Filtern.',
    'deals.title':'Angebote & Familienmenüs','deals.sub':'Zum Teilen.','deals.add':'Angebot hinzufügen',
    'cats.sub':'Hier starten','cats.title':'Nach Kategorie stöbern','cats.hint':'Tippe auf eine Kategorie, um direkt zur Karte zu springen.',
    'res.title':'Tisch reservieren','res.sub':'Vor Ort in North Nazimabad. Wir rufen in Minuten zur Bestätigung an.','res.name':'Vollständiger Name','res.phone':'Telefon','res.date':'Datum','res.time':'Uhrzeit','res.guests':'Gäste','res.book':'Tisch anfragen','res.done':'Anfrage erhalten — wir rufen zur Bestätigung an.',
    'rev.title':'Was Karatschi sagt','rev.sub':'4,8 Schnitt aus 3.200+ Bestellungen.',
    'cart.title':'Deine Bestellung','cart.empty':'Noch nichts hier','cart.emptySub':'Füge etwas Leckeres aus der Karte hinzu.','cart.delivery':'Lieferung','cart.takeaway':'Abholung','cart.subtotal':'Zwischensumme','cart.fee':'Liefergebühr','cart.free':'Gratis','cart.total':'Gesamt','cart.checkout':'Zur Kasse','cart.done':'Bestellt!','cart.doneSub':'Live verfolgen — wir halten dich auf dem Laufenden.','cart.startOrder':'Karte ansehen',
    'foot.tag':'Flammengegrillt, frisch, heiß geliefert in ganz Karatschi.','foot.hours':'Täglich geöffnet · 11 – 2 Uhr','foot.quick':'Entdecken','foot.contact':'Kontakt','foot.rights':'Sizzling Bites. Alle Rechte vorbehalten.','foot.address':'Block H, North Nazimabad, Karatschi, Pakistan','cur':'Rs.',
  },
  es: {
    'nav.menu':'Menú','nav.deals':'Ofertas','nav.reserve':'Reservar','nav.reviews':'Reseñas','nav.contact':'Contacto',
    'hero.badge':'North Nazimabad, Karachi','hero.title1':'Donde Karachi viene','hero.title2':'a chisporrotear',
    'hero.sub':'Más de 500 platos en 21 cocinas — pollo frito, parrilla, pizza, biryani y más. Entregado caliente o en el local.',
    'hero.order':'Pedir ahora','hero.reserve':'Reservar mesa',
    'stat.dishes':'Platos','stat.cuisines':'Cocinas','stat.delivery':'Entrega media','stat.deliveryVal':'35 min',
    'day.breakfast':'Desayuno','day.lunch':'Almuerzo','day.dinner':'Cena','day.snacks':'Snacks',
    'menu.title':'El menú','menu.sub':'Cada antojo, una cocina.','menu.search':'Buscar platos…','menu.all':'Todo','menu.veg':'Veg','menu.spicy':'Picante','menu.add':'Añadir','menu.none':'Ningún plato coincide con tus filtros.',
    'deals.title':'Ofertas y menús familiares','deals.sub':'Para compartir.','deals.add':'Añadir oferta',
    'cats.sub':'Empieza aquí','cats.title':'Explora por categoría','cats.hint':'Toca una categoría para ir directo al menú.',
    'res.title':'Reserva tu mesa','res.sub':'Come en el local de North Nazimabad. Llamamos para confirmar en minutos.','res.name':'Nombre completo','res.phone':'Teléfono','res.date':'Fecha','res.time':'Hora','res.guests':'Comensales','res.book':'Solicitar mesa','res.done':'Solicitud recibida — te llamaremos para confirmar.',
    'rev.title':'Lo que dice Karachi','rev.sub':'4,8 de media en 3.200+ pedidos.',
    'cart.title':'Tu pedido','cart.empty':'Aún no hay nada','cart.emptySub':'Añade algo delicioso del menú.','cart.delivery':'Entrega','cart.takeaway':'Para llevar','cart.subtotal':'Subtotal','cart.fee':'Costo de envío','cart.free':'Gratis','cart.total':'Total','cart.checkout':'Pagar','cart.done':'¡Pedido realizado!','cart.doneSub':'Síguelo en vivo — te enviaremos novedades.','cart.startOrder':'Ver el menú',
    'foot.tag':'A la parrilla, fresco, entregado caliente por todo Karachi.','foot.hours':'Abierto a diario · 11:00 – 02:00','foot.quick':'Explorar','foot.contact':'Contáctanos','foot.rights':'Sizzling Bites. Todos los derechos reservados.','foot.address':'Bloque H, North Nazimabad, Karachi, Pakistán','cur':'Rs.',
  },
};

/* Menu categories. To show a real photo in the "Browse by category" cards,
   paste an image URL into img (e.g. img:'https://…/fried-chicken.png').
   Leave it '' to fall back to the emoji. Best results: square image, ideally
   a transparent PNG of the dish so it sits cleanly on the dark plate. */
const CATS = [
  { id: 'chicken',   icon: '🍗', label: 'Fried Chicken',  img: '' },
  { id: 'burgers',   icon: '🍔', label: 'Burgers',        img: '' },
  { id: 'pizza',     icon: '🍕', label: 'Pizza',          img: '' },
  { id: 'bbq',       icon: '🍢', label: 'BBQ & Kebabs',   img: '' },
  { id: 'broast',    icon: '🍖', label: 'Broast',         img: '' },
  { id: 'chinese',   icon: '🍜', label: 'Chinese',        img: '' },
  { id: 'biryani',   icon: '🍛', label: 'Biryani & Rice', img: '' },
  { id: 'pasta',     icon: '🍝', label: 'Pasta',          img: '' },
  { id: 'fastfood',  icon: '🌯', label: 'Fast Food',      img: '' },
  { id: 'desserts',  icon: '🍰', label: 'Desserts',       img: '' },
  { id: 'beverages', icon: '🥤', label: 'Beverages',      img: '' },
];

const MENU = [
  { id:'m1',  cat:'chicken', n:'Crispy Fried Chicken', d:'Two juicy pieces, twice-breaded & pressure-fried.', p:520, spicy:true,  icon:'🍗', img:''  },
  { id:'m2',  cat:'chicken', n:'Hot & Crispy Bucket', d:'Six fiery pieces for the whole table.', p:1490, spicy:true, icon:'🍗', img:''  },
  { id:'m3',  cat:'chicken', n:'Popcorn Chicken', d:'Bite-size, extra-crunchy, dangerously moreish.', p:480, spicy:true, icon:'🍿', img:''  },
  { id:'m4',  cat:'chicken', n:'Boneless Fillets', d:'Three crispy fillets, house spice blend.', p:560, icon:'🍗', img:''  },
  { id:'m5',  cat:'chicken', n:'Spicy Wings', d:'Six wings tossed in our chilli rub.', p:590, spicy:true, icon:'🍗', img:''  },
  { id:'m6',  cat:'chicken', n:'Chicken Nuggets', d:'Eight golden nuggets, a kids’ favourite.', p:490, icon:'🍗', img:''  },

  { id:'m7',  cat:'burgers', n:'Zinger Burger', d:'Crispy fillet, jalapeño mayo, fresh bun.', p:650, spicy:true, icon:'🍔', img:''  },
  { id:'m8',  cat:'burgers', n:'Classic Beef Burger', d:'Char-grilled patty, cheese, house sauce.', p:720, icon:'🍔', img:''  },
  { id:'m9',  cat:'burgers', n:'Double Cheese Burger', d:'Two patties, double cheese, all in.', p:990, icon:'🍔', img:''  },
  { id:'m10', cat:'burgers', n:'Crispy Chicken Burger', d:'Golden fillet, lettuce, creamy mayo.', p:640, icon:'🍔', img:''  },
  { id:'m11', cat:'burgers', n:'Grilled Chicken Burger', d:'Flame-grilled breast, smoky & light.', p:690, icon:'🍔', img:''  },
  { id:'m12', cat:'burgers', n:'Veggie Burger', d:'Spiced veg patty, crunchy & fresh.', p:520, veg:true, icon:'🍔', img:''  },

  { id:'m13', cat:'pizza', n:'Chicken Tikka Pizza', d:'Desi tikka, onions, mozzarella. Medium.', p:1290, spicy:true, icon:'🍕', img:''  },
  { id:'m14', cat:'pizza', n:'Fajita Pizza', d:'Peri chicken, peppers, melty cheese. Medium.', p:1350, spicy:true, icon:'🍕', img:''  },
  { id:'m15', cat:'pizza', n:'Beef Pepperoni Pizza', d:'Halal beef pepperoni, rich tomato base. Medium.', p:1450, icon:'🍕', img:''  },
  { id:'m16', cat:'pizza', n:'Margherita Pizza', d:'Tomato, basil, buffalo mozzarella. Medium.', p:1090, veg:true, icon:'🍕', img:''  },
  { id:'m17', cat:'pizza', n:'Cheese Lovers Pizza', d:'Four-cheese blend, thin crust. Medium.', p:1190, veg:true, icon:'🍕', img:''  },
  { id:'m18', cat:'pizza', n:'Malai Boti Pizza', d:'Creamy malai boti, coriander finish. Medium.', p:1390, icon:'🍕', img:''  },

  { id:'m19', cat:'bbq', n:'Chicken Malai Boti', d:'Char-grilled, creamy marinade.', p:850, icon:'🍢', img:''  },
  { id:'m20', cat:'bbq', n:'Beef Seekh Kebab', d:'Four smoky, hand-minced skewers.', p:780, spicy:true, icon:'🍢', img:''  },
  { id:'m21', cat:'bbq', n:'Chicken Tikka', d:'Classic bone-in leg, coal-grilled.', p:420, spicy:true, icon:'🍗', img:''  },
  { id:'m22', cat:'bbq', n:'Mutton Chops', d:'Tender chops, slow-marinated.', p:1650, icon:'🍖', img:''  },
  { id:'m23', cat:'bbq', n:'Reshmi Kebab', d:'Silky chicken kebabs, mild spice.', p:720, icon:'🍢', img:''  },
  { id:'m24', cat:'bbq', n:'Grilled Fish Tikka', d:'Fresh fish, tandoori masala.', p:1250, spicy:true, icon:'🐟', img:''  },

  { id:'m25', cat:'broast', n:'Chicken Broast (Half)', d:'Crisp outside, juicy inside.', p:640, icon:'🍖', img:''  },
  { id:'m26', cat:'broast', n:'Chicken Broast (Full)', d:'A full bird, broasted to order.', p:1180, icon:'🍖', img:''  },
  { id:'m27', cat:'broast', n:'Broast Combo', d:'Broast, fries & a drink.', p:890, icon:'🍟', img:''  },

  { id:'m28', cat:'chinese', n:'Chicken Chowmein', d:'Wok-tossed noodles & veg.', p:620, icon:'🍜', img:''  },
  { id:'m29', cat:'chinese', n:'Chicken Manchurian', d:'Sweet-hot sauce, spring onion.', p:690, spicy:true, icon:'🍜', img:''  },
  { id:'m30', cat:'chinese', n:'Egg Fried Rice', d:'Classic, fluffy, wok-fired.', p:480, icon:'🍚', img:''  },
  { id:'m31', cat:'chinese', n:'Chilli Dry Chicken', d:'Fiery, crispy, sticky.', p:720, spicy:true, icon:'🌶️', img:''  },
  { id:'m32', cat:'chinese', n:'Hot & Sour Soup', d:'Warming, tangy, loaded.', p:380, icon:'🍲', img:''  },

  { id:'m33', cat:'biryani', n:'Chicken Biryani', d:'Aromatic basmati, bone-in chicken.', p:420, spicy:true, icon:'🍛', img:''  },
  { id:'m34', cat:'biryani', n:'Mutton Biryani', d:'Slow-cooked mutton, rich masala.', p:690, spicy:true, icon:'🍛', img:''  },
  { id:'m35', cat:'biryani', n:'Beef Pulao', d:'Fragrant one-pot rice.', p:480, icon:'🍚', img:''  },
  { id:'m36', cat:'biryani', n:'Chicken Tikka Biryani', d:'Grilled tikka over biryani rice.', p:520, spicy:true, icon:'🍛', img:''  },

  { id:'m37', cat:'pasta', n:'Alfredo Chicken Pasta', d:'Creamy white sauce, grilled chicken.', p:790, icon:'🍝', img:''  },
  { id:'m38', cat:'pasta', n:'Creamy Fettuccine', d:'Rich, cheesy, comforting.', p:690, veg:true, icon:'🍝', img:''  },
  { id:'m39', cat:'pasta', n:'Chicken Lasagna', d:'Layered, baked, bubbling.', p:890, icon:'🍝', img:''  },

  { id:'m40', cat:'fastfood', n:'Loaded Fries', d:'Fries, cheese sauce & jalapeños.', p:490, spicy:true, icon:'🍟', img:''  },
  { id:'m41', cat:'fastfood', n:'Chicken Cheese Sandwich', d:'Grilled, gooey, toasted.', p:520, icon:'🥪', img:''  },
  { id:'m42', cat:'fastfood', n:'Zinger Wrap', d:'Crispy fillet rolled with slaw.', p:560, spicy:true, icon:'🌯', img:''  },
  { id:'m43', cat:'fastfood', n:'Chicken Shawarma', d:'Garlic sauce, pickles, warm bread.', p:380, spicy:true, icon:'🌯', img:''  },
  { id:'m44', cat:'fastfood', n:'Club Sandwich', d:'Triple-decker, fries on the side.', p:640, icon:'🥪', img:''  },

  { id:'m45', cat:'desserts', n:'Molten Lava Cake', d:'Warm centre, oozing chocolate.', p:490, veg:true, icon:'🍫', img:''  },
  { id:'m46', cat:'desserts', n:'Chocolate Brownie', d:'Fudgy, dense, dark.', p:420, veg:true, icon:'🍫', img:''  },
  { id:'m47', cat:'desserts', n:'Kulfi Falooda', d:'Rose, vermicelli, kulfi.', p:380, veg:true, icon:'🍨', img:''  },
  { id:'m48', cat:'desserts', n:'Gulab Jamun', d:'Two, warm, syrup-soaked.', p:260, veg:true, icon:'🍮', img:''  },
  { id:'m49', cat:'desserts', n:'Vanilla Ice Cream', d:'One cool, classic scoop.', p:220, veg:true, icon:'🍦', img:''  },

  { id:'m50', cat:'beverages', n:'Fresh Lime Soda', d:'Sweet, salty or plain.', p:250, veg:true, icon:'🥤', img:''  },
  { id:'m51', cat:'beverages', n:'Mango Shake', d:'Thick, seasonal, chilled.', p:320, veg:true, icon:'🥭', img:''  },
  { id:'m52', cat:'beverages', n:'Soft Drink', d:'Ice-cold, your choice.', p:150, veg:true, icon:'🥤', img:''  },
  { id:'m53', cat:'beverages', n:'Mint Margarita', d:'Zesty lime & mint cooler.', p:340, veg:true, icon:'🍹', img:''  },
  { id:'m54', cat:'beverages', n:'Doodh Patti Chai', d:'Strong milk tea, desi style.', p:180, veg:true, icon:'☕', img:''  },
  { id:'m55', cat:'beverages', n:'Cold Coffee', d:'Blended, creamy, iced.', p:380, veg:true, icon:'☕', img:''  },
];

const DEALS = [
  { id:'d-fam',   n:'Family Feast',        d:'8 pcs chicken, large fries, 4 buns & 1.5L drink.', p:2990, icon:'👨‍👩‍👧‍👦', tag:'Serves 4–5' },
  { id:'d-duo',   n:'Duo Deal',            d:'2 Zinger burgers, 2 fries & 2 drinks.',            p:1290, icon:'👥', tag:'For 2' },
  { id:'d-kids',  n:'Kids Meal',           d:'Nuggets, fries, juice + a toy.',                   p:590,  icon:'🧒', tag:'Kids' },
  { id:'d-bbq',   n:'Weekend BBQ Platter', d:'Mixed grill for four with naan & chutney.',        p:2490, icon:'🔥', tag:'Weekend' },
];

const REVIEWS = [
  { n:'Ayesha K.', r:5, t:'The Malai Boti Pizza is unreal. Delivery was hot and on time.' },
  { n:'Bilal R.',  r:5, t:'Best broast in North Nazimabad, hands down.' },
  { n:'Sana M.',   r:4, t:'Loved the Family Feast — great value for a weekend dinner.' },
  { n:'Usman T.',  r:5, t:'Zinger wrap + cold coffee = my daily order now.' },
];

const ITEMS = {};
[...MENU, ...DEALS].forEach((x) => { ITEMS[x.id] = x; });

const TIMES = ['12:00','13:00','14:00','19:00','20:00','21:00','22:00','23:00'];

// Shows a dish photo when `img` is set; if the image is missing or fails to
// load, it falls back to the emoji on the ember plate — so the menu never breaks
// while you fill in real photos.
function DishThumb({ img, icon, name }) {
  const [err, setErr] = useState(false);
  return (
    <div className="dish-thumb chip-ember mb-3 flex items-center justify-center overflow-hidden rounded-xl border brd">
      {img && !err
        ? <img src={img} alt={name} loading="lazy" onError={() => setErr(true)} />
        : <span aria-hidden="true" style={{ fontSize: 44 }}>{icon}</span>}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [mode, setMode] = useState('delivery');
  const [checkedOut, setCheckedOut] = useState(false);
  const [favs, setFavs] = useState({});
  const [toast, setToast] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [res, setRes] = useState({ name:'', phone:'', date:'', time:'', guests:'2' });
  const [reserved, setReserved] = useState(false);
  const toastTimer = useRef(null);
  const catScroll = useRef(null);

  const isRTL = RTL.includes(lang);
  const dict = T[lang] || T.en;
  const t = (k) => dict[k] ?? T.en[k] ?? k;
  const fmt = (n) => `${t('cur')} ${n.toLocaleString('en-US')}`;

  const embers = useMemo(
    () => Array.from({ length: 16 }, (_, i) => ({
      left: 4 + (i * 6.1) % 92,
      delay: (i * 0.53) % 6,
      dur: 4 + (i % 5),
      size: 4 + (i % 4) * 1.4,
    })),
    []
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setCartOpen(false); setLangOpen(false); setNavOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const flash = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1700);
  };

  const add = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setCheckedOut(false);
    flash(`${ITEMS[id].n} · ${t('menu.add')} ✓`);
  };
  const dec = (id) =>
    setCart((c) => {
      const q = (c[id] || 0) - 1;
      const next = { ...c };
      if (q <= 0) delete next[id]; else next[id] = q;
      return next;
    });
  const remove = (id) => setCart((c) => { const n = { ...c }; delete n[id]; return n; });
  const toggleFav = (id) => setFavs((f) => ({ ...f, [id]: !f[id] }));

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = Object.entries(cart).reduce((sum, [id, q]) => sum + (ITEMS[id]?.p || 0) * q, 0);
  const fee = mode === 'delivery' && subtotal > 0 && subtotal < 1500 ? 99 : 0;
  const total = subtotal + fee;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU.filter((m) => {
      const matchQ = !q || m.n.toLowerCase().includes(q) || m.d.toLowerCase().includes(q);
      const matchCat = q ? true : activeCat === 'all' || m.cat === activeCat;
      const matchVeg = !vegOnly || m.veg;
      const matchSpicy = !spicyOnly || m.spicy;
      return matchQ && matchCat && matchVeg && matchSpicy;
    });
  }, [query, activeCat, vegOnly, spicyOnly]);

  const go = (id) => {
    setNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // horizontal scroll for the category showcase (physical px — correct in LTR & RTL)
  const scrollCats = (px) => catScroll.current?.scrollBy({ left: px, behavior: 'smooth' });

  // pick a category card: filter the menu to it, clear search, jump to the grid
  const pickCat = (id) => { setActiveCat(id); setQuery(''); go('menu'); };

  const navLinks = [
    ['menu', t('nav.menu')], ['deals', t('nav.deals')], ['reserve', t('nav.reserve')],
    ['reviews', t('nav.reviews')], ['contact', t('nav.contact')],
  ];

  const submitReservation = () => {
    if (!res.name || !res.phone || !res.date || !res.time) { flash('Please fill name, phone, date & time'); return; }
    setReserved(true);
  };

  const Logo = ({ small }) => (
    <div className="flex items-center gap-2">
      <div className="flame-grad rounded-xl flex items-center justify-center" style={{ width: small ? 34 : 40, height: small ? 34 : 40 }}>
        <Flame size={small ? 18 : 22} color="#fff" fill="#fff" />
      </div>
      <div className="leading-none">
        <div className="dp font-extrabold" style={{ fontSize: small ? 18 : 20 }}>
          Sizzling<span className="txt-ember">Bites</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`sb ${lang === 'ar' ? 'ar' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* utility bar */}
      <div className="bg-char2 border-b brd text-xs">
        <div className="mx-auto flex items-center justify-between gap-4 px-4 py-2" style={{ maxWidth: 1200 }}>
          <div className="flex items-center gap-2 txt-ash">
            <Clock size={13} className="txt-gold" /> <span>{t('foot.hours')}</span>
          </div>
          <a href="tel:+923178939754" className="flex items-center gap-2 txt-ash hover:text-cream" style={{ textDecoration: 'none' }}>
            <Phone size={13} className="txt-gold" /> <span dir="ltr">+92 317 8939754</span>
          </a>
        </div>
      </div>

      {/* header */}
      <header
        className="sticky top-0 z-30 border-b brd"
        style={{ background: scrolled ? 'rgba(20,16,16,.86)' : 'rgba(20,16,16,.55)', backdropFilter: 'blur(12px)' }}
      >
        <div className="mx-auto flex items-center justify-between gap-4 px-4 py-3" style={{ maxWidth: 1200 }}>
          <button onClick={() => go('top')} className="btn-ghost" style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }} aria-label="Sizzling Bites home">
            <Logo />
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map(([id, label]) => (
              <button key={id} onClick={() => go(id)} className="txt-ash hover:text-cream px-3 py-2 text-sm font-medium rounded-lg" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* language */}
            <div className="relative">
              <button onClick={() => setLangOpen((o) => !o)} className="btn-ghost flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm" aria-haspopup="listbox" aria-expanded={langOpen}>
                <Globe size={16} className="txt-gold" />
                <span className="hidden sm:inline">{LANGS.find((l) => l.code === lang)?.label}</span>
                <ChevronDown size={14} />
              </button>
              {langOpen && (
                <>
                  <button className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} aria-hidden style={{ background: 'transparent', border: 'none' }} />
                  <div className="absolute z-50 mt-2 rounded-xl border brd bg-surf p-1 shadow-2xl" style={{ [isRTL ? 'left' : 'right']: 0, minWidth: 170 }} role="listbox">
                    {LANGS.map((l) => (
                      <button key={l.code} onClick={() => { setLang(l.code); setLangOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-surf2" style={{ background: l.code === lang ? 'var(--surf2)' : 'transparent', border: 'none', color: 'var(--cream)', cursor: 'pointer', textAlign: isRTL ? 'right' : 'left' }} role="option" aria-selected={l.code === lang}>
                        <span>{l.flag}</span><span className="flex-1">{l.label}</span>
                        {l.code === lang && <Check size={14} className="txt-ember" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* cart */}
            <button onClick={() => setCartOpen(true)} className="btn-flame relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold" aria-label={`${t('cart.title')} (${cartCount})`}>
              <ShoppingCart size={17} />
              <span className="hidden sm:inline">{fmt(subtotal)}</span>
              {cartCount > 0 && (
                <span className="absolute flex items-center justify-center rounded-full bg-surf text-cream" style={{ top: -6, [isRTL ? 'left' : 'right']: -6, minWidth: 20, height: 20, fontSize: 11, fontWeight: 700, border: '2px solid var(--char)' }}>{cartCount}</span>
              )}
            </button>

            {/* mobile menu */}
            <button onClick={() => setNavOpen((o) => !o)} className="btn-ghost rounded-lg p-2 lg:hidden" aria-label="Menu">
              {navOpen ? <X size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>

        {navOpen && (
          <div className="border-t brd bg-surf px-4 py-3 lg:hidden">
            {navLinks.map(([id, label]) => (
              <button key={id} onClick={() => go(id)} className="block w-full rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-surf2" style={{ background: 'none', border: 'none', color: 'var(--cream)', cursor: 'pointer', textAlign: isRTL ? 'right' : 'left' }}>
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="heat" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(60% 55% at 50% 92%, rgba(255,91,36,.28), transparent 70%), radial-gradient(40% 40% at 82% 10%, rgba(232,176,75,.14), transparent 70%)' }} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {embers.map((e, i) => (
            <span key={i} className="ember-dot" style={{ left: `${e.left}%`, width: e.size, height: e.size, animationDelay: `${e.delay}s`, animationDuration: `${e.dur}s` }} />
          ))}
        </div>

        <div className="relative mx-auto px-4 py-16 text-center sm:py-24" style={{ maxWidth: 940 }}>
          <div className="reveal inline-flex items-center gap-2 rounded-full border brd bg-surf px-3.5 py-1.5 text-xs font-semibold txt-ash" style={{ animationDelay: '.02s' }}>
            <MapPin size={13} className="txt-ember" /> {t('hero.badge')}
          </div>
          <h1 className="dp reveal mx-auto mt-6 font-extrabold" style={{ fontSize: 'min(13vw, 76px)', animationDelay: '.08s' }}>
            {t('hero.title1')}<br /><span className="flame-text">{t('hero.title2')}</span>
          </h1>
          <p className="reveal mx-auto mt-6 txt-ash" style={{ maxWidth: 620, fontSize: 17, lineHeight: 1.6, animationDelay: '.16s' }}>
            {t('hero.sub')}
          </p>
          <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: '.22s' }}>
            <button onClick={() => go('menu')} className="btn-flame flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold">
              <Utensils size={18} /> {t('hero.order')}
            </button>
            <button onClick={() => go('reserve')} className="btn-ghost flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold">
              <Calendar size={18} className="txt-gold" /> {t('hero.reserve')}
            </button>
          </div>

          <div className="reveal mx-auto mt-12 grid max-w-lg grid-cols-3 gap-3" style={{ animationDelay: '.3s' }}>
            {[['500+', t('stat.dishes')], ['21', t('stat.cuisines')], [t('stat.deliveryVal'), t('stat.delivery')]].map(([v, l]) => (
              <div key={l} className="rounded-2xl border brd bg-surf px-3 py-4">
                <div className="dp font-extrabold txt-gold" style={{ fontSize: 26 }}>{v}</div>
                <div className="mt-1 text-xs txt-ash">{l}</div>
              </div>
            ))}
          </div>

          <div className="reveal mt-6 flex flex-wrap items-center justify-center gap-2" style={{ animationDelay: '.36s' }}>
            {['day.breakfast', 'day.lunch', 'day.dinner', 'day.snacks'].map((k) => (
              <span key={k} className="rounded-full border brd px-3 py-1.5 text-xs txt-ash">{t(k)}</span>
            ))}
          </div>
        </div>
      </section>

      {/* browse by category */}
      <section id="explore" className="mx-auto px-4 pt-14 pb-2" style={{ maxWidth: 1200 }}>
        <div className="reveal">
          <div className="text-xs font-bold uppercase tracking-widest txt-ember">{t('cats.sub')}</div>
          <h2 className="dp mt-1 font-extrabold" style={{ fontSize: 40 }}>{t('cats.title')}</h2>
          <p className="mt-1.5 text-sm txt-ash">{t('cats.hint')}</p>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button className="sc-arrow" aria-label="Scroll categories left" onClick={() => scrollCats(-384)}>
            <ChevronRight size={22} style={{ transform: 'rotate(180deg)' }} />
          </button>

          <div ref={catScroll} className="showcase" style={{ flex: 1 }}>
            {CATS.map((c) => (
              <button
                key={c.id}
                onClick={() => pickCat(c.id)}
                className={`cat-card ${activeCat === c.id ? 'on' : ''}`}
                aria-label={c.label}
              >
                <span className="cat-plate">
                  {c.img
                    ? <img src={c.img} alt={c.label} />
                    : <span aria-hidden="true">{c.icon}</span>}
                </span>
                <span className="cat-name">{c.label}</span>
                <span className="cat-underline" aria-hidden="true" />
                <span className="cat-dot" aria-hidden="true">
                  <ChevronRight size={15} className={isRTL ? 'rotate-180' : ''} />
                </span>
              </button>
            ))}
          </div>

          <button className="sc-arrow" aria-label="Scroll categories right" onClick={() => scrollCats(384)}>
            <ChevronRight size={22} />
          </button>
        </div>
      </section>

      {/* menu */}
      <section id="menu" className="mx-auto px-4 py-14" style={{ maxWidth: 1200 }}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest txt-ember">{t('menu.sub')}</div>
            <h2 className="dp mt-1 font-extrabold" style={{ fontSize: 40 }}>{t('menu.title')}</h2>
          </div>
          <div className="relative w-full sm:w-80">
            <Search size={17} className="txt-ash2" style={{ position: 'absolute', top: 13, [isRTL ? 'right' : 'left']: 12 }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('menu.search')}
              className="field w-full rounded-xl py-3 text-sm"
              style={{ paddingInlineStart: 38, paddingInlineEnd: 14 }}
              aria-label={t('menu.search')}
            />
          </div>
        </div>

        {/* filter tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'thin' }}>
          <button onClick={() => setActiveCat('all')} className={`tab rounded-full px-4 py-2 text-sm font-medium ${activeCat === 'all' ? 'on' : ''}`}>{t('menu.all')}</button>
          {CATS.map((c) => (
            <button key={c.id} onClick={() => setActiveCat(c.id)} className={`tab flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium ${activeCat === c.id ? 'on' : ''}`}>
              <span>{c.icon}</span>{c.label}
            </button>
          ))}
        </div>

        {/* diet toggles */}
        <div className="mt-3 flex items-center gap-2">
          <button onClick={() => setVegOnly((v) => !v)} className={`tab flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${vegOnly ? 'on' : ''}`}>
            <Leaf size={13} /> {t('menu.veg')}
          </button>
          <button onClick={() => setSpicyOnly((v) => !v)} className={`tab flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${spicyOnly ? 'on' : ''}`}>
            <Flame size={13} /> {t('menu.spicy')}
          </button>
        </div>

        {/* grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border brd bg-surf px-6 py-16 text-center txt-ash">{t('menu.none')}</div>
        ) : (
          <div className="mt-6 grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))' }}>
            {filtered.map((m) => {
              const q = cart[m.id] || 0;
              return (
                <div key={m.id} className="card relative flex flex-col rounded-2xl p-4">
                  <button onClick={() => toggleFav(m.id)} aria-label="Save to favourites" className={favs[m.id] ? 'heart-on' : ''} style={{ position: 'absolute', top: 12, [isRTL ? 'left' : 'right']: 12, zIndex: 2, display: 'grid', placeItems: 'center', width: 32, height: 32, borderRadius: 9999, background: 'rgba(20,16,16,.5)', backdropFilter: 'blur(2px)', border: '1px solid var(--line)', cursor: 'pointer' }}>
                    <Heart size={17} className={favs[m.id] ? 'txt-ember' : 'txt-ash2'} fill={favs[m.id] ? 'var(--ember)' : 'none'} />
                  </button>

                  <DishThumb img={m.img} icon={m.icon} name={m.n} />

                  <div className="flex items-start gap-2">
                    <h3 className="font-bold" style={{ fontSize: 15.5, lineHeight: 1.25 }}>{m.n}</h3>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {m.veg && <span className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold" style={{ background: 'rgba(120,180,90,.14)', color: '#8Fca6b' }}><Leaf size={11} /> {t('menu.veg')}</span>}
                    {m.spicy && <span className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold" style={{ background: 'rgba(225,29,42,.14)', color: '#ff7a6b' }}><Flame size={11} /> {t('menu.spicy')}</span>}
                  </div>
                  <p className="mt-2 flex-1 text-xs txt-ash" style={{ lineHeight: 1.5 }}>{m.d}</p>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="dp font-extrabold txt-gold" style={{ fontSize: 17 }}>{fmt(m.p)}</div>
                    {q === 0 ? (
                      <button onClick={() => add(m.id)} className="btn-flame flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold">
                        <Plus size={15} /> {t('menu.add')}
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 rounded-lg border brd bg-char2 px-1.5 py-1">
                        <button onClick={() => dec(m.id)} className="rounded-md p-1 hover:bg-surf2" style={{ background: 'none', border: 'none', color: 'var(--cream)', cursor: 'pointer' }} aria-label="Decrease"><Minus size={15} /></button>
                        <span className="w-5 text-center text-sm font-bold">{q}</span>
                        <button onClick={() => add(m.id)} className="rounded-md p-1 hover:bg-surf2" style={{ background: 'none', border: 'none', color: 'var(--ember)', cursor: 'pointer' }} aria-label="Increase"><Plus size={15} /></button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* deals */}
      <section id="deals" style={{ background: 'linear-gradient(180deg, var(--char), var(--char2))' }}>
        <div className="mx-auto px-4 py-14" style={{ maxWidth: 1200 }}>
          <div className="text-xs font-bold uppercase tracking-widest txt-ember">{t('deals.sub')}</div>
          <h2 className="dp mt-1 font-extrabold" style={{ fontSize: 40 }}>{t('deals.title')}</h2>
          <div className="mt-6 grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
            {DEALS.map((d) => (
              <div key={d.id} className="card relative overflow-hidden rounded-2xl p-5">
                <div className="flame-grad" style={{ position: 'absolute', top: -30, [isRTL ? 'left' : 'right']: -30, width: 100, height: 100, borderRadius: '50%', opacity: 0.16, filter: 'blur(8px)' }} />
                <div className="text-3xl">{d.icon}</div>
                <div className="mt-3 inline-block rounded-full border brd px-2 py-0.5 text-[11px] font-semibold txt-gold">{d.tag}</div>
                <h3 className="dp mt-2 font-extrabold" style={{ fontSize: 20 }}>{d.n}</h3>
                <p className="mt-1.5 text-xs txt-ash" style={{ lineHeight: 1.5 }}>{d.d}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="dp font-extrabold txt-gold" style={{ fontSize: 19 }}>{fmt(d.p)}</div>
                  <button onClick={() => add(d.id)} className="btn-flame flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold">
                    <Plus size={15} /> {t('deals.add')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* reservation */}
      <section id="reserve" className="mx-auto px-4 py-14" style={{ maxWidth: 1200 }}>
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-center rounded-3xl border brd p-8" style={{ background: 'radial-gradient(120% 120% at 0% 0%, rgba(255,91,36,.12), var(--surf))' }}>
            <div className="text-xs font-bold uppercase tracking-widest txt-ember">{t('nav.reserve')}</div>
            <h2 className="dp mt-2 font-extrabold" style={{ fontSize: 34 }}>{t('res.title')}</h2>
            <p className="mt-3 txt-ash" style={{ lineHeight: 1.6 }}>{t('res.sub')}</p>
            <div className="mt-6 flex items-center gap-4 txt-ash text-sm">
              <span className="flex items-center gap-2"><MapPin size={16} className="txt-gold" /> {t('hero.badge')}</span>
            </div>
            <div className="mt-2 flex items-center gap-2 txt-ash text-sm">
              <Clock size={16} className="txt-gold" /> {t('foot.hours')}
            </div>
          </div>

          <div className="rounded-3xl border brd bg-surf p-6 sm:p-8">
            {reserved ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <div className="flame-grad flex items-center justify-center rounded-full" style={{ width: 64, height: 64 }}><Check size={32} color="#fff" /></div>
                <p className="mt-5 font-semibold" style={{ fontSize: 17 }}>{t('res.done')}</p>
                <button onClick={() => { setReserved(false); setRes({ name:'', phone:'', date:'', time:'', guests:'2' }); }} className="btn-ghost mt-5 rounded-xl px-5 py-2.5 text-sm font-semibold">{t('res.book')}</button>
              </div>
            ) : (
              <div className="grid gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold txt-ash">{t('res.name')}</label>
                  <input value={res.name} onChange={(e) => setRes({ ...res, name: e.target.value })} className="field w-full rounded-xl px-3.5 py-3 text-sm" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold txt-ash">{t('res.phone')}</label>
                  <input value={res.phone} onChange={(e) => setRes({ ...res, phone: e.target.value })} inputMode="tel" dir="ltr" className="field w-full rounded-xl px-3.5 py-3 text-sm" placeholder="+92 3xx xxxxxxx" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold txt-ash">{t('res.date')}</label>
                    <input type="date" value={res.date} onChange={(e) => setRes({ ...res, date: e.target.value })} className="field w-full rounded-xl px-3.5 py-3 text-sm" style={{ colorScheme: 'dark' }} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold txt-ash">{t('res.time')}</label>
                    <select value={res.time} onChange={(e) => setRes({ ...res, time: e.target.value })} className="field w-full rounded-xl px-3.5 py-3 text-sm" style={{ colorScheme: 'dark' }}>
                      <option value="">—</option>
                      {TIMES.map((tm) => <option key={tm} value={tm}>{tm}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold txt-ash">{t('res.guests')}</label>
                  <select value={res.guests} onChange={(e) => setRes({ ...res, guests: e.target.value })} className="field w-full rounded-xl px-3.5 py-3 text-sm" style={{ colorScheme: 'dark' }}>
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={String(n)}>{n}</option>)}
                  </select>
                </div>
                <button onClick={submitReservation} className="btn-flame mt-1 flex items-center justify-center gap-2 rounded-xl py-3.5 font-semibold">
                  <Calendar size={18} /> {t('res.book')}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* reviews */}
      <section id="reviews" style={{ background: 'var(--char2)' }}>
        <div className="mx-auto px-4 py-14" style={{ maxWidth: 1200 }}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest txt-ember">
            <Star size={13} fill="currentColor" /> {t('rev.sub')}
          </div>
          <h2 className="dp mt-1 font-extrabold" style={{ fontSize: 40 }}>{t('rev.title')}</h2>
          <div className="mt-6 grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
            {REVIEWS.map((rv, i) => (
              <div key={i} className="card rounded-2xl p-5">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={15} className={s < rv.r ? 'txt-gold' : 'txt-ash2'} fill={s < rv.r ? 'var(--gold)' : 'none'} />
                  ))}
                </div>
                <p className="mt-3 txt-cream" style={{ fontSize: 14, lineHeight: 1.55 }}>“{rv.t}”</p>
                <div className="mt-4 flex items-center gap-2.5">
                  <div className="chip-ember flex items-center justify-center rounded-full border brd font-bold txt-gold" style={{ width: 34, height: 34, fontSize: 13 }}>{rv.n[0]}</div>
                  <span className="text-sm font-semibold">{rv.n}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* footer / contact */}
      <footer id="contact" className="border-t brd">
        <div className="mx-auto grid gap-10 px-4 py-14 md:grid-cols-4" style={{ maxWidth: 1200 }}>
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 txt-ash" style={{ fontSize: 13.5, lineHeight: 1.6 }}>{t('foot.tag')}</p>
            <div className="mt-4 flex gap-2">
              <a href="#" aria-label="Instagram" className="btn-ghost flex items-center justify-center rounded-lg" style={{ width: 38, height: 38 }}><Instagram size={17} /></a>
              <a href="#" aria-label="Facebook" className="btn-ghost flex items-center justify-center rounded-lg" style={{ width: 38, height: 38 }}><Facebook size={17} /></a>
            </div>
          </div>

          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-widest txt-gold">{t('foot.quick')}</div>
            <div className="grid gap-2">
              {navLinks.map(([id, label]) => (
                <button key={id} onClick={() => go(id)} className="txt-ash hover:text-cream text-sm" style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: isRTL ? 'right' : 'left', padding: 0 }}>{label}</button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="mb-3 text-xs font-bold uppercase tracking-widest txt-gold">{t('foot.contact')}</div>
            <div className="grid gap-3 text-sm txt-ash">
              <a href="tel:+923178939754" className="flex items-center gap-2.5 hover:text-cream" style={{ textDecoration: 'none' }}>
                <Phone size={16} className="txt-ember" /> <span dir="ltr">+92 317 8939754</span>
              </a>
              <a href="mailto:info@sizzlingbites.pk" className="flex items-center gap-2.5 hover:text-cream" style={{ textDecoration: 'none' }}>
                <Mail size={16} className="txt-ember" /> info@sizzlingbites.pk
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="txt-ember" style={{ marginTop: 2 }} /> <span>{t('foot.address')}</span>
              </div>
              <div className="mt-1 flex flex-wrap gap-2">
                <span className="flex items-center gap-1.5 rounded-full border brd px-3 py-1.5 text-xs"><Truck size={13} className="txt-gold" /> {t('cart.delivery')}</span>
                <span className="flex items-center gap-1.5 rounded-full border brd px-3 py-1.5 text-xs"><ShoppingBag size={13} className="txt-gold" /> {t('cart.takeaway')}</span>
                <span className="flex items-center gap-1.5 rounded-full border brd px-3 py-1.5 text-xs"><Users size={13} className="txt-gold" /> {t('deals.title')}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hairline" />
        <div className="mx-auto px-4 py-5 text-center text-xs txt-ash2" style={{ maxWidth: 1200 }}>© {new Date().getFullYear()} {t('foot.rights')}</div>
      </footer>

      {/* cart drawer */}
      {cartOpen && <button className="fixed inset-0 z-40" onClick={() => setCartOpen(false)} aria-hidden style={{ background: 'rgba(0,0,0,.55)', border: 'none' }} />}
      <aside
        className="drawer fixed top-0 z-50 flex h-full flex-col border-l brd bg-char2"
        style={{
          width: 'min(400px, 92vw)',
          [isRTL ? 'left' : 'right']: 0,
          transform: cartOpen ? 'translateX(0)' : `translateX(${isRTL ? '-' : ''}110%)`,
          boxShadow: cartOpen ? '0 0 60px rgba(0,0,0,.6)' : 'none',
        }}
        aria-hidden={!cartOpen}
      >
        <div className="flex items-center justify-between border-b brd px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="txt-ember" />
            <span className="dp font-extrabold" style={{ fontSize: 18 }}>{t('cart.title')}</span>
          </div>
          <button onClick={() => setCartOpen(false)} className="btn-ghost rounded-lg p-1.5" aria-label="Close"><X size={18} /></button>
        </div>

        {/* mode toggle */}
        <div className="flex gap-2 px-5 pt-4">
          {[['delivery', t('cart.delivery'), Truck], ['takeaway', t('cart.takeaway'), ShoppingBag]].map(([m, label, Icon]) => (
            <button key={m} onClick={() => setMode(m)} className={`tab flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold ${mode === m ? 'on' : ''}`}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flame-grad flex items-center justify-center rounded-full" style={{ width: 64, height: 64 }}><Check size={32} color="#fff" /></div>
              <p className="mt-5 dp font-extrabold" style={{ fontSize: 20 }}>{t('cart.done')}</p>
              <p className="mt-2 text-sm txt-ash">{t('cart.doneSub')}</p>
            </div>
          ) : cartCount === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="chip-ember flex items-center justify-center rounded-full border brd" style={{ width: 60, height: 60, fontSize: 26 }}>🍽️</div>
              <p className="mt-4 font-semibold">{t('cart.empty')}</p>
              <p className="mt-1 text-sm txt-ash">{t('cart.emptySub')}</p>
              <button onClick={() => { setCartOpen(false); go('menu'); }} className="btn-ghost mt-5 rounded-xl px-5 py-2.5 text-sm font-semibold">{t('cart.startOrder')}</button>
            </div>
          ) : (
            <div className="grid gap-3">
              {Object.entries(cart).map(([id, q]) => {
                const it = ITEMS[id];
                return (
                  <div key={id} className="flex items-center gap-3 rounded-xl border brd bg-surf p-3">
                    <div className="chip-ember flex items-center justify-center rounded-lg border brd" style={{ width: 42, height: 42, fontSize: 20 }}>{it.icon}</div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">{it.n}</div>
                      <div className="text-xs txt-gold">{fmt(it.p)}</div>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-lg border brd bg-char2 px-1.5 py-1">
                      <button onClick={() => dec(id)} className="rounded p-1 hover:bg-surf2" style={{ background: 'none', border: 'none', color: 'var(--cream)', cursor: 'pointer' }} aria-label="Decrease"><Minus size={14} /></button>
                      <span className="w-5 text-center text-sm font-bold">{q}</span>
                      <button onClick={() => add(id)} className="rounded p-1 hover:bg-surf2" style={{ background: 'none', border: 'none', color: 'var(--ember)', cursor: 'pointer' }} aria-label="Increase"><Plus size={14} /></button>
                    </div>
                    <button onClick={() => remove(id)} className="rounded-lg p-1.5 hover:bg-surf2" style={{ background: 'none', border: 'none', color: 'var(--ash2)', cursor: 'pointer' }} aria-label="Remove"><Trash2 size={16} /></button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cartCount > 0 && !checkedOut && (
          <div className="border-t brd px-5 py-4">
            <div className="flex items-center justify-between py-1 text-sm txt-ash">
              <span>{t('cart.subtotal')}</span><span className="txt-cream">{fmt(subtotal)}</span>
            </div>
            {mode === 'delivery' && (
              <div className="flex items-center justify-between py-1 text-sm txt-ash">
                <span>{t('cart.fee')}</span><span className={fee === 0 ? 'txt-gold' : 'txt-cream'}>{fee === 0 ? t('cart.free') : fmt(fee)}</span>
              </div>
            )}
            <div className="mt-2 flex items-center justify-between border-t brd pt-3">
              <span className="dp font-extrabold">{t('cart.total')}</span>
              <span className="dp font-extrabold txt-gold" style={{ fontSize: 20 }}>{fmt(total)}</span>
            </div>
            <button onClick={() => setCheckedOut(true)} className="btn-flame mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-semibold">
              {t('cart.checkout')} <ChevronRight size={18} className={isRTL ? 'rotate-180' : ''} />
            </button>
          </div>
        )}
      </aside>

      {/* toast */}
      {toast && (
        <div className="toast fixed z-50 flex items-center gap-2 rounded-xl border brd bg-surf px-4 py-3 text-sm font-semibold shadow-2xl" style={{ bottom: 22, left: '50%', transform: 'translateX(-50%)' }}>
          <span className="flame-grad flex items-center justify-center rounded-full" style={{ width: 22, height: 22 }}><Check size={13} color="#fff" /></span>
          {toast}
        </div>
      )}
    </div>
  );
}
