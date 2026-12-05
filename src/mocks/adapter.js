// Axios adapter that answers the ezaha provider API from in-memory data.
// Turned on by default; set REACT_APP_USE_MOCKS=false to hit a real server.

import * as db from "./data";

const LATENCY = 300;

const msg = (en, ar) => ({ en, ar });

// ---- auth -----------------------------------------------------------------
// The app decodes the access token to read `exp`, so hand out real-looking
// (unsigned) JWTs.
// utf-8 safe, the name can be Arabic
const b64 = (obj) =>
  btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

function makeToken(ttlSeconds) {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    sub: db.provider.id,
    name: db.provider.name.en || db.provider.name,
    role: "PROVIDER",
    iat: now,
    exp: now + ttlSeconds,
  };
  return `${b64({ alg: "HS256", typ: "JWT" })}.${b64(payload)}.demo`;
}

// ---- helpers --------------------------------------------------------------
// Swap every t(en, ar) for the language the app asked for.
function localize(value, lang) {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang));
  if (value && typeof value === "object") {
    if (value.__t) return value[lang] || value.en;
    const out = {};
    Object.keys(value).forEach((k) => {
      out[k] = localize(value[k], lang);
    });
    return out;
  }
  return value;
}

const text = (value) =>
  value && value.__t ? `${value.en} ${value.ar}`.toLowerCase() : String(value ?? "").toLowerCase();

function paginate(list, query) {
  const perPage = Number(query.get("perPage")) || 25;
  const page = Number(query.get("page")) || 1;
  return {
    data: list.slice((page - 1) * perPage, page * perPage),
    pagination: {
      page,
      perPage,
      totalItems: list.length,
      totalPages: Math.max(1, Math.ceil(list.length / perPage)),
    },
  };
}

// "asc" is labelled "Newest" in the sort dropdown
function sortByDate(list, query, field = "createdAt") {
  const oldestFirst = query.get("sort") === "desc";
  return [...list].sort((a, b) => {
    const diff = new Date(a[field]) - new Date(b[field]);
    return oldestFirst ? diff : -diff;
  });
}

// status[], sizes[], fromDate, toDate, searchKey + searchValue
function filterOrders(list, query) {
  const statuses = query.getAll("status[]");
  const sizes = query.getAll("sizes[]");
  const from = query.get("fromDate");
  const to = query.get("toDate");
  const key = query.get("searchKey") || "orderId";
  const value = (query.get("searchValue") || "").trim().toLowerCase();

  return list.filter((order) => {
    if (statuses.length && !statuses.includes(order.status)) return false;
    if (sizes.length && !sizes.includes(order.container.size)) return false;
    if (from && new Date(order.createdAt) < new Date(from)) return false;
    if (to && new Date(order.createdAt) > new Date(`${to}T23:59:59`)) return false;
    if (value) {
      if (key === "orderId" && !String(order.id).includes(value)) return false;
      if (key === "name" && !text(order.user.name).includes(value)) return false;
      if (key === "phoneNumber" && !order.user.phoneNumber.replace(/\s/g, "").includes(value.replace(/\s/g, "")))
        return false;
    }
    return true;
  });
}

const ordersIn = (statuses) => db.orders.filter((o) => statuses.includes(o.status));

const isToday = (iso) => {
  const time = new Date(iso).getTime();
  return time >= db.TODAY && time < db.TODAY + db.DAY;
};

const orderList = (list) => (m, query) => ({
  data: paginate(sortByDate(filterOrders(list(), query), query), query),
});

const findOrder = (id) => db.orders.find((o) => o.id === Number(id));
const findByRequest = (requestId) =>
  db.orders.find((o) => o.requests[0].id === Number(requestId));

function invoice(order) {
  const value = order.amount || 0;
  const vat = Math.round(value * db.VAT * 100) / 100;
  return {
    invoiceValue: value + vat,
    orderRequest: {
      numbersOfContainers: order.numberOfContainers,
      containerSize: order.container.size,
      deliveryDate: order.deliveryDate,
      requestDate: order.createdAt,
    },
    customerDetails: {
      userName: order.user.name,
      phoneNumber: order.user.phoneNumber,
      email: order.user.email,
    },
    invoiceDetails: {
      paymentMethod: order.paymentMethod,
      payCurrency: "SAR",
      transactionDate: order.deliveryDate,
      vatAmount: vat,
      invoiceURL: "#",
    },
  };
}

function ratingSummary() {
  const total = db.reviews.length;
  const positive = db.reviews.filter((r) => r.rate >= 4).length;
  const negative = total - positive;
  const average = total
    ? Math.round((db.reviews.reduce((sum, r) => sum + r.rate, 0) / total) * 10) / 10
    : 0;
  // the card adds the % sign itself
  const pct = (n) => (total ? Math.round((n / total) * 100) : 0);
  return {
    averageRating: average,
    positiveSection: { numberOfReviews: positive, percentage: pct(positive), color: "green", dir: "up" },
    negativeSection: { numberOfReviews: negative, percentage: pct(negative), color: "gray", dir: "down" },
  };
}

