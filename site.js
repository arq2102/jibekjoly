/* Общая часть сайта: шапка, подвал, тексты на четырёх языках, бронирование.
   Все тексты лежат в словаре T: [русский, казахский, английский, китайский]. */
"use strict";

const PHONE = "77753849490";
const PHONE_SHOWN = "+7 775 384 9490";
const INSTAGRAM = "jibekjoly_08";
const POINT = "43.0400784,71.5337453";
const LANGS = ["ru", "kz", "en", "zh"];

const T = {
  nav_home: ["Главная", "Басты бет", "Home", "首页"],
  nav_kitchen: ["Кухня", "Ас мәзірі", "Food", "美食"],
  nav_banquets: ["Банкеты", "Банкеттер", "Banquets", "宴会"],
  nav_hotel: ["Гостиница", "Қонақүй", "Hotel", "旅馆"],
  nav_booking: ["Бронирование", "Брондау", "Booking", "预订"],
  nav_contacts: ["Контакты", "Байланыс", "Contacts", "联系方式"],
  sections: ["Разделы", "Бөлімдер", "Sections", "栏目"],

  open247: ["Открыто круглосуточно", "Тәулік бойы ашық", "Open 24/7", "24小时营业"],
  write: ["Написать в WhatsApp", "WhatsApp-қа жазу", "Message on WhatsApp", "WhatsApp 联系"],
  route: ["Проложить маршрут", "Маршрут құру", "Get directions", "导航到店"],
  book: ["Забронировать", "Брондау", "Book now", "立即预订"],
  where: ["Кафе и гостиница в Сарыкемере", "Сарыкемердегі дәмхана және қонақүй", "Cafe and hotel in Sarykemer", "萨雷克梅尔的餐厅与旅馆"],

  home_lead: ["Остановка на трассе: горячая еда, отменная жареная рыба и номера для отдыха.",
    "Жол бойындағы аялдама: ыстық тамақ, дәмді қуырылған балық және демалуға арналған нөмірлер.",
    "Your stop on the highway: hot food, excellent fried fish and rooms to rest.",
    "公路边的歇脚处：热饭热菜、美味炸鱼和休息客房。"],
  ny_title: ["Новогодние корпоративы и банкеты", "Жаңажылдық корпоративтер мен банкеттер", "New Year parties and banquets", "新年聚餐与宴会"],
  ny_text: ["Бронируйте даты заранее. Гости могут остаться на ночь в нашей гостинице.",
    "Күндерді алдын ала брондаңыз. Қонақтар біздің қонақүйде түнеп қала алады.",
    "Book your date early. Guests can stay overnight in our hotel.",
    "请提前预订日期。宾客可在本店旅馆过夜。"],
  ny_btn: ["Заказать банкет", "Банкетке тапсырыс беру", "Book a banquet", "预订宴会"],

  fact_hours: ["работаем без выходных", "демалыссыз жұмыс істейміз", "open every day", "全年无休"],
  fact_rooms: ["номеров в гостинице", "қонақүй нөмірі", "hotel rooms", "间客房"],
  fact_cuisines: ["кухни: казахская, узбекская, уйгурская", "асхана: қазақ, өзбек, ұйғыр", "cuisines: Kazakh, Uzbek, Uyghur", "种风味：哈萨克、乌兹别克、维吾尔"],
  fact_parking: ["парковка для фур и легковых машин", "жүк және жеңіл көліктерге тұрақ", "parking for trucks and cars", "大货车和小车停车场"],
  trucks: ["Фуры", "Фура", "Trucks", "货车"],

  fish_title: ["Жареная рыба", "Қуырылған балық", "Fried fish", "炸鱼"],
  fish_text: ["Наша гордость. Ради неё стоит свернуть с дороги.", "Біздің мақтанышымыз. Ол үшін жолдан бұрылуға тұрарлық.", "Our pride. Worth pulling over for.", "本店招牌，值得专程停车品尝。"],
  kz_title: ["Казахская кухня", "Қазақ асханасы", "Kazakh cuisine", "哈萨克菜"],
  kz_text: ["Сытные домашние блюда по-казахски.", "Қазақша тойымды үй тағамдары.", "Hearty home-style Kazakh dishes.", "丰盛的哈萨克家常菜。"],
  uz_title: ["Узбекская кухня", "Өзбек асханасы", "Uzbek cuisine", "乌兹别克菜"],
  uz_text: ["Яркие вкусы узбекского стола.", "Өзбек дастарханының қанық дәмі.", "The rich flavours of an Uzbek table.", "浓郁的乌兹别克风味。"],
  ug_title: ["Уйгурская кухня", "Ұйғыр асханасы", "Uyghur cuisine", "维吾尔菜"],
  ug_text: ["Ароматные блюда уйгурской традиции.", "Ұйғыр дәстүрінің хош иісті тағамдары.", "Fragrant dishes from the Uyghur tradition.", "香气扑鼻的维吾尔传统菜肴。"],
  menu_title: ["Меню и цены", "Мәзір мен бағалар", "Menu and prices", "菜单与价格"],
  menu_text: ["Скоро опубликуем меню здесь. А пока пришлём его в WhatsApp.", "Мәзірді жақында осында жариялаймыз. Әзірге WhatsApp арқылы жібереміз.", "The menu will appear here soon. Meanwhile we can send it on WhatsApp.", "菜单即将上线。目前可通过 WhatsApp 发送给您。"],
  menu_btn: ["Спросить меню", "Мәзірді сұрау", "Ask for the menu", "索取菜单"],

  hotel_lead: ["12 уютных номеров, чтобы выспаться и ехать дальше.", "Ұйықтап алып, жолды жалғастыруға арналған 12 жайлы нөмір.", "12 comfortable rooms to sleep well and drive on.", "12间舒适客房，睡个好觉再上路。"],
  hotel_price: ["Цену и свободные номера уточняйте по телефону или в WhatsApp.", "Бағасы мен бос нөмірлерді телефон немесе WhatsApp арқылы нақтылаңыз.", "Ask about rates and free rooms by phone or WhatsApp.", "房价及空房请电话或 WhatsApp 咨询。"],
  hotel_btn: ["Забронировать номер", "Нөмір брондау", "Book a room", "预订客房"],
  shop_title: ["Продуктовый магазин", "Азық-түлік дүкені", "Grocery store", "食品超市"],
  shop_text: ["Открыт круглосуточно: можно купить продукты в дорогу.", "Тәулік бойы ашық: жолға азық-түлік алуға болады.", "Open 24/7: pick up groceries for the road.", "24小时营业，可购买路上所需食品。"],
  road_title: ["Для тех, кто в дороге", "Жолаушыларға", "For drivers", "为过路司机准备"],
  s_parking: ["Парковка для фур и легковых машин", "Жүк және жеңіл көліктерге арналған тұрақ", "Parking for trucks and cars", "大货车和小车停车场"],
  s_shower: ["Душ (платно)", "Душ (ақылы)", "Shower (paid)", "淋浴（收费）"],
  s_toilet: ["Туалет (платно)", "Дәретхана (ақылы)", "Toilet (paid)", "卫生间（收费）"],
  s_cafe: ["Кафе на месте, круглосуточно", "Дәмхана осында, тәулік бойы", "On-site cafe, 24/7", "店内餐厅，24小时"],

  banq_lead: ["Корпоративы, семейные торжества и банкеты. Меню подбираем под ваш бюджет.", "Корпоративтер, отбасылық тойлар мен банкеттер. Мәзірді бюджетіңізге қарай таңдаймыз.", "Corporate parties, family celebrations and banquets. We fit the menu to your budget.", "公司聚餐、家庭庆典与宴会，按您的预算定制菜单。"],
  step_title: ["Как заказать", "Қалай тапсырыс беруге болады", "How to order", "预订方式"],
  step1: ["Напишите дату и число гостей.", "Күні мен қонақ санын жазыңыз.", "Send us the date and number of guests.", "告诉我们日期和人数。"],
  step2: ["Мы предложим меню и назовём цену.", "Біз мәзір ұсынып, бағасын айтамыз.", "We suggest a menu and quote the price.", "我们推荐菜单并报价。"],
  step3: ["Подтверждаем бронь в WhatsApp или по телефону.", "Брондауды WhatsApp немесе телефон арқылы растаймыз.", "We confirm the booking on WhatsApp or by phone.", "通过 WhatsApp 或电话确认预订。"],

  book_lead: ["Заполните форму, и заявка откроется в WhatsApp. Бронь действует после нашего ответа. Оплаты на сайте нет.",
    "Нысанды толтырыңыз, өтінім WhatsApp-та ашылады. Брондау біздің жауабымыздан кейін күшіне енеді. Сайтта төлем жоқ.",
    "Fill in the form and your request opens in WhatsApp. It is booked once we reply. No payment on this site.",
    "填写表单后，预订信息将在 WhatsApp 中打开。收到我们回复后预订生效。本网站不收款。"],
  f_what: ["Что бронируем", "Не брондайсыз", "What to book", "预订类型"],
  t_table: ["Стол", "Үстел", "Table", "餐桌"],
  t_banquet: ["Банкет", "Банкет", "Banquet", "宴会"],
  t_room: ["Номер", "Нөмір", "Room", "客房"],
  f_name: ["Ваше имя", "Атыңыз", "Your name", "姓名"],
  f_phone: ["Телефон", "Телефон", "Phone", "电话"],
  f_date: ["Дата", "Күні", "Date", "日期"],
  f_checkin: ["Дата заезда", "Келу күні", "Check-in date", "入住日期"],
  f_time: ["Время", "Уақыты", "Time", "时间"],
  f_nights: ["Сколько ночей", "Неше түн", "Nights", "入住晚数"],
  f_guests: ["Сколько гостей", "Қонақ саны", "Guests", "人数"],
  f_note: ["Пожелания", "Тілектер", "Notes", "备注"],
  f_send: ["Отправить заявку", "Өтінім жіберу", "Send request", "发送预订"],
  msg_title: ["Заявка с сайта «Жібек Жолы»", "«Жібек Жолы» сайтынан өтінім", "Booking request from the Jibek Joly website", "来自 Жібек Жолы 网站的预订"],
  ready: ["Заявка готова. Отправьте её в открывшемся WhatsApp.", "Өтінім дайын. Ашылған WhatsApp-та жіберіңіз.", "Your request is ready. Send it in WhatsApp.", "预订信息已生成，请在 WhatsApp 中发送。"],
  open_wa: ["Открыть WhatsApp", "WhatsApp-ты ашу", "Open WhatsApp", "打开 WhatsApp"],

  contacts_lead: ["Звоните и пишите в любое время суток.", "Тәуліктің кез келген уақытында қоңырау шалыңыз не жазыңыз.", "Call or write at any hour.", "全天任何时间均可来电或留言。"],
  addr_title: ["Где мы", "Мекенжайымыз", "Where we are", "地址"],
  addr: ["Сарыкемер, Жамбылская область. Плюс-код 2GRM+2F.", "Сарыкемер, Жамбыл облысы. Плюс-код 2GRM+2F.", "Sarykemer, Zhambyl Region. Plus code 2GRM+2F.", "江布尔州萨雷克梅尔。Plus Code：2GRM+2F。"],

  ph_facade: ["Фото: фасад и вывеска", "Фото: ғимарат пен маңдайша", "Photo: the building and sign", "照片：门面与招牌"],
  alt_hall: ["Зал кафе", "Дәмхана залы", "Cafe dining hall", "餐厅大厅"],
  alt_bar: ["Бар с напитками", "Сусындар бары", "Drinks bar", "饮品吧台"],
  ph_fish: ["Фото: жареная рыба", "Фото: қуырылған балық", "Photo: fried fish", "照片：炸鱼"],
  ph_table: ["Фото: банкетный стол", "Фото: банкет дастарханы", "Photo: banquet table", "照片：宴会餐桌"],
  ph_room: ["Фото: номер", "Фото: нөмір", "Photo: a room", "照片：客房"],
  ph_bath: ["Фото: санузел и душ", "Фото: душ бөлмесі", "Photo: bathroom and shower", "照片：卫浴"],
  ph_park: ["Фото: парковка", "Фото: көлік тұрағы", "Photo: parking", "照片：停车场"]
};

