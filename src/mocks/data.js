// Fake data shaped like the ezaha provider API, so the dashboard can be
// previewed without the backend. Records come from a fixed seed, and dates are
// placed relative to today so the "today" and pickup tabs always have rows.

import yellowContainer from "../assets/pic/yellow-contaner.png";
import containerWave from "../assets/pic/container-with-shadow-and-wave.png";

let seed = 11;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const pick = (list) => list[Math.floor(rand() * list.length)];
const between = (min, max) => Math.round(min + rand() * (max - min));

export const HOUR = 60 * 60 * 1000;
export const DAY = 24 * HOUR;

const today = new Date();
today.setHours(0, 0, 0, 0);
export const TODAY = today.getTime();

// a date `days` from today (negative = past) at a fixed-looking hour
const at = (days, hour = between(8, 20)) =>
  new Date(TODAY + days * DAY + hour * HOUR + between(0, 59) * 60000).toISOString();

// Text the API returns in the language of the Accept-Language header.
// The adapter swaps these for a plain string before responding.
export const t = (en, ar) => ({ __t: true, en, ar });

// hand-picked picsum ids of buildings and streets for the address photos
const buildings = [1031, 1048, 1076, 1078, 405, 1065, 221, 299, 308, 214];
const housePhoto = (n) =>
  `https://picsum.photos/id/${buildings[n % buildings.length]}/800/600`;

export const provider = {
  id: 7,
  name: t("Rawasi Containers", "مؤسسة رواسي للحاويات"),
  email: "ops@rawasi-containers.sa",
  customerSupportNumber: "+966 11 452 8800",
};

export const SIZES = ["TINY", "SMALL", "MEDIUM", "LARGE"];

let imageId = 1;
const images = () =>
  [yellowContainer, containerWave, yellowContainer].map((link) => ({
    id: imageId++,
    link,
  }));

// SMALL is left out on purpose so "Add container" has a size to offer
export const containers = [
  {
    id: 1,
    size: "TINY",
    size_long: 300,
    size_wide: 170,
    size_tall: 110,
    capacity_min: 800,
    capacity_max: 1500,
    availabile_amount: 14,
    createdAt: at(-190, 10),
    images: images(),
  },
  {
    id: 2,
    size: "MEDIUM",
    size_long: 600,
    size_wide: 240,
    size_tall: 140,
    capacity_min: 2500,
    capacity_max: 4000,
    availabile_amount: 9,
    createdAt: at(-176, 12),
    images: images(),
  },
  {
    id: 3,
    size: "LARGE",
    size_long: 700,
    size_wide: 240,
    size_tall: 200,
    capacity_min: 4000,
    capacity_max: 7000,
    availabile_amount: 5,
    createdAt: at(-120, 9),
    images: images(),
  },
];

export const nextImageId = () => imageId++;

const areas = [
  t("Al Olaya", "العليا"),
  t("Al Malqa", "الملقا"),
  t("Hittin", "حطين"),
  t("Al Narjis", "النرجس"),
  t("Al Yasmin", "الياسمين"),
  t("Al Sahafa", "الصحافة"),
  t("Al Rawdah", "الروضة"),
  t("Qurtubah", "قرطبة"),
  t("Al Aqiq", "العقيق"),
  t("An Nakheel", "النخيل"),
];

const streets = [
  t("King Fahd Road", "طريق الملك فهد"),
  t("Prince Turki Street", "شارع الأمير تركي"),
  t("Anas Ibn Malik Road", "طريق أنس بن مالك"),
  t("Al Takhassusi Street", "شارع التخصصي"),
  t("Abu Bakr Road", "طريق أبو بكر الصديق"),
  t("Al Imam Saud Road", "طريق الإمام سعود"),
  t("Uthman Ibn Affan Road", "طريق عثمان بن عفان"),
];

const landmarks = [
  t("Next to Panda supermarket", "بجوار بنده"),
  t("Behind the mosque", "خلف المسجد"),
  t("Opposite the park", "مقابل الحديقة"),
  t("Near the school gate", "قرب بوابة المدرسة"),
  null,
];

const customers = [
  ["Abdullah Al Qahtani", "عبدالله القحطاني"],
  ["Faisal Al Otaibi", "فيصل العتيبي"],
  ["Nora Al Shehri", "نورة الشهري"],
  ["Khalid Al Harbi", "خالد الحربي"],
  ["Sara Al Dosari", "سارة الدوسري"],
  ["Turki Al Mutairi", "تركي المطيري"],
  ["Reem Al Zahrani", "ريم الزهراني"],
  ["Majed Al Ghamdi", "ماجد الغامدي"],
  ["Hessa Al Subaie", "حصة السبيعي"],
  ["Omar Al Shammari", "عمر الشمري"],
  ["Lama Al Anazi", "لمى العنزي"],
  ["Saud Al Rashid", "سعود الراشد"],
].map(([en, ar], i) => ({
  id: 100 + i,
  name: t(en, ar),
  phoneNumber: `+9665${between(0, 9)}${String(between(1000000, 9999999))}`,
  email: `${en.split(" ")[0].toLowerCase()}.${en.split(" ").pop().toLowerCase()}@mail.com`,
}));

