"use client";
import { useEffect, useMemo, useState } from "react";

const PHONE = "+201281998104";
const ROOMS = [
  { id: "stardust", num: "I", ar: "غرفة ستاردست", en: "The Stardust Room", hue: "#0d2b4c",
    arD: "نجمة الشمال والنجوم الذهبية — المجموعة التي غيّرت مسار الدار.", enD: "The North Star and gold starbursts — the collection that changed the house." },
  { id: "enamel", num: "II", ar: "حديقة الإيناميل", en: "The Enamel Garden", hue: "#07332f",
    arD: "توقيع دينا مغاوري: إيناميل ملوّن وأحجار كريمة على ذهب ١٨ قيراط.", enD: "Dina Maghawry's signature: coloured enamel and gemstones on 18K gold." },
  { id: "piercing", num: "III", ar: "أتيليه البيرسينج", en: "The Piercing Atelier", hue: "#2a1245",
    arD: "بيرسينج فاخر وتنسيق أذن كامل، بحجز خاص داخل الفرع.", enD: "Luxury piercing and full ear styling, by private appointment in-store." },
  { id: "tattoo", num: "IV", ar: "التاتو وجواهر الأسنان", en: "Tattoo & Tooth Gems", hue: "#3d0f2e",
    arD: "تعبير عن الذات تحت سقف واحد — تاتو وتوث جيمز بموعد مسبق.", enD: "Self-expression under one roof — tattoo and tooth gems by appointment." },
];
const PRODUCTS = [
  { id: 1, room: "stardust", motif: "star", ar: "قلادة نجمة الشمال", en: "North Star Pendant", g: 4.2, price: 38900 },
  { id: 2, room: "stardust", motif: "star", ar: "أقراط ستاردست", en: "Stardust Earrings", g: 3.1, price: 29400 },
  { id: 3, room: "stardust", motif: "crescent", ar: "خاتم الهلال", en: "Crescent Moon Ring", g: 2.8, price: 26100 },
  { id: 4, room: "stardust", motif: "necklace", ar: "سلسلة طبقات النجوم", en: "Layered Star Necklace", g: 7.6, price: 68500 },
  { id: 5, room: "enamel", motif: "ring", ar: "خاتم إيناميل فيروزي", en: "Turquoise Enamel Ring", g: 3.4, price: 31800 },
  { id: 6, room: "enamel", motif: "feather", ar: "قلادة ريشة الطاووس", en: "Peacock Feather Pendant", g: 5.0, price: 47200 },
  { id: 7, room: "enamel", motif: "ring", ar: "خاتم أحجار ملوّنة", en: "Gemstone Eternity Ring", g: 3.9, price: 44600 },
  { id: 8, room: "enamel", motif: "ankh", ar: "قلادة عنخ", en: "Ankh Pendant", g: 4.6, price: 42100 },
  { id: 9, room: "piercing", motif: "earring", ar: "حلق نجمة للبيرسينج", en: "Star Piercing Stud", g: 0.9, price: 9800 },
  { id: 10, room: "piercing", motif: "earring", ar: "حلق هلال صغير", en: "Mini Crescent Stud", g: 0.8, price: 8900 },
  { id: 11, room: "piercing", motif: "coin", ar: "حلق عملة ذهبية", en: "Gold Coin Drop Earring", g: 2.2, price: 21400 },
  { id: 12, room: "enamel", motif: "necklace", ar: "عقد إيناميل وأحجار", en: "Enamel & Stone Necklace", g: 8.4, price: 78900 },
];
const GOVS = ["القاهرة","الجيزة","الإسكندرية","القليوبية","الشرقية","الدقهلية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","مطروح","شمال سيناء","جنوب سيناء","الوادي الجديد"];
const T = {
  ar: { demo:"نسخة تجريبية — أسعار تقديرية", rooms:"غرف العالم", shop:"الكتالوج", appt:"حجز موعد خاص", calc:"حاسبة الذهب",
    heroK:"الفرع الرئيسي الجديد · 5A القاهرة الجديدة · افتُتح ٩ ديسمبر ٢٠٢٦",
    heroT:"ادخلي الحديقة ما وراء النجوم", heroS:"DMJ World — عالم دينا مغاوري للمجوهرات. مجوهرات فاخرة، بيرسينج، تاتو وتوث جيمز تحت سقف سماوي واحد، بأربعة فروع في القاهرة والساحل الشمالي.",
    enter:"ادخلي الغرف", book:"احجزي موعدك الخاص", followers:"متابع على إنستجرام", years:"عامًا من الحرفية", branches:"فروع",
    all:"كل القطع", add:"أضيفي للحقيبة", added:"في الحقيبة ✓", gold18:"ذهب ١٨ قيراط", gram:"جم", egp:"ج.م", est:"سعر تقديري — ديمو",
    illus:"رسوم توضيحية للديمو — ليست صور منتجات DMJ",
    roomNote:"كل مجموعة غرفة داخل الفرع الرئيسي. اختاري غرفة لتصفح قطعها أو احجزي موعدًا خاصًا فيها.",
    calcT:"حاسبة قيمة الذهب", calcS:"سعر تجريبي توضيحي فقط — ليس سعر السوق. عدّليه لتري كيف تُبنى قيمة القطعة.",
    rate:"سعر جرام ٢١ (ديمو)", weight:"الوزن بالجرام", karat:"العيار", making:"المصنعية ٪", goldVal:"قيمة الذهب", total:"الإجمالي التقديري",
    apptT:"موعد خاص في DMJ World", apptS:"بدل الحجز بالتليفون — اختاري الفرع والخدمة والوقت، وسيصلك تأكيد برقم الحجز.",
    branch:"الفرع", service:"الخدمة", date:"التاريخ", time:"الوقت", name:"الاسم الكامل", phone:"رقم الموبايل", email:"البريد الإلكتروني", notes:"ملاحظات (اختياري)",
    confirmAppt:"تأكيد الحجز", apptDone:"تم استلام طلب موعدك", apptCode:"رقم الحجز", apptNote:"هذه نسخة ديمو — لم يُرسل الحجز فعليًا. في النسخة الحقيقية يصل التأكيد برسالة ويُحجز الوقت في تقويم الفرع.",
    bag:"حقيبة التسوق", empty:"حقيبتك فارغة — ادخلي إحدى الغرف.", checkout:"إتمام الشراء", subtotal:"المجموع الفرعي", delivery:"التوصيل المؤمّن", free:"مجاني", grand:"الإجمالي",
    coT:"إتمام الشراء", address:"العنوان بالتفصيل", gov:"المحافظة", city:"المدينة / الحي", loc:"رابط الموقع على الخريطة (اختياري)", pay:"طريقة الدفع",
    cod:"الدفع عند الاستلام", card:"بطاقة عند الاستلام", transfer:"تحويل بنكي / إنستاباي", place:"تأكيد الطلب",
    orderDone:"شكرًا — تم استلام طلبك", orderNo:"رقم الطلب", orderNote:"نسخة ديمو: لم يتم خصم أو إرسال أي شيء. في النسخة الحقيقية يصل تأكيد بالإيميل ويُجهَّز الطلب بتغليف DMJ مع شهادة القطعة.",
    close:"إغلاق", remove:"حذف", story:"قصة الدار", visit:"زورينا", call:"اتصلي بالفرع",
    storyB:"بدأت دينا مغاوري تصميم المجوهرات عام ٢٠٠٢، وبعد أكثر من عشرين عامًا حوّلت علامتها إلى DMJ World — عالم متكامل للمجوهرات الفاخرة والبيرسينج والتعبير عن الذات، مستوحى من الكون والمجرّات وريش الطاووس.",
    locs:[["5A — الفرع الرئيسي","5A by The Waterway، القاهرة الجديدة — افتُتح ٩ ديسمبر ٢٠٢٦"],["Park St.","بارك ستريت، الشيخ زايد"],["Garden 8","جاردن ٨، القاهرة"],["Marassi","مراسي، الساحل الشمالي — موسم الصيف"]],
    services:["مشاهدة خاصة للمجوهرات","بيرسينج","تنسيق أذن","تاتو","توث جيمز"],
    faq:[["هل الأسعار هنا حقيقية؟","لا — كل الأسعار تقديرية وموسومة «ديمو» لعرض التجربة. الأسعار الحقيقية تُحدَّد من الدار حسب وزن الذهب اليومي."],["هل يمكنني الحجز أونلاين فعلًا؟","هذه نسخة عرض. حاليًا الحجز بالتليفون أو إنستجرام @dina_maghawryjewelry — والفكرة أن يصبح الحجز من هنا مباشرة."],["ما عيار الذهب؟","قطع DMJ World من الذهب الفاخر عيار ١٨ مع إيناميل وأحجار كريمة."]],
    foot:"مفهوم ديمو غير رسمي أُعدّ لعرض تجربة رقمية للدار — غير تابع لـ DMJ World. الأسعار والرسوم توضيحية.",
    req:"من فضلك أكملي الحقول المطلوبة بشكل صحيح.", qty:"الكمية",
  },
  en: { demo:"Demo concept — estimated prices", rooms:"The Rooms", shop:"Catalogue", appt:"Private Appointment", calc:"Gold Calculator",
    heroK:"The new flagship · 5A New Cairo · Opened 9 December 2026",
    heroT:"Step into the garden beyond the stars", heroS:"DMJ World by Dina Maghawry. Fine jewellery, piercing, tattoo and tooth gems under one celestial roof — four boutiques across Cairo and the North Coast.",
    enter:"Enter the rooms", book:"Book a private appointment", followers:"Instagram followers", years:"years of craftsmanship", branches:"boutiques",
    all:"All pieces", add:"Add to bag", added:"In bag ✓", gold18:"18K gold", gram:"g", egp:"EGP", est:"Estimated demo price",
    illus:"Demo illustration — not DMJ product photography",
    roomNote:"Each collection is a room of the flagship. Choose a room to browse its pieces, or book a private appointment inside it.",
    calcT:"Gold value calculator", calcS:"Illustrative demo rate only — not the market price. Adjust it to see how a piece's value is built.",
    rate:"21K gram rate (demo)", weight:"Weight (grams)", karat:"Karat", making:"Making fee %", goldVal:"Gold value", total:"Estimated total",
    apptT:"A private appointment at DMJ World", apptS:"Instead of booking by phone — choose boutique, service and time, and receive a booking reference.",
    branch:"Boutique", service:"Service", date:"Date", time:"Time", name:"Full name", phone:"Mobile number", email:"Email", notes:"Notes (optional)",
    confirmAppt:"Confirm appointment", apptDone:"Your appointment request is in", apptCode:"Booking reference", apptNote:"Demo only — nothing was sent. Live, confirmation arrives by message and the slot is held in the boutique calendar.",
    bag:"Shopping bag", empty:"Your bag is empty — enter one of the rooms.", checkout:"Checkout", subtotal:"Subtotal", delivery:"Insured delivery", free:"Free", grand:"Total",
    coT:"Checkout", address:"Full address", gov:"Governorate", city:"City / district", loc:"Map location link (optional)", pay:"Payment method",
    cod:"Cash on delivery", card:"Card on delivery", transfer:"Bank transfer / InstaPay", place:"Place order",
    orderDone:"Thank you — order received", orderNo:"Order number", orderNote:"Demo only: nothing was charged or sent. Live, email confirmation follows and the piece ships in DMJ packaging with its certificate.",
    close:"Close", remove:"Remove", story:"The House", visit:"Visit us", call:"Call the boutique",
    storyB:"Dina Maghawry began designing jewellery in 2002. Twenty-plus years on, she evolved her label into DMJ World — a complete universe of fine jewellery, piercing and self-expression, inspired by galaxies, moons and peacock feathers.",
    locs:[["5A — The Flagship","5A by The Waterway, New Cairo — opened 9 December 2026"],["Park St.","Park St., Sheikh Zayed"],["Garden 8","Garden 8, Cairo"],["Marassi","Marassi, North Coast — summer season"]],
    services:["Private jewellery viewing","Piercing","Ear styling","Tattoo","Tooth gems"],
    faq:[["Are these real prices?","No — every price is estimated and labelled demo to show the experience. Real prices are set by the house on the day's gold weight."],["Can I really book online?","This is a concept. Today booking is by phone or Instagram @dina_maghawryjewelry — the idea is to book right here."],["What karat is the gold?","DMJ World pieces are fine 18K gold with enamel and gemstones."]],
    foot:"Unofficial demo concept prepared to show a digital experience for the house — not affiliated with DMJ World. Prices and artwork are illustrative.",
    req:"Please complete the required fields correctly.", qty:"Qty",
  },
};