const PAGES = [
  ["index.html", "nav_home"], ["kitchen.html", "nav_kitchen"], ["banquets.html", "nav_banquets"],
  ["hotel.html", "nav_hotel"], ["booking.html", "nav_booking"], ["contacts.html", "nav_contacts"]
];

const WA = "https://wa.me/" + PHONE;
const ROUTE = "https://www.google.com/maps/dir/?api=1&destination=" + POINT;

const params = new URLSearchParams(location.search);
let lang = params.get("lang");
if (!LANGS.includes(lang)) {
  try { lang = localStorage.getItem("jj.lang"); } catch (e) {}
}
if (!LANGS.includes(lang)) lang = "ru";

const t = (key, code = lang) => T[key][LANGS.indexOf(code)];
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function currentPage() {
  const file = location.pathname.split("/").pop();
  return PAGES.some(p => p[0] === file) ? file : "index.html";
}

function buildFrame() {
  const header = document.createElement("header");
  header.innerHTML = `<div class="wrap bar">
    <a class="logo" data-page="index.html">Жібек Жолы</a>
    <div class="langs">${LANGS.map((c, i) => `<button type="button" data-lang="${c}">${["RU", "ҚАЗ", "EN", "中文"][i]}</button>`).join("")}</div>
    <button type="button" class="rail-toggle" aria-expanded="false" aria-controls="rail" data-i="sections"></button>
  </div>`;

  const rail = document.createElement("nav");
  rail.id = "rail";
  rail.className = "rail";
  rail.innerHTML = `<i class="pour" aria-hidden="true"></i>` + PAGES.map(([file, key], n) => `<a style="--n:${n}" data-page="${file}" data-i="${key}"${file === currentPage() ? ' aria-current="page"' : ""}></a>`).join("");
  document.body.prepend(header, rail);

  const footer = document.createElement("footer");
  footer.innerHTML = `<div class="wrap">
    <p><b>Жібек Жолы</b> · <span data-i="where"></span> · <span data-i="open247"></span></p>
    <p><a href="tel:+${PHONE}">${PHONE_SHOWN}</a> · <a href="https://www.instagram.com/${INSTAGRAM}/" target="_blank" rel="noopener">Instagram @${INSTAGRAM}</a></p>
  </div>`;
  const quick = document.createElement("div");
  quick.className = "quick";
  quick.innerHTML = `<a class="btn" data-wa data-i="write"></a><a class="btn ghost" data-route data-i="route"></a>`;
  document.body.append(footer, quick);
}