const purposes = ["RUBBLE_WASTE", "HOUSE_WASTE", "RESTAURANT_WASTE", "LIGHT_WASTE"];

// price per container per rental, roughly by size
const basePrice = { TINY: 350, SMALL: 450, MEDIUM: 650, LARGE: 900 };

// [status, how many, days ago the order was created (range)]
const plan = [
  ["PENDING_PROVIDER_OFFER", 7, [0, 2]],
  ["PENDING_USER_PAYMENT", 5, [0, 3]],
  ["AWAITING_DELIVERY", 6, [0, 3]],
  ["DELIVERED_ACTIVE", 9, [2, 9]],
  ["EARLY_PICK_UP_REQUEST", 3, [3, 8]],
  ["FINAL_DATE_REACHED", 4, [7, 12]],
  ["COMPLETED", 24, [12, 160]],
  ["USER_CANCELLED_ORDER", 4, [5, 120]],
  ["USER_REJECTED_OFFER", 3, [5, 90]],
  ["PAYMENT_TIMED_OUT", 2, [10, 100]],
  ["PROVIDER_REJECTED_REQUEST", 2, [10, 140]],
];

const withOffer = [
  "PENDING_USER_PAYMENT",
  "AWAITING_DELIVERY",
  "DELIVERED_ACTIVE",
  "EARLY_PICK_UP_REQUEST",
  "FINAL_DATE_REACHED",
  "COMPLETED",
  "USER_REJECTED_OFFER",
  "PAYMENT_TIMED_OUT",
];

export const PAID = [
  "AWAITING_DELIVERY",
  "DELIVERED_ACTIVE",
  "EARLY_PICK_UP_REQUEST",
  "FINAL_DATE_REACHED",
  "COMPLETED",
];

function makeOrder(status, daysAgo, n) {
  const id = 2300 + n;
  const container = pick(containers);
  const numberOfContainers = between(1, 3);
  const created = -daysAgo;
  // a few of the newest orders land on today so the "today" tab has rows
  const createdAt = at(created, created === 0 ? between(7, 11) : undefined);
  const deliveryDate = at(created + between(1, 2), 9);
  const rentalDays = between(5, 10);
  let expairyDate = at(created + rentalDays, 18);

  if (status === "FINAL_DATE_REACHED") expairyDate = at(0, 18);
  if (status === "EARLY_PICK_UP_REQUEST") expairyDate = at(between(1, 4), 18);

  const price =
    basePrice[container.size] * numberOfContainers + between(0, 6) * 25;
  const area = pick(areas);

  return {
    id,
    createdAt,
    deliveryDate,
    expairyDate,
    status,
    purpose: pick(purposes),
    numberOfContainers,
    container: { id: container.id, size: container.size },
    amount: withOffer.includes(status) ? price : null,
    user: pick(customers),
    address: {
      area: { name: area },
      streetName: pick(streets),
      floor: rand() > 0.4 ? t(`Building ${between(2, 60)}`, `مبنى ${between(2, 60)}`) : null,
      landmark: pick(landmarks),
      image: { link: housePhoto(n) },
    },
    requests: [
      {
        id: 9000 + n,
        orderId: id,
        offer: withOffer.includes(status) ? { price } : null,
      },
    ],
  };
}

export const orders = [];
plan.forEach(([status, count, [from, to]]) => {
  for (let i = 0; i < count; i++) {
    orders.push(makeOrder(status, between(from, to), orders.length));
  }
});

// make sure the first rows of the "today" tab exist whatever the seed gives
["PENDING_PROVIDER_OFFER", "PENDING_PROVIDER_OFFER", "AWAITING_DELIVERY"].forEach(
  (status, i) => {
    const order = orders.find((o) => o.status === status && !o.__today);
    order.createdAt = at(0, 8 + i);
    order.deliveryDate = at(1, 9);
    order.__today = true;
  }
);
orders.forEach((o) => delete o.__today);

// number orders in the order they came in, like real auto-increment ids
orders.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
orders.forEach((o, i) => {
  o.id = 2300 + i;
  o.requests[0].id = 9000 + i;
  o.requests[0].orderId = o.id;
});

export const VAT = 0.15;

export const methods = ["Mada", "Visa", "Apple Pay", "Mastercard"];
orders.forEach((o) => {
  o.paymentMethod = pick(methods);
});

// money paid out to the provider's bank account, roughly every two weeks
export const deposits = [];
for (let i = 0; i < 14; i++) {
  deposits.push({
    id: 500 + i,
    depositedAmount: between(18, 64) * 125,
    createdAt: at(-(3 + i * 14 + between(0, 3)), 11),
  });
}