// FormData -> plain object, files turned into blob urls so new photos show up
function readForm(form) {
  const out = {};
  form.forEach((value, key) => {
    const v = value instanceof Blob ? URL.createObjectURL(value) : value;
    if (key in out) out[key] = [].concat(out[key], v);
    else out[key] = v;
  });
  return out;
}

// ---- routes ---------------------------------------------------------------
// [method, pattern, handler(match, query, body)] — first match wins.
const routes = [
  ["post", /^\/auth\/admin\/login$/, (m, q, body) =>
    body?.name && body?.password
      ? { data: { data: { access_token: makeToken(3600), refresh_token: makeToken(30 * 86400) } } }
      : { status: 400, data: { message: msg("Name and password are required", "الاسم وكلمة المرور مطلوبة") } }],

  ["post", /^\/auth\/admin\/refresh-token$/, (m, q, body) =>
    body?.refresh_token
      ? { data: { access_token: makeToken(3600) } }
      : { status: 401, data: { message: msg("Session expired", "انتهت الجلسة") } }],

  // containers
  ["get", /^\/containers\/admin\/all$/, () => ({ data: { data: db.containers } })],
  ["get", /^\/containers\/single\/(\d+)$/, (m) => {
    const container = db.containers.find((c) => c.id === Number(m[1]));
    return container
      ? { data: { data: container } }
      : { status: 404, data: { message: msg("Container not found", "الحاوية غير موجودة") } };
  }],
  ["post", /^\/containers$/, (m, q, form) => {
    if (db.containers.some((c) => c.size === form.size))
      return { status: 400, data: { message: msg("You already have this size", "لديك هذا الحجم بالفعل") } };
    const photos = [].concat(form.images || []);
    const container = {
      id: Math.max(0, ...db.containers.map((c) => c.id)) + 1,
      size: form.size,
      size_long: Number(form.size_long),
      size_wide: Number(form.size_wide),
      size_tall: Number(form.size_tall),
      capacity_min: Number(form.capacity_min),
      capacity_max: Number(form.capacity_max),
      availabile_amount: Number(form.availabile_amount),
      createdAt: new Date().toISOString(),
      images: [0, 1, 2].map((i) => ({
        id: db.nextImageId(),
        link: photos[i] || photos[0] || db.containers[0].images[i].link,
      })),
    };
    db.containers.push(container);
    return { status: 201, data: { data: container } };
  }],
  ["put", /^\/containers\/(\d+)$/, (m, q, body) => {
    const container = db.containers.find((c) => c.id === Number(m[1]));
    Object.assign(container, body);
    return { data: { data: container, message: msg("Container updated", "تم تحديث الحاوية") } };
  }],
  ["post", /^\/containers\/(\d+)\/replace-image$/, (m, q, form) => {
    const container = db.containers.find((c) => c.id === Number(m[1]));
    const image = { id: db.nextImageId(), link: form.image };
    const idx = container.images.findIndex((i) => String(i.id) === String(form.oldImageId));
    if (idx >= 0) container.images[idx] = image;
    return { data: { data: image, message: msg("Photo replaced", "تم تغيير الصورة") } };
  }],

  // orders
  ["get", /^\/orders\/provider\/search-orders$/, orderList(() => db.orders)],
  ["get", /^\/orders\/provider\/today$/, orderList(() =>
    db.orders.filter((o) => isToday(o.createdAt) || (o.status === "AWAITING_DELIVERY" && isToday(o.deliveryDate))))],
  ["get", /^\/orders\/provider\/active$/, orderList(() => ordersIn(["AWAITING_DELIVERY", "DELIVERED_ACTIVE"]))],
  ["get", /^\/orders\/provider\/pending$/, orderList(() => ordersIn(["PENDING_PROVIDER_OFFER", "PENDING_USER_PAYMENT"]))],
  ["get", /^\/orders\/provider\/history$/, orderList(() =>
    ordersIn(["COMPLETED", "USER_CANCELLED_ORDER", "USER_REJECTED_OFFER", "PAYMENT_TIMED_OUT", "PROVIDER_REJECTED_REQUEST"]))],
  ["get", /^\/orders\/provider\/pickups$/, orderList(() => ordersIn(["EARLY_PICK_UP_REQUEST", "FINAL_DATE_REACHED"]))],

  ["get", /^\/orders\/provider\/order-details\/(\d+)\/invoice$/, (m) => {
    const order = findOrder(m[1]);
    return order
      ? { data: { data: invoice(order) } }
      : { status: 404, data: { message: msg("Order not found", "الطلب غير موجود") } };
  }],
  ["get", /^\/orders\/provider\/order-details\/(\d+)$/, (m) => {
    const order = findOrder(m[1]);
    return order
      ? { data: { data: order } }
      : { status: 404, data: { message: msg("Order not found", "الطلب غير موجود") } };
  }],

  ["post", /^\/orders\/provider\/send-offer-to-request$/, (m, q, body) => {
    const order = findByRequest(body?.requestId);
    order.status = "PENDING_USER_PAYMENT";
    order.amount = body.price;
    order.requests[0].offer = { price: body.price };
    return { data: { message: msg("Offer sent", "تم إرسال العرض") } };
  }],
  ["put", /^\/orders\/provider\/reject-request$/, (m, q, body) => {
    findByRequest(body?.requestId).status = "PROVIDER_REJECTED_REQUEST";
    return { data: { message: msg("Request rejected", "تم رفض الطلب") } };
  }],
  ["post", /^\/orders\/provider\/set-order-delivered$/, (m, q, body) => {
    const order = findOrder(body?.orderId);
    order.status = "DELIVERED_ACTIVE";
    order.deliveryDate = new Date().toISOString();
    return { data: { message: msg("Order delivered", "تم توصيل الطلب") } };
  }],
  ["post", /^\/orders\/provider\/set-order-completed$/, (m, q, body) => {
    findOrder(body?.orderId).status = "COMPLETED";
    return { data: { message: msg("Order completed", "تم إكمال الطلب") } };
  }],
  ["put", /^\/orders\/provider\/send-pickup-date$/, (m, q, body) => {
    const order = findOrder(body?.orderId);
    order.expairyDate = new Date(`${body.pickupDate}T10:00:00`).toISOString();
    order.status = "DELIVERED_ACTIVE";
    return { data: { message: msg("Pickup date sent to the customer", "تم إرسال موعد الاستلام للعميل") } };
  }],

  // account
  ["get", /^\/admin\/info$/, () => ({ data: { data: db.provider } })],
  ["get", /^\/admin\/reviews$/, (m, q) => {
    const page = paginate(db.reviews, q);
    return { data: { data: { reviews: page.data, statistics: ratingSummary(), pagination: page.pagination } } };
  }],
  ["get", /^\/providers\/wallet$/, (m, q) => ({
    data: {
      ...paginate(sortByDate(db.deposits, q), q),
      totalDepositsAmount: db.deposits.reduce((sum, d) => sum + d.depositedAmount, 0),
    },
  })],
  ["get", /^\/admin\/notifications$/, (m, q) => ({
    data: paginate(sortByDate(db.notifications, q), q),
  })],

  // edit requests: the real API emails a one-time link, the demo just confirms
  ["get", /^\/admin\/update-critical-info$/, () => ({
    data: { message: msg(
      "We sent an edit link to your email. It is valid for 10 minutes.",
      "تم إرسال رابط التعديل إلى بريدك الإلكتروني، صالح لمدة ١٠ دقائق."
    ) },
  })],
  ["get", /^\/admin\/send-forget-password$/, () => ({
    data: { message: msg(
      "We sent a reset link to the email on your account.",
      "تم إرسال رابط إعادة التعيين إلى بريدك الإلكتروني."
    ) },
  })],
  ["post", /^\/admin\/update-critical-info$/, (m, q, body) => {
    if (body?.infoType === "name" && body?.infoData) db.provider.name = body.infoData;
    const done = msg("Your info was updated", "تم تحديث بياناتك");
    return { data: { data: done, message: done } };
  }],
];