function Motif({ kind }) {
  const gold = "#e8c476", teal = "#2dd4bf", pink = "#f0abfc";
  const paths = {
    star: <path d="M50 8 L57 40 L90 40 L63 59 L73 92 L50 71 L27 92 L37 59 L10 40 L43 40 Z" fill="none" stroke={gold} strokeWidth="2.5" />,
    crescent: <path d="M68 12 A40 40 0 1 0 68 88 A32 32 0 1 1 68 12Z" fill="none" stroke={gold} strokeWidth="2.5" />,
    ring: <><circle cx="50" cy="62" r="28" fill="none" stroke={gold} strokeWidth="3" /><path d="M50 12 L62 30 L50 40 L38 30Z" fill="none" stroke={teal} strokeWidth="2.5" /></>,
    earring: <><circle cx="50" cy="22" r="7" fill="none" stroke={gold} strokeWidth="2.5" /><path d="M50 29 V48 M38 62 Q50 48 62 62 Q62 82 50 90 Q38 82 38 62Z" fill="none" stroke={gold} strokeWidth="2.5" /></>,
    necklace: <><path d="M14 14 Q50 78 86 14" fill="none" stroke={gold} strokeWidth="2.5" /><path d="M50 52 L54 64 L66 64 L56 71 L60 83 L50 75 L40 83 L44 71 L34 64 L46 64Z" fill="none" stroke={pink} strokeWidth="2" /></>,
    ankh: <><ellipse cx="50" cy="26" rx="14" ry="18" fill="none" stroke={gold} strokeWidth="2.5" /><path d="M50 44 V92 M26 58 H74" stroke={gold} strokeWidth="2.5" /></>,
    coin: <><circle cx="50" cy="52" r="34" fill="none" stroke={gold} strokeWidth="2.5" /><circle cx="50" cy="52" r="25" fill="none" stroke={gold} strokeWidth="1.2" /><path d="M50 36 L54 47 L66 47 L56 54 L60 66 L50 58 L40 66 L44 54 L34 47 L46 47Z" fill="none" stroke={teal} strokeWidth="1.8" /></>,
    feather: <><path d="M50 94 Q20 60 34 26 Q42 8 50 6 Q58 8 66 26 Q80 60 50 94Z" fill="none" stroke={teal} strokeWidth="2.5" /><circle cx="50" cy="38" r="13" fill="none" stroke={gold} strokeWidth="2.5" /><circle cx="50" cy="38" r="5" fill={pink} /></>,
  };
  return <svg viewBox="0 0 100 100" className="motif" aria-hidden="true">{paths[kind] || paths.star}</svg>;
}
const fmt = (n) => n.toLocaleString("en-US");

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang], rtl = lang === "ar";
  const [room, setRoom] = useState("all");
  const [bag, setBag] = useState({});
  const [panel, setPanel] = useState(null); // bag | checkout | appt | done-order | done-appt
  const [err, setErr] = useState("");
  const [ref, setRef] = useState("");
  const [rate, setRate] = useState(6850), [grams, setGrams] = useState(4.2), [karat, setKarat] = useState(18), [making, setMaking] = useState(18);
  const [form, setForm] = useState({ name:"", phone:"", email:"", address:"", gov:"القاهرة", city:"", loc:"", pay:"cod", branch:0, service:0, date:"", time:"", notes:"" });
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = rtl ? "rtl" : "ltr"; }, [lang, rtl]);
  useEffect(() => { setErr(""); }, [panel]);
  const today = (() => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); })();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const items = Object.entries(bag).map(([id, q]) => ({ ...PRODUCTS.find(p => p.id == id), q })).filter(i => i.q > 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.q, 0);
  const delivery = subtotal === 0 || subtotal >= 30000 ? 0 : 350;
  const shown = room === "all" ? PRODUCTS : PRODUCTS.filter(p => p.room === room);
  const goldVal = Math.round(grams * rate * karat / 21);
  const calcTotal = Math.round(goldVal * (1 + making / 100));
  const phoneDigits = form.phone.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s-]/g, "");
  const validContact = form.name.trim().length > 2 && /^01[0125]\d{8}$/.test(phoneDigits) && /.+@.+\..+/.test(form.email.trim());
  function submitAppt(e) { e.preventDefault(); if (!validContact || !form.date || !form.time) return setErr(t.req);
    setErr(""); setRef("DMJ-" + Math.random().toString(36).slice(2, 8).toUpperCase()); setPanel("done-appt"); }
  function submitOrder(e) { e.preventDefault(); if (!validContact || form.address.trim().length < 8 || !form.city.trim() || !items.length) return setErr(t.req);
    setErr(""); setRef("DMJ-ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase()); setPanel("done-order"); setBag({}); }
  const stars = useMemo(() => Array.from({ length: 70 }, (_, i) => ({ l: (i * 37.7) % 100, tp: (i * 53.3) % 100, s: 1 + (i % 3) })), []);

  return (
    <main>
      <div className="demoBar">{t.demo} · @dina_maghawryjewelry</div>
      <header>
        <a className="logo" href="#top">DMJ <span>WORLD</span><small>Dina Maghawry</small></a>
        <nav>
          <a href="#rooms">{t.rooms}</a><a href="#shop">{t.shop}</a><a href="#calc">{t.calc}</a>
          <button className="ghost apptBtn" onClick={() => setPanel("appt")}>{t.appt}</button>
          <button className="ghost" onClick={() => setLang(rtl ? "en" : "ar")}>{rtl ? "EN" : "عربي"}</button>
          <button className="bagBtn" aria-label={t.bag} onClick={() => setPanel("bag")}>✦ {items.reduce((s,i)=>s+i.q,0)}</button>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="stars">{stars.map((s,i)=><i key={i} style={{left:s.l+"%",top:s.tp+"%",width:s.s,height:s.s}}/>)}</div>
        <div className="moon" aria-hidden="true"/>
        <p className="kicker">{t.heroK}</p>
        <h1>{t.heroT}</h1>
        <p className="heroS">{t.heroS}</p>
        <div className="cta">
          <a className="btn gold" href="#rooms">{t.enter}</a>
          <button className="btn line" onClick={() => setPanel("appt")}>{t.book}</button>
        </div>
        <div className="stats">
          <div><b>150K</b><span>{t.followers}</span></div>
          <div><b>20+</b><span>{t.years}</span></div>
          <div><b>4</b><span>{t.branches}</span></div>
          <div><b>18K</b><span>{t.gold18}</span></div>
        </div>
      </section>

      <section id="rooms" className="wrap">
        <h2>{t.rooms}</h2><p className="note">{t.roomNote}</p>
        <div className="roomGrid">
          {ROOMS.map(r => (
            <article key={r.id} className="room" style={{ background: `linear-gradient(170deg, ${r.hue}, #050914 78%)` }}>
              <div className="arch"><Motif kind={r.id==="stardust"?"star":r.id==="enamel"?"feather":r.id==="piercing"?"earring":"crescent"} /></div>
              <p className="roomNum">{r.num}</p>
              <h3>{rtl ? r.ar : r.en}</h3><p>{rtl ? r.arD : r.enD}</p>
              <div className="roomBtns">
                {(r.id === "stardust" || r.id === "enamel" || r.id === "piercing") &&
                  <a href="#shop" onClick={() => setRoom(r.id)}>{t.shop} ←</a>}
                <button onClick={() => { setForm({...form, service: r.id==="piercing"?1:r.id==="tattoo"?3:0}); setPanel("appt"); }}>{t.appt}</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="shop" className="wrap">
        <h2>{t.shop}</h2><p className="note">{t.illus} · {t.est}</p>
        <div className="chips">
          <button className={room==="all"?"on":""} onClick={()=>setRoom("all")}>{t.all}</button>
          {ROOMS.slice(0,3).map(r=><button key={r.id} className={room===r.id?"on":""} onClick={()=>setRoom(r.id)}>{rtl?r.ar:r.en}</button>)}
        </div>
        <div className="grid">
          {shown.map(p => (
            <article key={p.id} className="card">
              <div className="cardArt"><Motif kind={p.motif} /></div>
              <h3>{rtl ? p.ar : p.en}</h3>
              <p className="meta">{t.gold18} · {p.g} {t.gram}</p>
              <p className="price">{fmt(p.price)} {t.egp} <small>{t.est}</small></p>
              <button className="btn gold sm" onClick={() => setBag({ ...bag, [p.id]: (bag[p.id] || 0) + 1 })}>
                {bag[p.id] ? `${t.added} (${bag[p.id]})` : t.add}</button>
            </article>
          ))}
        </div>
      </section>

      <section id="calc" className="wrap calcBox">
        <h2>{t.calcT}</h2><p className="note">{t.calcS}</p>
        <div className="calcGrid">
          <label>{t.rate}<input type="number" min="0" value={rate} onChange={e=>setRate(Math.min(100000,Math.max(0,+e.target.value||0)))} /></label>
          <label>{t.weight}<input type="number" min="0" step="0.1" value={grams} onChange={e=>setGrams(Math.min(1000,Math.max(0,+e.target.value||0)))} /></label>
          <label>{t.karat}<select value={karat} onChange={e=>setKarat(+e.target.value)}><option value={18}>18K</option><option value={21}>21K</option></select></label>
          <label>{t.making}<input type="number" min="0" max="100" value={making} onChange={e=>setMaking(Math.min(100,Math.max(0,+e.target.value||0)))} /></label>
        </div>
        <div className="calcOut">
          <div><span>{t.goldVal}</span><b>{fmt(goldVal)} {t.egp}</b></div>
          <div><span>{t.total}</span><b className="goldTxt">{fmt(calcTotal)} {t.egp}</b></div>
        </div>
      </section>

      <section className="wrap two">
        <div><h2>{t.story}</h2><p className="body">{t.storyB}</p>
          <a className="btn line" href={`tel:${PHONE}`}>{t.call}: <span dir="ltr">{PHONE}</span></a></div>
        <div><h2>{t.visit}</h2>
          {t.locs.map(([a,b])=><div key={a} className="loc"><b>{a}</b><span>{b}</span></div>)}
        </div>
      </section>

      <section className="wrap">
        {t.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <footer>DMJ WORLD — Dina Maghawry · @dina_maghawryjewelry<p>{t.foot}</p></footer>

      {panel && (
        <div className="overlay" onClick={() => setPanel(null)}>
          <div className="sheet" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
            <button className="x" onClick={() => setPanel(null)} aria-label={t.close}>×</button>
            {err && <p className="err">{err}</p>}

            {panel === "bag" && <>
              <h2>{t.bag}</h2>
              {!items.length && <p className="body">{t.empty}</p>}
              {items.map(i => <div key={i.id} className="lineItem">
                <span>{rtl?i.ar:i.en}<small>{fmt(i.price)} {t.egp}</small></span>
                <span className="qty"><button onClick={()=>setBag({...bag,[i.id]:i.q-1})}>−</button>{i.q}
                <button onClick={()=>setBag({...bag,[i.id]:i.q+1})}>+</button></span>
                <b>{fmt(i.price*i.q)}</b>
                <button className="rm" onClick={()=>setBag({...bag,[i.id]:0})}>{t.remove}</button>
              </div>)}
              {!!items.length && <>
                <div className="tot"><span>{t.subtotal}</span><b>{fmt(subtotal)} {t.egp}</b></div>
                <div className="tot"><span>{t.delivery}</span><b>{delivery?fmt(delivery)+" "+t.egp:t.free}</b></div>
                <div className="tot big"><span>{t.grand}</span><b>{fmt(subtotal+delivery)} {t.egp}</b></div>
                <button className="btn gold full" onClick={()=>setPanel("checkout")}>{t.checkout}</button>
              </>}
            </>}

            {panel === "checkout" && <>
              <h2>{t.coT}</h2>
              <form onSubmit={submitOrder} className="form">
                <label>{t.name}*<input required autoComplete="name" value={form.name} onChange={set("name")} /></label>
                <label>{t.email}*<input required autoComplete="email" type="email" value={form.email} onChange={set("email")} /></label>
                <label>{t.phone}*<input required autoComplete="tel" inputMode="tel" placeholder="01xxxxxxxxx" value={form.phone} onChange={set("phone")} /></label>
                <label>{t.gov}*<select value={form.gov} onChange={set("gov")}>{GOVS.map(g=><option key={g}>{g}</option>)}</select></label>
                <label>{t.city}*<input required value={form.city} onChange={set("city")} /></label>
                <label>{t.address}*<textarea required autoComplete="street-address" rows="2" value={form.address} onChange={set("address")} /></label>
                <label>{t.loc}<input type="url" placeholder="https://maps…" value={form.loc} onChange={set("loc")} /></label>
                <fieldset><legend>{t.pay}</legend>
                  {[["cod",t.cod],["card",t.card],["transfer",t.transfer]].map(([v,l]) =>
                    <label key={v} className="radio"><input type="radio" name="pay" checked={form.pay===v} onChange={()=>setForm({...form,pay:v})} />{l}</label>)}
                </fieldset>
                <div className="tot big"><span>{t.grand}</span><b>{fmt(subtotal+delivery)} {t.egp}</b></div>
                <button className="btn gold full" type="submit">{t.place}</button>
              </form>
            </>}

            {panel === "appt" && <>
              <h2>{t.apptT}</h2><p className="body">{t.apptS}</p>
              <form onSubmit={submitAppt} className="form">
                <label>{t.branch}<select value={form.branch} onChange={set("branch")}>{t.locs.map(([a],i)=><option key={a} value={i}>{a}</option>)}</select></label>
                <label>{t.service}<select value={form.service} onChange={set("service")}>{t.services.map((s,i)=><option key={s} value={i}>{s}</option>)}</select></label>
                <label>{t.date}*<input required type="date" min={today} value={form.date} onChange={set("date")} /></label>
                <label>{t.time}*<select required value={form.time} onChange={set("time")}><option value="">—</option>
                  {["11:00","12:30","14:00","16:00","17:30","19:00","20:30"].map(x=><option key={x}>{x}</option>)}</select></label>
                <label>{t.name}*<input required autoComplete="name" value={form.name} onChange={set("name")} /></label>
                <label>{t.phone}*<input required autoComplete="tel" inputMode="tel" placeholder="01xxxxxxxxx" value={form.phone} onChange={set("phone")} /></label>
                <label>{t.email}*<input required autoComplete="email" type="email" value={form.email} onChange={set("email")} /></label>
                <label>{t.notes}<textarea rows="2" value={form.notes} onChange={set("notes")} /></label>
                <button className="btn gold full" type="submit">{t.confirmAppt}</button>
              </form>
            </>}

            {(panel === "done-order" || panel === "done-appt") && <div className="done">
              <div className="doneStar">✦</div>
              <h2>{panel==="done-order"?t.orderDone:t.apptDone}</h2>
              <p>{panel==="done-order"?t.orderNo:t.apptCode}: <b dir="ltr">{ref}</b></p>
              {panel==="done-appt" && <p>{t.locs[form.branch][0]} · {t.services[form.service]} · {form.date} · {form.time}</p>}
              <p className="body">{panel==="done-order"?t.orderNote:t.apptNote}</p>
              <button className="btn gold full" onClick={()=>setPanel(null)}>{t.close}</button>
            </div>}
          </div>
        </div>
      )}
    </main>
  );
}