function applyLanguage() {
  document.documentElement.lang = lang === "kz" ? "kk" : lang;
  $$("[data-i]").forEach(el => el.textContent = t(el.dataset.i));
  $$("[data-alt]").forEach(el => el.alt = t(el.dataset.alt));
  $$("[data-page]").forEach(a => {
    const [file, query] = a.dataset.page.split("?");
    a.href = `${file}?${query ? query + "&" : ""}lang=${lang}`;
  });
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  const current = PAGES.find(p => p[0] === currentPage());
  document.title = current[1] === "nav_home" ? `Жібек Жолы · ${t("where")}` : `${t(current[1])} · Жібек Жолы`;
}

function setUpBooking() {
  const form = $("#booking");
  if (!form) return;

  const today = new Date();
  const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.date.min = iso;

  const wanted = params.get("type");
  if (["table", "banquet", "room"].includes(wanted)) form.elements.type.value = wanted;

  function showFields() {
    const room = form.elements.type.value === "room";
    $("#timeField").hidden = room;
    $("#nightsField").hidden = !room;
    form.nights.required = room;
    $("#dateLabel").dataset.i = room ? "f_checkin" : "f_date";
    $("#dateLabel").textContent = t($("#dateLabel").dataset.i);
  }
  form.addEventListener("change", showFields);
  form.addEventListener("input", () => $("#result").hidden = true);
  showFields();

  form.addEventListener("submit", event => {
    event.preventDefault();
    const type = form.elements.type.value;
    // Для английского и китайского добавляем русские подписи, чтобы персонал понял заявку.
    const label = key => lang === "en" || lang === "zh" ? `${t(key, "ru")} / ${t(key)}` : t(key);
    const date = form.date.value.split("-").reverse().join(".");
    const lines = [
      label("msg_title"),
      `${label("f_what")}: ${label("t_" + type)}`,
      `${label("f_name")}: ${form.elements.name.value.trim()}`,
      `${label("f_phone")}: ${form.phone.value.trim()}`,
      `${label(type === "room" ? "f_checkin" : "f_date")}: ${date}`,
      type !== "room" && form.time.value && `${label("f_time")}: ${form.time.value}`,
      type === "room" && `${label("f_nights")}: ${form.nights.value}`,
      `${label("f_guests")}: ${form.guests.value}`,
      form.note.value.trim() && `${label("f_note")}: ${form.note.value.trim()}`
    ].filter(Boolean);
    const message = lines.join("\n");
    const url = `${WA}?text=${encodeURIComponent(message)}`;
    $("#preview").textContent = message;
    $("#send").href = url;
    $("#result").hidden = false;
    $("#result").scrollIntoView({ block: "nearest" });
    window.open(url, "_blank", "noopener");
  });
}