const reviewTexts = [
  ["Container arrived on time and the driver was very polite.", "وصلت الحاوية في الوقت والسائق محترم جداً."],
  ["Clean container and quick pickup. Will order again.", "حاوية نظيفة واستلام سريع، سأطلب مرة أخرى."],
  ["Good price for the size, delivery was a bit late.", "سعر مناسب للحجم لكن التوصيل تأخر قليلاً."],
  ["Excellent service from order to pickup.", "خدمة ممتازة من الطلب حتى الاستلام."],
  ["They placed it exactly where I asked, thank you.", "وضعوا الحاوية في المكان المطلوب بالضبط، شكراً."],
  ["Pickup took two extra days.", "الاستلام تأخر يومين."],
  ["Professional team and fair price.", "فريق محترف وسعر عادل."],
  ["The container was smaller than I expected.", "الحاوية أصغر مما توقعت."],
];

export const reviews = orders
  .filter((o) => o.status === "COMPLETED")
  .slice(0, 16)
  .map((order, i) => {
    const [en, ar] = reviewTexts[i % reviewTexts.length];
    const rate = /late|extra|smaller/.test(en) ? 3 : between(4, 5);
    return { id: 700 + i, rate, review: t(en, ar), order };
  });

const note = (id, days, hour, en, ar, orderId, sender) => ({
  id,
  createdAt: at(days, hour),
  orderId,
  senderUserName: sender,
  enTitle: en[0],
  enBody: en[1],
  arTitle: ar[0],
  arBody: ar[1],
});

const byStatus = (status, i = 0) =>
  orders.filter((o) => o.status === status)[i];

const nameOf = (order) => order?.user?.name?.en;

export const notifications = [
  note(1, 0, 9, ["New container request", `New request for ${byStatus("PENDING_PROVIDER_OFFER").numberOfContainers} container(s) in ${byStatus("PENDING_PROVIDER_OFFER").address.area.name.en}.`], ["طلب حاوية جديد", `طلب جديد في ${byStatus("PENDING_PROVIDER_OFFER").address.area.name.ar}.`], byStatus("PENDING_PROVIDER_OFFER").id, nameOf(byStatus("PENDING_PROVIDER_OFFER"))),
  note(2, 0, 8, ["Payment received successfully", "The customer paid for the order, schedule the delivery."], ["تم استلام الدفع بنجاح", "قام العميل بالدفع، يرجى جدولة التوصيل."], byStatus("AWAITING_DELIVERY").id, null),
  note(3, -1, 17, ["Early pickup requested", "The customer finished early and asked for a pickup."], ["طلب استلام مبكر", "انتهى العميل مبكراً وطلب استلام الحاوية."], byStatus("EARLY_PICK_UP_REQUEST").id, nameOf(byStatus("EARLY_PICK_UP_REQUEST"))),
  note(4, -1, 12, ["Order canceled by the customer", "The customer canceled the order before payment."], ["تم إلغاء الطلب من العميل", "قام العميل بإلغاء الطلب قبل الدفع."], byStatus("USER_CANCELLED_ORDER").id, nameOf(byStatus("USER_CANCELLED_ORDER"))),
  note(5, -2, 10, ["Rental period ended", "The rental reached its final date, pick up the container."], ["انتهت مدة الإيجار", "وصل الإيجار إلى تاريخه النهائي، يرجى استلام الحاوية."], byStatus("FINAL_DATE_REACHED").id, null),
  note(6, -3, 15, ["Deposit sent successfully", `SAR ${deposits[0].depositedAmount.toLocaleString("en")} was transferred to your bank account.`], ["تم إرسال الإيداع بنجاح", "تم تحويل المبلغ إلى حسابك البنكي."], null, null),
  note(7, -4, 11, ["Offer rejected", "The customer rejected your offer."], ["تم رفض العرض", "قام العميل برفض عرضك."], byStatus("USER_REJECTED_OFFER").id, nameOf(byStatus("USER_REJECTED_OFFER"))),
  note(8, -6, 13, ["Order completed successfully", "The container was picked up and the order is closed."], ["تم إكمال الطلب بنجاح", "تم استلام الحاوية وإغلاق الطلب."], byStatus("COMPLETED").id, null),
  note(9, -8, 9, ["New review", "A customer rated your service 5 stars."], ["تقييم جديد", "قام عميل بتقييم خدمتك بخمس نجوم."], byStatus("COMPLETED", 1).id, nameOf(byStatus("COMPLETED", 1))),
  note(10, -12, 16, ["Deposit sent successfully", `SAR ${deposits[1].depositedAmount.toLocaleString("en")} was transferred to your bank account.`], ["تم إرسال الإيداع بنجاح", "تم تحويل المبلغ إلى حسابك البنكي."], null, null),
];