function parse(config) {
  const raw = (config.url || "").trim();
  const [path, search = ""] = raw.split("?");
  const query = new URLSearchParams(search);
  Object.entries(config.params || {}).forEach(([k, v]) => query.set(k, v));
  return { path: path.startsWith("/") ? path : `/${path}`, query };
}

function readBody(data) {
  if (typeof FormData !== "undefined" && data instanceof FormData) return readForm(data);
  if (!data || typeof data !== "string") return data;
  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
}

export default function mockAdapter(config) {
  const method = (config.method || "get").toLowerCase();
  const { path, query } = parse(config);
  const lang = (config.headers?.["Accept-Language"] || localStorage.getItem("language") || "en")
    .replace(/"/g, "")
    .startsWith("ar")
    ? "ar"
    : "en";
  const route = routes.find(([m, pattern]) => m === method && pattern.test(path));

  let result;
  try {
    result = route
      ? route[2](path.match(route[1]), query, readBody(config.data))
      : { status: 404, data: { message: msg(`No mock for ${method.toUpperCase()} ${path}`, "غير موجود") } };
  } catch (e) {
    console.error(e);
    result = { status: 500, data: { message: msg("Something went wrong", "حدث خطأ ما") } };
  }

  const response = {
    // deep copy so screens never hold references into the mock db
    data: localize(result.data, lang),
    status: result.status || 200,
    statusText: "OK",
    headers: result.headers || {},
    config,
    request: {},
  };

  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (response.status >= 400) {
        const error = new Error(`Request failed with status code ${response.status}`);
        error.response = response;
        error.config = config;
        reject(error);
      } else {
        resolve(response);
      }
    }, LATENCY)
  );
}