// Меню стекает вниз вместе с прокруткой: положение зависит от того, где мы на странице,
// а каждое движение колеса добавляет толчок. Кнопки догоняют друг друга, как капли.
function setUpRail() {
  const rail = $("#rail");
  const toggle = $(".rail-toggle");
  const buttons = $$("a", rail);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 599px)");
  // На новой странице колонка начинает с того места, где была, и плавно поднимается.
  let carried = 0;
  try { carried = Number(sessionStorage.getItem("jj.drift")) || 0; } catch (e) {}
  if (narrow.matches || calm.matches) carried = 0;
  const pos = buttons.map(() => carried);
  buttons.forEach(button => { if (carried) button.style.transform = `translateY(${carried}px)`; });
  rail.style.setProperty("--drift", carried + "px");
  addEventListener("pagehide", () => {
    try { sessionStorage.setItem("jj.drift", pos[0].toFixed(2)); } catch (e) {}
  });

  // Нажатие на раздел, где мы уже находимся: не перезагружаем, а плавно поднимаемся наверх.
  buttons.forEach(button => button.addEventListener("click", event => {
    if (button.getAttribute("aria-current") !== "page") return;
    event.preventDefault();
    rail.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" });
  }));

  let last = scrollY, push = 0, running = false;

  function frame() {
    const total = document.documentElement.scrollHeight - innerHeight;
    const progress = total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0;
    // Не даём колонке заехать под нижние кнопки.
    const room = Math.max(0, innerHeight - rail.offsetTop - rail.offsetHeight - 84);
    const target = narrow.matches ? 0 : Math.min(room, Math.max(0, progress * room + push));
    push *= .92;
    let moving = Math.abs(push) > .1;

    buttons.forEach((button, n) => {
      pos[n] += (target - pos[n]) * (calm.matches ? 1 : .07 + n * .018);
      if (n) pos[n] = Math.max(pos[n], pos[n - 1] - 5);   // чтобы кнопки не наезжали друг на друга
      if (Math.abs(target - pos[n]) > .1) moving = true;
      button.style.transform = narrow.matches ? "" : `translateY(${pos[n].toFixed(2)}px)`;
    });
    rail.style.setProperty("--drift", Math.max(...pos).toFixed(2) + "px");
    rail.style.setProperty("--fill", progress);

    if (moving) requestAnimationFrame(frame);
    else running = false;
  }
  function wake() {
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  addEventListener("scroll", () => {
    const delta = scrollY - last;
    last = scrollY;
    if (!calm.matches) push = Math.max(-45, Math.min(55, push + delta * .3));
    wake();
  }, { passive: true });
  addEventListener("resize", wake);
  wake();

  toggle.addEventListener("click", () => {
    const open = rail.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

// Бархатная штора на всю высоту страницы. Складки, свет и ворс считаются в шейдере (WebGL),
// поэтому выглядят объёмно. Штора прокручивается вместе с сайтом и тяжело покачивается.
const CURTAIN_SHADER = `
precision highp float;
uniform float W, H, ratio, usePhoto;
uniform sampler2D photo;                       // кусочек фото настоящей шторы (img/shtora.jpg): берём из него складки и свет
const float PAD = 33.0;
const vec4 CROP = vec4(1.5 / 145.0, 1.5 / 219.0, 143.5 / 145.0, 217.5 / 219.0);   // кусок фото 145 на 219 px, только ткань, без краёв

float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float waistY() { return H * 0.5; }
float foldCount() { return clamp((W - 18.0) / 57.0, 2.0, 4.1); }

// Внутренний край: у карниза во всю ширину, плавно сужается до верёвки, ниже идёт прямо до пола.
float lead(float y) {
  float room = W - PAD, wy = waistY(), tight = PAD + room * 0.705;
  float t = clamp((y - 16.0) / (wy - 16.0), 0.0, 1.0);
  return PAD + (tight - PAD) * mix(t, t * t * (3.0 - 2.0 * t), 0.5);
}
float sq(float v) { return v * v; }
float amp(float y) { return (W - lead(y)) / foldCount() * 0.3; }
float surface(float x, float y) {
  float L = lead(y);
  float u = (x - L) / max(W - L, 1.0);
  float uu = u + 0.05 * sin(y * 0.0047 + u * 7.0) + 0.025 * sin(y * 0.013 - u * 13.0)
               + 0.05 * (noise(vec2(u * 4.0, y * 0.005)) - 0.5);
  // у карниза ткань собрана в складки по кольцам, ниже складки расходятся и становятся свободными
  float rings = floor(foldCount()) + 1.0, gap = (W - PAD - 6.0) / rings;
  float p = mix((x - PAD - 6.0) / gap - 0.5, foldCount() * uu - 0.25, smoothstep(8.0, 140.0, y));
  float idx = floor(p + 0.5);
  float c = 0.5 + 0.5 * cos(6.28318 * p);
  float h = pow(c, 0.62);                                              // гребень круглый, ложбина острая, как у драпировки
  h *= 0.7 + 0.6 * noise(vec2(idx * 2.7 + 0.3, y * 0.0042 + idx * 1.9)); // каждая складка своей глубины
  h += 0.1 * c * sin(6.28318 * p * 2.03 + 1.3 + 2.0 * sin(y * 0.0031));
  h += 0.02 * (noise(vec2(x * 0.12, y * 0.02)) - 0.5);                 // мелкая сминаемость ткани
  return h * amp(y) * 2.2;
}
float segment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
}
vec3 bezier(vec2 p, vec2 a, vec2 b, vec2 c) {   // расстояние, длина вдоль шнура, сторона
  float best = 1e6, along = 0.0, side = 0.0;
  vec2 prev = a;
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 next = mix(mix(a, b, t), mix(b, c, t), t);
    float d = segment(p, prev, next);
    if (d < best) {
      vec2 dir = normalize(next - prev), off = p - prev;
      best = d;
      along = t * length(c - a);
      side = dir.x * off.y - dir.y * off.x;
    }
    prev = next;
  }
  return vec3(best, along, side);
}
void over(inout vec4 base, vec3 color, float alpha) {   // наложение с предумноженной прозрачностью
  base = vec4(color * alpha, alpha) + base * (1.0 - alpha);
}

void main() {
  float x = gl_FragCoord.x / ratio;
  float y = H - gl_FragCoord.y / ratio;
  float X = x;
  float wy = waistY(), L = lead(y), e = X - L;
  vec3 light = normalize(vec3(-0.72, -0.28, 0.62));
  vec4 color = vec4(0.0);

  // ткань
  float fy = max(y, 17.0);
  float h = surface(X, fy), A = max(amp(fy), 0.5);
  float hx = (surface(X + 0.7, fy) - surface(X - 0.7, fy)) / 1.4;
  float hy = (surface(X, fy + 1.0) - surface(X, fy - 1.0)) / 2.0;
  vec3 n = normalize(vec3(-hx * 1.0, -hy * 0.6, 1.0));
  float diff = clamp(dot(n, light) * 0.9 + 0.45, 0.0, 1.0);
  float hn = clamp(h / (A * 2.2), 0.0, 1.0);                               // 0 в ложбине, 1 на гребне
  float occ = mix(0.2, 1.0, smoothstep(0.0, 0.6, hn));                     // тень в ложбинах
  float graze = pow(clamp(1.0 - n.z, 0.0, 1.0), 1.8);
  float toLight = clamp(dot(normalize(n.xy + 0.0001), normalize(light.xy)), 0.0, 1.0);
  float sheen = graze * (0.3 + 0.7 * toLight);                             // бархат светлее на боках складок
  float gloss = pow(clamp(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 12.0);
  float tone = diff * occ;
  vec3 cloth = mix(vec3(0.0, 0.004, 0.035), vec3(0.0, 0.07, 0.30), smoothstep(0.0, 0.45, tone));
  cloth = mix(cloth, vec3(0.0, 0.2, 0.54), smoothstep(0.3, 0.75, tone));
  cloth = mix(cloth, vec3(0.16, 0.38, 0.86), smoothstep(0.8, 1.0, tone) * 0.5);    // свет на гребне складки
  cloth += vec3(0.1, 0.28, 0.75) * sheen * occ * 0.5;
  cloth += vec3(0.45, 0.6, 1.0) * gloss * occ * 0.1;
  if (usePhoto > 0.5) {
    // настоящая ткань: свет и тень берём с фото, цвет остаётся нашим кобальтовым
    float across = clamp((X - L) / max(W - L, 1.0), 0.0, 1.0);
    across += 0.05 * sin(y * 0.0047 + across * 7.0) + 0.025 * sin(y * 0.013 - across * 13.0) + 0.05 * (noise(vec2(across * 4.0, y * 0.005)) - 0.5);
    float along = abs(fract(y / 900.0) * 2.0 - 1.0);   // фото повторяется зеркально
    float px = clamp(1.0 - across + 0.16 * (noise(vec2(y * 0.0013, 3.1)) - 0.5), 0.0, 1.0);   // плавный сдвиг, шва не видно
    float py = clamp(along + 0.04 * (noise(vec2(x * 0.02, y * 0.004)) - 0.5), 0.0, 1.0);
    vec3 real = texture2D(photo, vec2(mix(CROP.x, CROP.z, px), mix(CROP.y, CROP.w, py))).rgb;
    float t = clamp(pow(dot(real, vec3(0.3, 0.59, 0.11)) * 6.5, 0.72), 0.0, 1.0);
    cloth = mix(vec3(0.0, 0.004, 0.035), vec3(0.0, 0.07, 0.30), smoothstep(0.0, 0.4, t));
    cloth = mix(cloth, vec3(0.0, 0.2, 0.54), smoothstep(0.3, 0.8, t));
    cloth = mix(cloth, vec3(0.16, 0.38, 0.86), smoothstep(0.75, 1.0, t) * 0.5);
    diff = t;
  }
  float pile = noise(vec2(x * 0.6, y * 0.03)) * 0.65 + hash(floor(vec2(x, y) * ratio)) * 0.35;
  cloth *= 0.9 + 0.2 * pile;
  cloth *= 0.96 + 0.08 * noise(vec2(x * 0.5, y * 0.01));                   // ворс лежит чуть полосами
  cloth *= 1.0 - 0.22 * smoothstep(0.3, 1.0, y / H);                       // внизу свет слабее
  cloth *= mix(0.3, 1.0, smoothstep(16.0, 90.0, y));                       // тень под карнизом
  cloth *= 1.0 - 0.5 * exp(-sq((y - wy) / 40.0));                    // перетянуто подхватом
  cloth *= mix(0.5, 1.0, smoothstep(0.0, 4.0, e));                         // толщина кромки

  // вышитая кайма: тканая лента с переплетённым узором
  float tw = clamp((W - 18.0) * 0.085, 9.0, 18.0);
  float band = smoothstep(2.0, 3.5, e) * smoothstep(tw + 5.0, tw + 3.5, e);
  float cx = e - 3.5 - tw * 0.5, k = y * 6.28318 / (tw * 2.6);
  float vine = smoothstep(1.7, 0.4, abs(cx - sin(k) * tw * 0.3)) + smoothstep(1.7, 0.4, abs(cx + sin(k) * tw * 0.3))
             + smoothstep(tw * 0.2, tw * 0.08, length(vec2(cx, mod(y, tw * 1.3) - tw * 0.65)));
  float edges = smoothstep(1.1, 0.2, abs(e - 3.0)) + smoothstep(1.1, 0.2, abs(e - tw - 4.0));
  float lit = 0.35 + 0.8 * diff;
  cloth = mix(cloth, cloth * 0.55 + vec3(0.02, 0.06, 0.24) * lit, band);
  cloth = mix(cloth, vec3(0.32, 0.47, 0.92) * lit * (0.75 + 0.5 * pile), clamp(vine * band + edges, 0.0, 1.0) * 0.75);

  float hem = H - 6.0;
  float inside = smoothstep(-0.6, 0.8, e) * smoothstep(0.8, -0.6, y - hem) * step(12.0, y);
  float knotX = lead(wy) + 4.0;
  vec2 a = vec2(W + 4.0, wy - min(96.0, H * 0.08)), b = vec2(W - (W - knotX) * 0.22, wy + 12.0), c = vec2(knotX, wy + 4.0);
  vec2 p = vec2(x, y);
  cloth *= 1.0 - 0.55 * smoothstep(13.0, 3.0, bezier(p - vec2(3.0, 9.0), a, b, c).x);   // тень от шнура
  over(color, cloth, inside);

  // витой шнур
  vec3 rope = bezier(p, a, b, c);
  float r = 5.0, q = clamp(rope.x / r, 0.0, 1.0);
  float twist = 0.5 + 0.5 * sin((x * 0.85 + y * 0.5) * 1.15 + rope.z * 0.55);
  vec3 cord = vec3(0.05, 0.17, 0.72) * (0.25 + 0.75 * sqrt(1.0 - q * q)) * (0.55 + 0.75 * twist)
            + vec3(0.45, 0.6, 1.0) * pow(twist, 6.0) * (1.0 - q) * 0.6;
  over(color, cord, smoothstep(r + 0.7, r - 0.7, rope.x));

  // кисть
  float len = min(84.0, H * 0.09), t = (y - wy - 20.0) / len;
  if (t > 0.0 && t < 1.1) {
    float half_ = mix(4.0, 11.0, t), dx = x - knotX;
    float thread = 0.5 + 0.5 * sin(dx / half_ * 17.0 + sin(t * 7.0 + dx));
    float round_ = sqrt(max(1.0 - sq(dx / half_), 0.0));
    vec3 silk = vec3(0.04, 0.15, 0.66) * (0.3 + 0.7 * round_) * (0.45 + 0.9 * thread) + vec3(0.35, 0.5, 1.0) * pow(thread, 8.0) * round_ * 0.35;
    over(color, silk, smoothstep(half_ + 0.5, half_ - 1.0, abs(dx)) * step(t, 1.0 - 0.1 * hash(vec2(floor(dx * 1.7), 3.0))));
  }
  // узел и бусина
  for (int i = 0; i < 2; i++) {
    float kr = i == 0 ? 8.0 : 5.5;
    vec2 off = p - vec2(knotX, wy + (i == 0 ? 6.0 : 19.0));
    float d = length(off);
    vec3 nk = vec3(off / kr, sqrt(max(1.0 - dot(off, off) / (kr * kr), 0.0)));
    vec3 bead = vec3(0.05, 0.17, 0.72) * (0.2 + 0.9 * clamp(dot(nk, light), 0.0, 1.0)) + vec3(0.6, 0.72, 1.0) * pow(clamp(dot(nk, light), 0.0, 1.0), 22.0) * 0.8;
    over(color, bead, smoothstep(kr + 0.6, kr - 0.6, d));
  }

  // карниз, наконечник, кольца
  float rc = (y - 7.0) / 4.0;
  vec3 metal = vec3(0.04, 0.15, 0.66);
  over(color, metal * (0.25 + 0.75 * sqrt(max(1.0 - rc * rc, 0.0))) + vec3(0.6, 0.72, 1.0) * smoothstep(0.35, 0.0, abs(rc + 0.45)) * 0.55,
       step(PAD - 7.0, x) * smoothstep(1.15, 0.85, abs(rc)));
  vec2 ball = (p - vec2(PAD - 7.0, 7.5)) / 7.0;
  vec3 nb = vec3(ball, sqrt(max(1.0 - dot(ball, ball), 0.0)));
  over(color, metal * (0.25 + clamp(dot(nb, light), 0.0, 1.0)) + vec3(0.7, 0.8, 1.0) * pow(clamp(dot(nb, light), 0.0, 1.0), 20.0),
       smoothstep(1.08, 0.92, length(ball)));
  float rings = floor(foldCount()) + 1.0, gap = (W - PAD - 6.0) / rings;
  float rx = PAD + 6.0 + (clamp(floor((x - PAD - 6.0) / gap), 0.0, rings - 1.0) + 0.5) * gap;
  float ring = abs(length(vec2((x - rx) * 1.7, y - 9.0)) - 7.0);
  over(color, vec3(0.2, 0.34, 0.95) * (0.7 + 0.5 * smoothstep(12.0, 4.0, y)), smoothstep(2.0, 0.8, ring));

  gl_FragColor = color;
}`;

// Движение ткани. Картинка шторы натянута на сетку, а по высоте бегут настоящие волны:
// прокрутка толкает ткань там, где вы её видите, волна расходится вверх и вниз, отражается и тяжело гаснет.
const WARP_VERTEX = `
attribute vec2 place, coord;
attribute float shine;
uniform vec2 size;
varying vec2 uv;
varying float lit;
void main() {
  uv = coord;
  lit = shine;
  gl_Position = vec4(place.x / size.x * 2.0 - 1.0, 1.0 - place.y / size.y * 2.0, 0.0, 1.0);
}`;
const WARP_FRAGMENT = `
precision mediump float;
uniform sampler2D cloth;
varying vec2 uv;
varying float lit;
void main() {
  vec4 c = texture2D(cloth, uv);
  gl_FragColor = vec4(min(c.rgb * lit, vec3(c.a)), c.a);
}`;

function setUpCurtain() {
  const painter = document.createElement("canvas");
  const canvas = document.createElement("canvas");
  const options = { premultipliedAlpha: true, antialias: false };
  const paint = painter.getContext("webgl", options);
  const gl = paint && canvas.getContext("webgl", { ...options, preserveDrawingBuffer: true });
  if (!gl) {   // без WebGL шторы нет, и место под неё не нужно
    document.documentElement.style.setProperty("--curtain", "0px");
    return;
  }
  canvas.className = "curtain";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const COLUMNS = 16, GAP = 20;            // сетка: колонок по ширине и шаг по высоте в пикселях
  const SPEED = 520, DAMPING = 1.9, WEIGHT = 5, PUSH = 1.75, REACH = 14;   // бег волны, затухание, тяжесть, толчок, размах
  let W = 0, H = 0, ratio = 1, rows = 0, u, v, mesh, points, last = scrollY, pushed = 0, clock = 0, running = false;

  function program(context, vertex, fragment) {
    const made = context.createProgram();
    [[context.VERTEX_SHADER, vertex], [context.FRAGMENT_SHADER, fragment]].forEach(([kind, source]) => {
      const shader = context.createShader(kind);
      context.shaderSource(shader, source);
      context.compileShader(shader);
      if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) console.error(context.getShaderInfoLog(shader));
      context.attachShader(made, shader);
    });
    context.linkProgram(made);
    context.useProgram(made);
    return made;
  }

  // первая программа один раз рисует бархат
  const velvet = program(paint, "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }", CURTAIN_SHADER);
  paint.bindBuffer(paint.ARRAY_BUFFER, paint.createBuffer());
  paint.bufferData(paint.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), paint.STATIC_DRAW);
  const corner = paint.getAttribLocation(velvet, "p");
  paint.enableVertexAttribArray(corner);
  paint.vertexAttribPointer(corner, 2, paint.FLOAT, false, 0, 0);

  // фото настоящей шторы: пока оно грузится или если не откроется, рисуется бархат из шейдера
  const photoAt = paint.getUniformLocation(velvet, "photo"), usePhotoAt = paint.getUniformLocation(velvet, "usePhoto");
  let photoReady = false;
  const photo = new Image();
  photo.onload = () => {
    paint.activeTexture(paint.TEXTURE1);
    paint.bindTexture(paint.TEXTURE_2D, paint.createTexture());
    [paint.TEXTURE_WRAP_S, paint.TEXTURE_WRAP_T].forEach(key => paint.texParameteri(paint.TEXTURE_2D, key, paint.CLAMP_TO_EDGE));
    [paint.TEXTURE_MIN_FILTER, paint.TEXTURE_MAG_FILTER].forEach(key => paint.texParameteri(paint.TEXTURE_2D, key, paint.LINEAR));
    paint.texImage2D(paint.TEXTURE_2D, 0, paint.RGBA, paint.RGBA, paint.UNSIGNED_BYTE, photo);
    paint.uniform1i(photoAt, 1);
    photoReady = true;
    if (W) { paintVelvet(); drawAll(); }
  };
  photo.src = "img/shtora.jpg";

  // вторая каждый кадр натягивает эту картинку на колышущуюся сетку
  const warp = program(gl, WARP_VERTEX, WARP_FRAGMENT);
  const sizeAt = gl.getUniformLocation(warp, "size");
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  [["place", 2, 0], ["coord", 2, 8], ["shine", 1, 16]].forEach(([name, count, offset]) => {
    const at = gl.getAttribLocation(warp, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, count, gl.FLOAT, false, 20, offset);
  });
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(key => gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE));
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(key => gl.texParameteri(gl.TEXTURE_2D, key, gl.LINEAR));
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const longest = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), 8000);

  const smooth = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  function wave(field, y) {
    const at = Math.min(rows - 1.001, Math.max(0, y / GAP)), j = Math.floor(at);
    return field[j] + (field[j + 1] - field[j]) * (at - j);
  }

  // Рисуем только видимую часть длинной шторы.
  function draw() {
    const seen = scrollY + $("header").offsetHeight - canvas.offsetTop;
    const first = Math.max(0, Math.floor((seen - 200) / GAP));
    const final = Math.min(rows - 1, Math.ceil((seen + innerHeight + 200) / GAP));
    if (final <= first) return;
    const scale = Math.min(1, Math.max(.35, (W - 33) / 150));       // на узкой шторе (телефон) размах меньше
    const folds = Math.min(4.1, Math.max(2, (W - 18) / 57));
    let n = first * (COLUMNS + 1) * 5;
    for (let j = first; j <= final; j++) {
      const y = Math.min(H, j * GAP);
      const free = smooth((y - 16) / 200);                                  // карниз и кольца неподвижны
      const held = 1 - .8 * Math.exp(-(((y - H * .5) / 80) ** 2));          // в подхвате ткань почти не ходит
      for (let i = 0; i <= COLUMNS; i++) {
        const across = i / COLUMNS, here = y - across * 90;                 // дальние складки отстают
        const reach = free * held * (1 - across) ** .6;                     // у стены ткань закреплена
        const turn = Math.sin(across * folds * 6.2832);
        const offset = scale * REACH * Math.tanh(wave(u, here) / REACH);
        const slope = (wave(u, here + 30) - wave(u, here - 30)) / 60;
        points[n++] = across * W + reach * (offset + turn * slope * 26 * scale);    // складки то расходятся, то сжимаются
        points[n++] = y;
        points[n++] = across;
        points[n++] = y / H;
        points[n++] = 1 + reach * Math.max(-.35, Math.min(.45, slope * 3.2 * Math.cos(across * folds * 6.2832) + offset * .012));   // свет бежит по складкам
      }
    }
    const from = first * (COLUMNS + 1) * 5;
    gl.bufferSubData(gl.ARRAY_BUFFER, from * 4, points.subarray(from, n));
    const top = Math.floor(first * GAP * ratio), bottom = Math.min(canvas.height, Math.ceil(final * GAP * ratio));
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, canvas.height - bottom, canvas.width, bottom - top);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, (final - first) * COLUMNS * 6, gl.UNSIGNED_SHORT, first * COLUMNS * 12);
  }

  // Рисуем бархат один раз и отдаём картинку сетке.
  function paintVelvet() {
    paint.viewport(0, 0, painter.width, painter.height);
    [["W", W], ["H", H], ["ratio", ratio], ["usePhoto", photoReady ? 1 : 0]].forEach(([name, value]) => paint.uniform1f(paint.getUniformLocation(velvet, name), value));
    paint.drawArrays(paint.TRIANGLES, 0, 3);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, painter);
  }

  // Штора тянется от шапки до самого конца страницы.
  function size() {
    const head = $("header").offsetHeight;
    const foot = $("footer");
    const height = Math.max(foot.offsetTop + foot.offsetHeight - head, innerHeight - head - $(".quick").offsetHeight);
    canvas.style.top = head + "px";
    canvas.style.height = height + "px";
    const width = canvas.clientWidth;
    if (width === W && height === H) return;
    W = width;
    H = height;
    ratio = Math.min(devicePixelRatio || 1, 2, longest / height);
    painter.width = canvas.width = Math.round(width * ratio);
    painter.height = canvas.height = Math.round(height * ratio);
    paintVelvet();

    rows = Math.ceil(height / GAP) + 1;
    u = new Float32Array(rows);
    v = new Float32Array(rows);
    points = new Float32Array(rows * (COLUMNS + 1) * 5);
    mesh = new Uint16Array((rows - 1) * COLUMNS * 6);
    for (let j = 0, n = 0; j < rows - 1; j++) {
      for (let i = 0; i < COLUMNS; i++) {
        const a = j * (COLUMNS + 1) + i, b = a + COLUMNS + 1;
        mesh.set([a, b, a + 1, a + 1, b, b + 1], n);
        n += 6;
      }
    }
    gl.bufferData(gl.ARRAY_BUFFER, points.byteLength, gl.DYNAMIC_DRAW);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(sizeAt, width, height);
    gl.disable(gl.SCISSOR_TEST);
    gl.clear(gl.COLOR_BUFFER_BIT);
    drawAll();
  }

  // неподвижная штора целиком
  function drawAll() {
    for (let j = 0, n = 0; j < rows; j++) {
      for (let i = 0; i <= COLUMNS; i++) {
        const y = Math.min(H, j * GAP);
        points.set([i / COLUMNS * W, y, i / COLUMNS, y / H, 1], n);
        n += 5;
      }
    }
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, points);
    gl.disable(gl.SCISSOR_TEST);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, mesh.length, gl.UNSIGNED_SHORT, 0);
  }

  // Один шаг волны (волновое уравнение с затуханием и тяжестью).
  function step(dt) {
    const k = (SPEED / GAP) ** 2;
    for (let j = 1; j < rows; j++) {
      const below = j + 1 < rows ? u[j + 1] : u[j];
      v[j] += dt * (k * (u[j - 1] + below - 2 * u[j]) - DAMPING * v[j] - WEIGHT * u[j]);
    }
    for (let j = 1; j < rows; j++) u[j] += dt * v[j];
  }

  function frame(now) {
    const passed = Math.min(.1, (now - clock) / 1000 || 1 / 60);
    clock = now;
    if (pushed) {
      // толкаем ткань около середины экрана
      const middle = scrollY + innerHeight * .45 - canvas.offsetTop;
      const kick = Math.max(-90, Math.min(90, pushed)) * PUSH;
      for (let j = 1; j < rows; j++) v[j] += kick * Math.exp(-(((j * GAP - middle) / 150) ** 2));
      pushed = 0;
    }
    for (let t = passed; t > 0; t -= 1 / 60) step(Math.min(t, 1 / 60));
    let moving = 0;
    for (let j = 0; j < rows; j++) moving = Math.max(moving, Math.abs(u[j]), Math.abs(v[j]) / 8);
    if (moving > .12) {
      draw();
      requestAnimationFrame(frame);
    } else {
      u.fill(0);
      v.fill(0);
      drawAll();
      running = false;
    }
  }

  addEventListener("scroll", () => {
    const delta = scrollY - last;
    last = scrollY;
    if (calm.matches) return;
    pushed += delta;
    if (!running) { running = true; clock = performance.now(); requestAnimationFrame(frame); }
  }, { passive: true });

  size();
  addEventListener("resize", size);
  new ResizeObserver(size).observe($("main"));
}

function setLanguage(code) {
  lang = code;
  try { localStorage.setItem("jj.lang", code); } catch (e) {}
  const url = new URL(location.href);
  url.searchParams.set("lang", code);
  try { history.replaceState(null, "", url); } catch (e) {}
  applyLanguage();
  const result = $("#result");
  if (result) result.hidden = true;
}

buildFrame();
$$("[data-wa]").forEach(a => { a.href = WA; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-route]").forEach(a => { a.href = ROUTE; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-lang]").forEach(b => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
applyLanguage();
setUpRail();
setUpCurtain();
setUpBooking();
