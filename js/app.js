const CART_KEY = "crumbcloud_cart_v5",
  ORDER_KEY = "crumbcloud_orders_v5",
  STOCK_KEY = "crumbcloud_stock_v1";
const defaultStock = () =>
  Object.fromEntries(products.map((p, i) => [p.name, i === 2 ? 12 : 10]));
function getStock() {
  try {
    return {
      ...defaultStock(),
      ...JSON.parse(localStorage.getItem(STOCK_KEY) || "{}"),
    };
  } catch (e) {
    return defaultStock();
  }
}
function saveStock(x) {
  localStorage.setItem(STOCK_KEY, JSON.stringify(x));
}
const WHATSAPP = "https://wa.me/qr/N3WJWWKEIRDNB1";
const INSTAGRAM = "https://www.instagram.com/crmbncld?stkn=b3Z4eDViaGE0Mm9o";
const TIKTOK = "https://www.tiktok.com/@crmbncld?_r=1&_t=ZS-99dbDwufstb";
const assetPath = (file) => "../images/cakes/" + file;
const products = [
  {
    name: "Hokkaido Lychee Cake",
    price: 15,
    cat: "fruity",
    cls: "lychee",
    icon: "🍓",
    image: "Hokaido Lychee Cake.jpg",
    tag: "FRESH FAVOURITE",
    rating: 4.9,
    desc: "Soft and creamy cake with Hokkaido-style cream and refreshing lychee flavour.",
  },
  {
    name: "Matcha Dubai Cake",
    price: 18,
    cat: "matcha",
    cls: "matcha",
    icon: "🍵",
    image: "Matcha Dubai Cake.jpg",
    tag: "TRENDING",
    rating: 4.9,
    desc: "Earthy matcha with creamy filling and a Dubai chocolate-inspired element.",
  },
  {
    name: "Callebaut Chocolate Cake",
    price: 20,
    cat: "chocolate",
    cls: "choco",
    icon: "🍫",
    image: "Callebaut Chocolate Cake.jpg",
    tag: "BEST SELLER",
    rating: 5.0,
    desc: "Rich chocolate cake made with premium Callebaut chocolate.",
  },
  {
    name: "Pistachio Cream Cheesecake",
    price: 17,
    cat: "cheesecake",
    cls: "pista",
    icon: "💚",
    image: "Pistachio Cream Cheese Cake.jpg",
    tag: "CREAMY PICK",
    rating: 4.8,
    desc: "Creamy cheesecake paired with smooth, nutty pistachio cream.",
  },
  {
    name: "Tira Mis U",
    price: 15,
    cat: "chocolate",
    cls: "tira",
    icon: "☕",
    image: "Tira Mis U.jpg",
    tag: "CLASSIC TWIST",
    rating: 4.8,
    desc: "Coffee, creamy mascarpone-style layers and soft cake in a playful tiramisu-inspired dessert.",
  },
  {
    name: "Strawberry Short Cake",
    price: 13,
    cat: "fruity",
    cls: "strawberry",
    icon: "🍓",
    image: "Strawberry Short Cake.jpg",
    tag: "NEW ARRIVAL",
    rating: 4.9,
    newArrival: true,
    desc: "Light, soft short cake layered with cream and sweet strawberry flavour.",
  },
];
const statuses = [
  "New",
  "Confirmed",
  "Preparing",
  "Ready for Collection",
  "Completed",
  "Cancelled",
];
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[c],
  );
const money = (n) =>
  "RM" +
  Number(n || 0)
    .toFixed(2)
    .replace(".00", "");
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const saveCart = (c) => {
  localStorage.setItem(CART_KEY, JSON.stringify(c));
  updateCount();
  renderCartMini();
};
const getOrders = () => {
  try {
    const orders = JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
    let changed = false;
    orders.forEach((o) => {
      if (!o.trackingNumber) {
        o.trackingNumber =
          "TRK-" + Math.floor(10000000 + Math.random() * 90000000);
        changed = true;
      }
    });
    if (changed) localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
    return orders;
  } catch (e) {
    return [];
  }
};
const saveOrders = (o) => localStorage.setItem(ORDER_KEY, JSON.stringify(o));
function updateCount() {
  document
    .querySelectorAll(".cartcount")
    .forEach((x) => (x.textContent = getCart().reduce((a, i) => a + i.qty, 0)));
}
function header() {
  return `<header><nav class="nav"><a class="brand" href="index.html" aria-label="Crumb & Cloud Bakehouse home"><span class="brand-main">Crumb & Cloud</span><span class="brand-sub">BAKEHOUSE</span></a><button class="toggle" aria-label="Open menu" aria-expanded="false">☰</button><div class="links"><a href="index.html">Home</a><a href="menu.html">Menu</a><a href="order.html">How to Order</a><a href="track.html">Track Order</a><a href="promotions.html">Promotions</a><a href="about.html">About</a><a href="contact.html">Contact</a><a class="cart-btn" href="order.html#cart">Cart <span class="cartcount">0</span></a></div></nav></header>`;
}
function footer() {
  return `<footer><img class="footer-logo" src="../images/logo/logo.jpeg" alt="Crumb & Cloud"><div class="footer-links"><a href="index.html">Home</a><a href="menu.html">Menu</a><a href="order.html">Order</a><a href="track.html">Track Order</a><a href="promotions.html">Promotions</a><a href="about.html">About</a><a href="contact.html">Contact</a></div><div class="social-links"><a href="${INSTAGRAM}" target="_blank" rel="noreferrer">Instagram</a><a href="${TIKTOK}" target="_blank" rel="noreferrer">TikTok</a><a href="${WHATSAPP}" target="_blank" rel="noreferrer">WhatsApp</a></div><div class="small">© 2026 Crumb & Cloud Bakehouse • Online Pre-Order & Walk-in Welcome</div></footer>`;
}
function shell(content, title = "Crumb & Cloud Bakehouse") {
  document.body.innerHTML = header() + content + footer();
  document.title = title;
  wireGlobal();
  updateCount();
  renderCartMini();
}
function wireGlobal() {
  const t = document.querySelector(".toggle");
  if (t)
    t.onclick = () => document.querySelector(".links").classList.toggle("open");
  document.querySelectorAll("a").forEach((a) => {
    const href = a.getAttribute("href");
    if (
      href &&
      /\.html/.test(href) &&
      !href.startsWith("#") &&
      !a.target &&
      !a.classList.contains("cart-btn")
    )
      a.addEventListener("click", () =>
        document.body.classList.add("page-leaving"),
      );
  });
}
function productCard(p) {
  const stock = getStock()[p.name] ?? 10;
  const sold = stock <= 0;
  return `<article class="cake ${sold ? "sold-out" : ""}"><div class="art ${p.cls}"><img class="product-photo" src="${assetPath(p.image)}" alt="${esc(p.name)}" loading="lazy"></div><div class="cake-body"><div class="tag-row"><span class="tag">${p.tag}</span><span class="rating">★ ${p.rating}</span></div><h3>${p.name}</h3><p>${p.desc}</p><div class="cake-row"><b class="price">${money(p.price)}</b><span class="small-label">${sold ? "Sold out" : stock + " available"}</span></div><div class="custom"><label>CAKE ARRANGEMENT</label><select class="arrangement" ${sold ? "disabled" : ""}><option>Standard</option><option>Birthday arrangement</option><option>Add cake message</option><option>Celebration arrangement</option></select><label>OCCASION</label><select class="occasion" ${sold ? "disabled" : ""}><option>Just Because</option><option>Birthday</option><option>Graduation</option><option>Anniversary</option><option>Celebration</option></select><label>CAKE MESSAGE (OPTIONAL)</label><input class="message" placeholder="e.g. Happy Birthday!" ${sold ? "disabled" : ""}><label>QUANTITY</label><input class="quantity" type="number" min="1" max="${Math.max(1, stock)}" value="1" ${sold ? "disabled" : ""}><button class="btn ${sold ? "outline" : "primary"} full" data-add="${products.indexOf(p)}" ${sold ? "disabled" : ""}>${sold ? "Sold Out" : "Add to Cart"}</button></div></div></article>`;
}
function renderProducts(filter = "all", query = "") {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const q = query.trim().toLowerCase();
  const list = products.filter(
    (p) =>
      (filter === "all" ||
        (filter === "new" ? p.newArrival : p.cat === filter)) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)),
  );
  grid.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<div class="empty wide"><div class="big">🔎</div><h2>No cakes found</h2><p>Try another search or category.</p></div>`;
  grid.querySelectorAll(".custom").forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "custom-toggle";
    b.textContent = "Customise your cake";
    b.setAttribute("aria-expanded", "false");
    c.parentNode.insertBefore(b, c);
    c.classList.add("collapsed");
    b.onclick = () => {
      const open = c.classList.toggle("open");
      c.classList.toggle("collapsed", !open);
      b.textContent = open ? "Hide customisation" : "Customise your cake";
      b.setAttribute("aria-expanded", open ? "true" : "false");
    };
  });
  grid.querySelectorAll("[data-add]").forEach(
    (btn) =>
      (btn.onclick = () => {
        const p = products[+btn.dataset.add],
          card = btn.closest(".cake"),
          qty = Math.max(1, +card.querySelector(".quantity").value || 1),
          arrangement = card.querySelector(".arrangement").value,
          occasion = card.querySelector(".occasion").value,
          message = card.querySelector(".message").value.trim(),
          key = p.name + "|" + arrangement + "|" + occasion + "|" + message;
        const c = getCart(),
          old = c.find((x) => x.key === key),
          stock = getStock()[p.name] ?? 10,
          current = c
            .filter((x) => x.name === p.name)
            .reduce((n, x) => n + x.qty, 0);
        if (current + qty > stock) {
          showToast(`Only ${stock - current} ${p.name} available`);
          return;
        }
        old
          ? (old.qty += qty)
          : c.push({
              key,
              name: p.name,
              price: p.price,
              qty,
              size: arrangement,
              occasion,
              message,
              icon: p.icon,
            });
        saveCart(c);
        btn.classList.add("added");
        btn.textContent = "✓ Added to Cart";
        showToast(`${p.name} added to your cart`);
        setTimeout(() => {
          btn.classList.remove("added");
          btn.textContent = "Add to Cart";
        }, 1000);
      }),
  );
}
function renderCartMini() {
  const el = document.getElementById("miniCart");
  if (!el) return;
  const c = getCart();
  el.innerHTML = c.length
    ? c
        .map(
          (i) =>
            `<div class="mini-line"><span>${esc(i.name)} × ${i.qty}</span><b>${money(i.price * i.qty)}</b></div>`,
        )
        .join("")
    : "<p>Your cart is empty.</p>";
}
function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toast);
  window.__toast = setTimeout(() => t.classList.remove("show"), 1800);
}
function totals(c, delivery = "Pick-up", promo = "") {
  const subtotal = c.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promo.toUpperCase() === "WELCOME2" && subtotal > 0 ? 2 : 0;
  const deliveryFee =
    delivery === "Local / campus delivery"
      ? 2
      : delivery === "Nearby delivery"
        ? 5
        : 0;
  return {
    subtotal,
    discount,
    deliveryFee,
    total: Math.max(0, subtotal - discount + deliveryFee),
  };
}
function renderOrderCart() {
  const box = document.getElementById("cartItems");
  if (!box) return;
  const c = getCart();
  if (!c.length) {
    box.innerHTML =
      '<div class="empty"><div class="big">🛒</div><h2>Your cart is empty</h2><p>Choose a cake from our digital menu first.</p><a class="btn primary" href="menu.html">Browse Menu</a></div>';
    return;
  }
  box.innerHTML =
    `<div class="eyebrow">YOUR SELECTED CAKES</div><h2 style="font-size:38px;margin:5px 0 10px">Review your cart</h2>` +
    c
      .map(
        (i, k) =>
          `<div class="cart-item"><div class="thumb ${products.find((p) => p.name === i.name)?.cls || "lychee"}"><img class="cart-photo" src="${assetPath(products.find((p) => p.name === i.name)?.image || "Hokaido Lychee Cake.jpg")}" alt="${esc(i.name)}" loading="lazy"></div><div><h3>${esc(i.name)}</h3><p>${esc(i.size)} • ${esc(i.occasion || "Just Because")}${i.message ? " • “" + esc(i.message) + "”" : ""} • ${money(i.price)} each</p><div class="qty"><button data-minus="${k}">−</button><b>${i.qty}</b><button data-plus="${k}">+</button><button class="remove" data-remove="${k}">Remove</button></div></div><strong>${money(i.price * i.qty)}</strong></div>`,
      )
      .join("");
  box.querySelectorAll("[data-plus]").forEach(
    (b) =>
      (b.onclick = () => {
        c[+b.dataset.plus].qty++;
        saveCart(c);
        renderOrderCart();
        renderOrderSummary();
      }),
  );
  box.querySelectorAll("[data-minus]").forEach(
    (b) =>
      (b.onclick = () => {
        const idx = +b.dataset.minus;
        c[idx].qty--;
        if (c[idx].qty < 1) c.splice(idx, 1);
        saveCart(c);
        renderOrderCart();
        renderOrderSummary();
      }),
  );
  box.querySelectorAll("[data-remove]").forEach(
    (b) =>
      (b.onclick = () => {
        c.splice(+b.dataset.remove, 1);
        saveCart(c);
        renderOrderCart();
        renderOrderSummary();
        showToast("Item removed from cart");
      }),
  );
}
function renderOrderSummary() {
  const s = document.getElementById("cartSummary");
  if (!s) return;
  const c = getCart(),
    method =
      document.querySelector('input[name="method"]:checked')?.value ||
      "Pick-up",
    promo = document.getElementById("promo")?.value || "";
  const t = totals(c, method, promo);
  s.innerHTML = `<div class="sum"><span>Subtotal</span><span>${money(t.subtotal)}</span></div><div class="sum"><span>Discount</span><span>-${money(t.discount)}</span></div><div class="sum"><span>Delivery</span><span>${t.deliveryFee ? money(t.deliveryFee) : "FREE"}</span></div><div class="sum total"><span>Total</span><span>${money(t.total)}</span></div>`;
  const final = document.getElementById("finalTotal");
  if (final) final.textContent = money(t.total);
}
function orderForm() {
  const form = document.getElementById("orderForm");
  if (!form) return;
  const params = new URLSearchParams(location.search);
  const promoFromUrl = params.get("promo");
  if (promoFromUrl && document.getElementById("promo")) {
    document.getElementById("promo").value = promoFromUrl.toUpperCase();
    document.getElementById("promoMsg").textContent =
      promoFromUrl.toUpperCase() === "WELCOME2"
        ? "✓ WELCOME2 applied — RM2 off!"
        : "";
  }
  const occasionFromUrl = params.get("occasion");
  if (occasionFromUrl && document.getElementById("occasion")) {
    document.getElementById("occasion").value = occasionFromUrl;
  }
  const date = document.getElementById("date");
  if (date) date.min = new Date().toISOString().split("T")[0];
  document.querySelectorAll('input[name="method"]').forEach(
    (r) =>
      (r.onchange = () => {
        const loc = document.getElementById("location");
        loc.placeholder =
          r.value === "Walk-in"
            ? "Visit point / shop location"
            : "Enter collection or delivery location";
        renderOrderSummary();
      }),
  );
  document.getElementById("applyPromo")?.addEventListener("click", () => {
    const p = document.getElementById("promo").value.trim().toUpperCase();
    document.getElementById("promoMsg").textContent =
      p === "WELCOME2"
        ? "✓ WELCOME2 applied — RM2 off!"
        : p
          ? "Promo code not recognised."
          : "Enter a promo code.";
    renderOrderSummary();
  });
  form.onsubmit = (e) => {
    e.preventDefault();
    const c = getCart();
    if (!c.length) {
      alert("Please add at least one cake to your cart first.");
      location.href = "menu.html";
      return;
    }
    const method = document.querySelector(
        'input[name="method"]:checked',
      )?.value,
      payment = document.querySelector('input[name="payment"]:checked')?.value;
    const d = {
      name: document.getElementById("name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      email: document.getElementById("email").value.trim(),
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      method,
      payment,
      location: document.getElementById("location").value.trim(),
      notes: document.getElementById("notes").value.trim(),
      promo: document.getElementById("promo").value.trim().toUpperCase(),
      items: c,
      ...totals(c, method, document.getElementById("promo").value),
    };
    showReview(d);
  };
}
function showReview(d) {
  const box = document.getElementById("confirmation");
  box.classList.add("show");
  box.innerHTML = `<div class="eyebrow">FINAL CHECK</div><h3>Recheck your order</h3>${[
    ["Customer", d.name],
    ["Phone", d.phone],
    ["Cakes", d.items.map((i) => i.name + " × " + i.qty).join(", ")],
    ["Date & time", d.date + " • " + d.time],
    ["Fulfilment", d.method],
    ["Location", d.location],
    ["Payment", d.payment],
    ["Subtotal", money(d.subtotal)],
    ["Discount", d.discount ? "-" + money(d.discount) : "RM0"],
    ["Delivery", d.deliveryFee ? money(d.deliveryFee) : "FREE"],
    ["Total", money(d.total)],
  ]
    .map(
      (x) =>
        `<div class="confirm-line"><span>${x[0]}</span><b>${esc(x[1])}</b></div>`,
    )
    .join(
      "",
    )}${d.notes ? `<div class="confirm-line"><span>Notes</span><b>${esc(d.notes)}</b></div>` : ""}<div class="notice"><b>Prototype payment:</b> payment selection demonstrates the intended checkout flow. No real payment is processed.</div><div class="confirm-actions"><button class="btn primary" id="finalConfirm">Confirm Order</button><button class="btn outline" id="editOrder">Edit Details</button></div>`;
  document.getElementById("finalConfirm").onclick = () => {
    const orders = getOrders(),
      order = {
        ...d,
        id: "CC-" + Math.floor(100000 + Math.random() * 900000),
        trackingNumber: "TRK-" + Math.floor(10000000 + Math.random() * 90000000),
        created: new Date().toLocaleString(),
        createdISO: new Date().toISOString(),
        status: "New",
        updated: new Date().toISOString(),
      };
    orders.unshift(order);
    saveOrders(orders);
    localStorage.removeItem(CART_KEY);
    updateCount();
    document.getElementById("orderForm").reset();
    box.classList.remove("show");
    const success = document.getElementById("success");
    success.classList.remove("hidden");
    const wa = WHATSAPP
      ? "https://wa.me/" +
        WHATSAPP +
        "?text=" +
        encodeURIComponent(
          `Hi Crumb & Cloud! I would like to ask about my order ${order.id}.`,
        )
      : "https://wa.me/";
    success.innerHTML = `<div class="check">✓</div><div class="eyebrow">ORDER CONFIRMED</div><h2 style="font-size:50px">Thank you, <span class="script">sweetie!</span></h2><p>Your order has been recorded successfully. Keep these details for your records.</p><div class="order-identifiers"><div><span>ORDER ID</span><b>${esc(order.id)}</b></div><div><span>TRACKING NUMBER</span><b>${esc(order.trackingNumber)}</b></div></div><div class="details"><b>${order.items.map((i) => esc(i.name) + " × " + i.qty).join(", ")}</b><br>${esc(order.date)} • ${esc(order.time)} • ${esc(order.method)}<br>Payment: ${esc(order.payment)}<br>Total: <b>${money(order.total)}</b></div><div class="tracking-note"><b>Important:</b> Use your <b>Order ID</b> or <b>Tracking Number</b> on the Track Order page to check your status.</div><div class="buttons"><a class="btn primary" href="track.html?id=${encodeURIComponent(order.id)}">Track Order</a><button class="btn outline" type="button" id="printReceipt">Print / Save Receipt</button><a class="btn outline" href="${wa}" target="_blank">WhatsApp Support</a></div>`;
    document.getElementById("printReceipt").onclick = () => printOrderReceipt(order);
    renderOrderCart();
    renderOrderSummary();
    success.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast("Order confirmed successfully!");
  };
  document.getElementById("editOrder").onclick = () =>
    box.classList.remove("show");
  box.scrollIntoView({ behavior: "smooth", block: "center" });
}
function printOrderReceipt(order) {
  const w = window.open("", "_blank", "width=720,height=820");
  if (!w) {
    alert("Please allow pop-ups to print or save your receipt.");
    return;
  }
  const items = order.items
    .map((i) => `<tr><td>${esc(i.name)}</td><td>${i.qty}</td><td>${money(i.price)}</td><td>${money(i.price * i.qty)}</td></tr>`)
    .join("");
  w.document.write(`<!doctype html><html><head><title>Receipt ${esc(order.id)}</title><style>body{font-family:Arial,sans-serif;color:#432a24;max-width:680px;margin:40px auto;padding:0 24px}h1{font-family:Georgia,serif;font-size:36px;margin:0}p{color:#6f554c}header{border-bottom:2px solid #e4d3ce;padding-bottom:18px;margin-bottom:22px}.ids{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0}.id{background:#fdebed;padding:14px;border-radius:10px}.id span{display:block;font-size:10px;letter-spacing:2px;font-weight:bold;margin-bottom:5px}.id b{font-size:17px}table{width:100%;border-collapse:collapse;margin:22px 0}th,td{text-align:left;padding:10px 6px;border-bottom:1px solid #eee}th{font-size:11px;text-transform:uppercase;letter-spacing:1px}.total{display:flex;justify-content:space-between;font-size:20px;font-weight:bold;border-top:2px solid #633f34;padding-top:14px}.foot{margin-top:35px;text-align:center;font-size:12px;color:#806a62}@media print{body{margin:20px auto}}</style></head><body><header><h1>Crumb &amp; Cloud</h1><p>BAKEHOUSE • A Little Slice of Happiness</p></header><div class="ids"><div class="id"><span>ORDER ID</span><b>${esc(order.id)}</b></div><div class="id"><span>TRACKING NUMBER</span><b>${esc(order.trackingNumber || "Not available")}</b></div></div><p><b>Customer:</b> ${esc(order.name)}<br><b>Phone:</b> ${esc(order.phone)}<br><b>Date &amp; Time:</b> ${esc(order.date)} • ${esc(order.time)}<br><b>Arrangement:</b> ${esc(order.method)}<br><b>Location:</b> ${esc(order.location)}<br><b>Payment:</b> ${esc(order.payment)}</p><table><thead><tr><th>Cake</th><th>Qty</th><th>Unit</th><th>Amount</th></tr></thead><tbody>${items}</tbody></table><div><p>Subtotal: ${money(order.subtotal)}<br>Discount: -${money(order.discount)}<br>Delivery: ${order.deliveryFee ? money(order.deliveryFee) : "FREE"}</p><div class="total"><span>Total</span><span>${money(order.total)}</span></div></div><p class="foot">Keep this receipt and your tracking number for order enquiries.<br>Thank you for choosing Crumb &amp; Cloud Bakehouse.</p><script>window.onload=()=>{window.print()}<\/script></body></html>`);
  w.document.close();
}

function renderTrack() {
  const form = document.getElementById("trackForm"),
    result = document.getElementById("trackResult");
  if (!form) return;
  const params = new URLSearchParams(location.search),
    preset = params.get("id");
  if (preset) document.getElementById("trackId").value = preset;
  form.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById("trackId").value.trim().toUpperCase(),
      o = getOrders().find((x) => x.id === id || x.trackingNumber === id);
    if (!o) {
      result.innerHTML =
        '<div class="empty"><div class="big">🔎</div><h2>Order not found</h2><p>Check the Order ID and try again.</p></div>';
      return;
    }
    const activeStatuses = statuses.filter((s) => s !== "Cancelled"),
      idx = activeStatuses.indexOf(o.status);
    result.innerHTML = `<div class="track-card"><div class="eyebrow">ORDER TRACKING</div><h2>${esc(o.name)}’s order</h2><div class="track-identifiers"><div><span>ORDER ID</span><b>${esc(o.id)}</b></div><div><span>TRACKING NUMBER</span><b>${esc(o.trackingNumber || "Not available")}</b></div></div><p>${esc(o.date)} • ${esc(o.time)} • ${esc(o.method)}</p>${o.status === "Cancelled" ? '<div class="notice danger"><b>This order has been cancelled.</b> Please contact Crumb & Cloud for assistance.</div>' : ""}<div class="timeline">${activeStatuses.map((s, i) => `<div class="timeline-step ${i <= idx && o.status !== "Cancelled" ? "done" : ""} ${i === idx && o.status !== "Completed" && o.status !== "Cancelled" ? "current" : ""}"><span>${i <= idx && o.status !== "Cancelled" ? "✓" : i + 1}</span><div><b>${s}</b>${i === idx && o.status !== "Completed" && o.status !== "Cancelled" ? "<small>Current status</small>" : ""}${s === "Ready for Collection" && i === idx ? "<small>Bring your Order ID when collecting.</small>" : ""}</div></div>`).join("")}</div><div class="details"><b>${o.items.map((i) => esc(i.name) + " × " + i.qty).join(", ")}</b><br>Total: <b>${money(o.total)}</b></div><div class="buttons"><button class="btn outline" type="button" id="trackPrintReceipt">Print / Save Receipt</button><a class="btn outline" href="${WHATSAPP ? "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi Crumb & Cloud! I need help with order " + o.id + ".") : "https://wa.me/"}" target="_blank">Need Help?</a></div></div>`;
    document.getElementById("trackPrintReceipt").onclick = () => printOrderReceipt(o);
  };
  if (!preset) {
    const latest = getOrders()[0];
    if (latest) {
      result.innerHTML = `<div class="track-card recent-track-card"><div class="eyebrow">YOUR LATEST ORDER</div><h2>Need to check an existing order?</h2><p>Your most recent order is ready to track. Use either identifier below.</p><div class="track-identifiers"><div><span>ORDER ID</span><b>${esc(latest.id)}</b></div><div><span>TRACKING NUMBER</span><b>${esc(latest.trackingNumber)}</b></div></div><div class="buttons"><button class="btn primary" type="button" id="trackLatest">Track Latest Order</button><button class="btn outline" type="button" id="latestReceipt">Print / Save Receipt</button></div></div>`;
      document.getElementById("trackLatest").onclick = () => { document.getElementById("trackId").value = latest.id; form.requestSubmit(); };
      document.getElementById("latestReceipt").onclick = () => printOrderReceipt(latest);
    }
  }
  if (preset) form.requestSubmit();
}
function adminMetrics(orders) {
  const sales = orders.reduce((s, o) => s + Number(o.total || 0), 0),
    completed = orders.filter((o) => o.status === "Completed").length,
    pending = orders.filter(
      (o) => !["Completed", "Cancelled"].includes(o.status),
    ).length;
  const counts = {};
  orders.forEach((o) =>
    o.items.forEach((i) => (counts[i.name] = (counts[i.name] || 0) + i.qty)),
  );
  const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const customers = new Set(
    orders.map((o) => (o.phone || o.name || "").toLowerCase()),
  ).size;
  return {
    sales,
    completed,
    pending,
    best: best ? best[0] : "—",
    bestQty: best ? best[1] : 0,
    customers,
    avg: orders.length ? sales / orders.length : 0,
  };
}
function renderAdmin() {
  const orders = getOrders(),
    m = adminMetrics(orders);
  renderDashboardRecent(orders);
  renderToday(orders);
  document.getElementById("orderCount").textContent = orders.length;
  document.getElementById("newCount").textContent = orders.filter(
    (o) => o.status === "New",
  ).length;
  document.getElementById("salesTotal").textContent = money(m.sales);
  document.getElementById("avgOrder").textContent = money(m.avg);
  document.getElementById("bestSeller").textContent = m.best;
  document.getElementById("customerCount").textContent = m.customers;
  document.getElementById("completedCount").textContent = m.completed;
  document.getElementById("pendingCount").textContent = m.pending;
  renderAdminOrders(orders);
  renderAnalytics(orders);
  renderCustomers(orders);
  renderProductAdmin();
}

function renderToday(orders) {
  const el = document.getElementById("todayStats");
  if (!el) return;
  const d = new Date().toISOString().slice(0, 10);
  const today = orders.filter((o) => o.createdISO?.slice(0, 10) === d);
  const sales = today.reduce((a, o) => a + Number(o.total || 0), 0);
  el.innerHTML = `<div><span>Orders today</span><b>${today.length}</b></div><div><span>Sales today</span><b>${money(sales)}</b></div><div><span>In progress</span><b>${today.filter((o) => !["Completed", "Cancelled"].includes(o.status)).length}</b></div>`;
}
function renderDashboardRecent(orders) {
  const box = document.getElementById("dashboardRecent");
  if (!box) return;
  const rows = orders.slice(0, 6);
  box.innerHTML = rows.length
    ? rows
        .map(
          (o) =>
            `<tr><td><b>${esc(o.id)}</b></td><td>${esc(o.name)}</td><td>${money(o.total)}</td><td><span class=\"pill success\">${esc(o.status)}</span></td></tr>`,
        )
        .join("")
    : '<tr><td colspan=\"4\" style=\"text-align:center;padding:25px\">No orders yet.</td></tr>';
}
function renderAdminOrders(orders) {
  const list = document.getElementById("adminOrders");
  if (!list) return;
  list.innerHTML = orders.length
    ? orders
        .map(
          (o) =>
            `<tr><td><b>${esc(o.id)}</b><br><small>${esc(o.created)}</small></td><td>${esc(o.name)}<br>${esc(o.phone)}</td><td>${o.items.map((i) => esc(i.name) + " × " + i.qty).join("<br>")}</td><td>${esc(o.date)}<br>${esc(o.time)}</td><td>${esc(o.method)}<br>${esc(o.location)}</td><td><b>${money(o.total)}</b><br><select class="status-select" data-status="${esc(o.id)}">${statuses.map((s) => `<option ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></td></tr>`,
        )
        .join("")
    : '<tr><td colspan="6" style="text-align:center;padding:30px">No customer orders yet. Place a demo order from the customer website.</td></tr>';
  list.querySelectorAll("[data-status]").forEach(
    (sel) =>
      (sel.onchange = () => {
        const os = getOrders(),
          o = os.find((x) => x.id === sel.dataset.status);
        if (o) {
          o.status = sel.value;
          o.updated = new Date().toISOString();
          saveOrders(os);
          renderAdmin();
          showToast(`Order ${o.id} updated to ${o.status}`);
        }
      }),
  );
}
function renderAnalytics(orders) {
  const m = adminMetrics(orders),
    chart = document.getElementById("salesChart");
  if (!chart) return;
  const buckets = [
    "New",
    "Confirmed",
    "Preparing",
    "Ready for Collection",
    "Completed",
    "Cancelled",
  ];
  const vals = buckets.map((s) => orders.filter((o) => o.status === s).length);
  chart.innerHTML = buckets
    .map(
      (s, i) =>
        `<div class="bar-row"><span>${esc(s)}</span><div class="bar-track"><i style="width:${orders.length ? Math.max(3, (vals[i] / Math.max(1, ...vals)) * 100) : 3}%"></i></div><b>${vals[i]}</b></div>`,
    )
    .join("");
  document.getElementById("insightBest").textContent = m.best;
  document.getElementById("insightAverage").textContent = money(m.avg);
  document.getElementById("insightDelivery").textContent = orders.length
    ? (() => {
        const c = {};
        orders.forEach((o) => (c[o.method] = (c[o.method] || 0) + 1));
        return Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
      })()
    : "—";
}
function renderCustomers(orders) {
  const box = document.getElementById("customerRows");
  if (!box) return;
  const map = {};
  orders.forEach((o) => {
    const key = (o.phone || o.name || "Unknown").toLowerCase();
    map[key] ??= { name: o.name, phone: o.phone, orders: 0, spent: 0 };
    map[key].orders++;
    map[key].spent += Number(o.total || 0);
  });
  const rows = Object.values(map).sort((a, b) => b.spent - a.spent);
  box.innerHTML = rows.length
    ? rows
        .map(
          (c) =>
            `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.phone || "—")}</td><td>${c.orders}</td><td>${money(c.spent)}</td></tr>`,
        )
        .join("")
    : '<tr><td colspan="4" style="text-align:center;padding:30px">No customer data yet.</td></tr>';
}
function renderProductAdmin() {
  const box = document.getElementById("productRows");
  if (!box) return;
  const stock = getStock();
  box.innerHTML = products
    .map((p, i) => {
      const available = (stock[p.name] ?? 10) > 0;
      return `<tr><td>${p.icon} <b>${esc(p.name)}</b></td><td>${money(p.price)}</td><td><span class="pill ${available ? "success" : "danger"}">${available ? "Available" : "Sold Out"}</span><small class="stock-note">${available ? (stock[p.name] ?? 10) + " available" : "Unavailable to customers"}</small></td><td>${p.tag}</td><td><button class="btn outline small-btn" data-stock="${i}">${available ? "Mark Sold Out" : "Restock Demo"}</button></td></tr>`;
    })
    .join("");
  box.querySelectorAll("[data-stock]").forEach(
    (b) =>
      (b.onclick = () => {
        const i = +b.dataset.stock,
          st = getStock();
        st[products[i].name] = (st[products[i].name] ?? 10) > 0 ? 0 : 10;
        saveStock(st);
        renderAdmin();
        showToast(
          `${products[i].name} ${st[products[i].name] ? "restocked" : "marked sold out"}`,
        );
      }),
  );
}
function initAdmin() {
  const login = document.getElementById("adminLogin"),
    dash = document.getElementById("adminDash");
  if (!login || !dash) return;
  const USER = "admin",
    PASS = "crumb123",
    ACT_KEY = "crumbcloud_admin_activity_v1";
  let orderFilter = "All";
  const getActivity = () => {
    try {
      return JSON.parse(localStorage.getItem(ACT_KEY) || "[]");
    } catch (e) {
      return [];
    }
  };
  const addActivity = (text, icon = "•") => {
    const a = getActivity();
    a.unshift({ text, icon, time: new Date().toISOString() });
    localStorage.setItem(ACT_KEY, JSON.stringify(a.slice(0, 40)));
  };
  const showDashboard = () => {
    login.classList.add("hidden");
    dash.classList.remove("hidden");
    document.body.classList.add("admin-authenticated");
    renderAdminV5();
  };
  const hideDashboard = () => {
    dash.classList.add("hidden");
    login.classList.remove("hidden");
    document.body.classList.remove("admin-authenticated");
  };
  const lock = () => {
    sessionStorage.removeItem("cc_admin");
    dash.classList.add("hidden");
    login.classList.remove("hidden");
    // Reset the login transition so logout never leaves a blank screen.
    login.classList.remove("login-success", "login-ready");
    const loginCard = login.querySelector(".login-card-v5");
    if (loginCard) {
      loginCard.style.animation = "none";
      loginCard.style.opacity = "0";
      loginCard.style.transform = "translateY(28px) scale(0.98)";
      void loginCard.offsetWidth;
      loginCard.style.animation = "";
    }
    // Fully reset the login form after logout/lock.
    const loginButton = document.getElementById("loginButton");
    if (loginButton) {
      loginButton.disabled = false;
      loginButton.classList.remove("authenticating");
      const label = loginButton.querySelector("span");
      if (label) label.textContent = "Sign In";
    }
    const loginForm = document.getElementById("adminForm");
    if (loginForm) loginForm.classList.remove("login-shake");
    const loginError = document.getElementById("loginError");
    if (loginError) loginError.textContent = "";
    void login.offsetWidth;
    login.classList.add("login-ready");
    document.getElementById("adminUser").value = "";
    document.getElementById("adminPass").value = "";
    setTimeout(() => document.getElementById("adminUser")?.focus(), 120);
  };
  const pulse = (el) => {
    if (!el) return;
    el.classList.remove("success-pop");
    void el.offsetWidth;
    el.classList.add("success-pop");
  };
  function countUp(el, target, duration = 700) {
    if (!el) return;
    target = Number(target) || 0;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = target;
      return;
    }
    const start = performance.now();
    const from = 0;
    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(
        from + (target - from) * eased,
      ).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function moneyUp(el, target) {
    if (!el) return;
    target = Number(target) || 0;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = money(target);
      return;
    }
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / 750),
        e = 1 - Math.pow(1 - p, 3);
      el.textContent = money(target * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function renderStats(m, orders) {
    countUp(document.querySelector('[data-count="orderCount"]'), orders.length);
    countUp(
      document.querySelector('[data-count="newCount"]'),
      orders.filter((o) => o.status === "New").length,
    );
    moneyUp(document.querySelector('[data-money="salesTotal"]'), m.sales);
    moneyUp(document.querySelector('[data-money="avgOrder"]'), m.avg);
    countUp(
      document.querySelector('[data-count="customerCount"]'),
      m.customers,
    );
    countUp(
      document.querySelector('[data-count="completedCount"]'),
      m.completed,
    );
    countUp(document.querySelector('[data-count="pendingCount"]'), m.pending);
    document.getElementById("bestSeller").textContent = m.best;
    document.getElementById("sideNewCount").textContent = orders.filter(
      (o) => o.status === "New",
    ).length;
    document.getElementById("notifyBadge").textContent = orders.filter(
      (o) => o.status === "New",
    ).length;
    document.getElementById("newOrdersHint").textContent = orders.filter(
      (o) => o.status === "New",
    ).length
      ? "Needs attention"
      : "All caught up";
  }
  function renderPipeline(orders) {
    const names = [
      "New",
      "Confirmed",
      "Preparing",
      "Ready for Collection",
      "Completed",
    ];
    const labels = ["New", "Confirmed", "Preparing", "Ready", "Completed"];
    document.getElementById("pipelineV5").innerHTML = names
      .map(
        (n, i) =>
          `<button class="pipeline-node-v5" data-pipeline="${n}"><span>${labels[i]}</span><b>${orders.filter((o) => o.status === n).length}</b></button>`,
      )
      .join("<i>›</i>");
    document.querySelectorAll("[data-pipeline]").forEach(
      (b) =>
        (b.onclick = () => {
          switchTab("orders");
          orderFilter = b.dataset.pipeline;
          document
            .querySelectorAll("[data-order-filter]")
            .forEach((x) =>
              x.classList.toggle(
                "active",
                x.dataset.orderFilter === orderFilter,
              ),
            );
          renderOrders();
        }),
    );
  }
  function renderToday(orders) {
    const now = new Date();
    const today = orders.filter((o) => {
      const d = new Date(o.createdISO || o.updated || 0);
      return d.toDateString() === now.toDateString();
    });
    const sales = today.reduce((s, o) => s + Number(o.total || 0), 0);
    document.getElementById("todayStats").innerHTML =
      `<div><span>ORDERS TODAY</span><b>${today.length}</b></div><div><span>SALES TODAY</span><b>${money(sales)}</b></div><div><span>PENDING</span><b>${today.filter((o) => !["Completed", "Cancelled"].includes(o.status)).length}</b></div>`;
  }
  function renderRecent(orders) {
    const box = document.getElementById("dashboardRecent");
    const list = orders.slice(0, 6);
    box.innerHTML = list.length
      ? list
          .map(
            (o) =>
              `<tr class="clickable-row" data-open-order="${esc(o.id)}"><td><b>${esc(o.id)}</b><small>${esc(o.created || "")}</small></td><td>${esc(o.name)}<small>${esc(o.phone || "")}</small></td><td><b>${money(o.total)}</b></td><td><span class="status-chip ${String(
                o.status,
              )
                .toLowerCase()
                .replace(
                  /[^a-z]+/g,
                  "-",
                )}">${esc(o.status)}</span></td><td>→</td></tr>`,
          )
          .join("")
      : '<tr><td colspan="5" class="empty-state">No orders yet. Place a demo order from the customer website.</td></tr>';
    wireOrderOpen(box);
  }
  function wireOrderOpen(root = document) {
    root
      .querySelectorAll("[data-open-order]")
      .forEach((x) => (x.onclick = () => openOrder(x.dataset.openOrder)));
  }
  function renderOrders() {
    const all = getOrders();
    const list =
      orderFilter === "All" ? all : all.filter((o) => o.status === orderFilter);
    const box = document.getElementById("adminOrders");
    box.innerHTML = list.length
      ? list
          .map(
            (o) =>
              `<tr class="clickable-row" data-open-order="${esc(o.id)}"><td><b>${esc(o.id)}</b><small>${esc(o.created || "")}</small></td><td><b>${esc(o.name)}</b><small>${esc(o.phone || "")}</small></td><td>${o.items.map((i) => esc(i.name) + " × " + i.qty).join("<br>")}</td><td>${esc(o.method)}<small>${esc(o.location || "")}</small></td><td><b>${money(o.total)}</b></td><td><span class="status-chip ${String(
                o.status,
              )
                .toLowerCase()
                .replace(/[^a-z]+/g, "-")}">${esc(o.status)}</span></td></tr>`,
          )
          .join("")
      : '<tr><td colspan="6" class="empty-state">No orders match this status.</td></tr>';
    wireOrderOpen(box);
  }
  function renderProductsV5() {
    const box = document.getElementById("productGridV5"),
      stock = getStock();
    box.innerHTML = products
      .map((p, i) => {
        const qty = stock[p.name] ?? 10,
          available = qty > 0;
        return `<article class="product-admin-card-v5 ${available ? "" : "sold"}"><div class="product-icon-v5 ${p.cls}"><img class="admin-product-photo" src="${assetPath(p.image)}" alt="${esc(p.name)}" loading="lazy"></div><div class="product-admin-main"><span class="tag">${esc(p.tag)}</span><h3>${esc(p.name)}</h3><b>${money(p.price)}</b><p>${available ? qty + " units available" : "Currently hidden from customer ordering"}</p><span class="availability ${available ? "on" : "off"}">● ${available ? "Available" : "Sold Out"}</span></div><button class="btn ${available ? "outline" : "primary"} small-btn" data-stock-v5="${i}">${available ? "Mark Sold Out" : "Restock Demo"}</button></article>`;
      })
      .join("");
    box.querySelectorAll("[data-stock-v5]").forEach(
      (b) =>
        (b.onclick = () => {
          const i = +b.dataset.stockV5,
            st = getStock(),
            p = products[i];
          st[p.name] = (st[p.name] ?? 10) > 0 ? 0 : 10;
          saveStock(st);
          addActivity(
            `${p.name} ${st[p.name] ? "restocked" : "marked Sold Out"}`,
            "🍰",
          );
          renderProductsV5();
          renderAdminV5(false);
          showToast(
            `${p.name} ${st[p.name] ? "restocked" : "marked sold out"}`,
          );
        }),
    );
  }
  function renderCustomersV5() {
    const box = document.getElementById("customerRows"),
      map = {};
    getOrders().forEach((o) => {
      const k = (o.phone || o.name || "").toLowerCase();
      if (!map[k])
        map[k] = { name: o.name, phone: o.phone, orders: 0, total: 0 };
      map[k].orders++;
      map[k].total += Number(o.total || 0);
    });
    const rows = Object.values(map).sort((a, b) => b.total - a.total);
    box.innerHTML = rows.length
      ? rows
          .map(
            (c) =>
              `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.phone || "—")}</td><td>${c.orders}</td><td><b>${money(c.total)}</b></td></tr>`,
          )
          .join("")
      : '<tr><td colspan="4" class="empty-state">No customer data yet.</td></tr>';
  }
  function chartRow(label, value, max) {
    const pct = max ? Math.max(4, (value / max) * 100) : 4;
    return `<div class="chart-row-v5"><span>${esc(label)}</span><div><i style="width:${pct}%"></i></div><b>${value}</b></div>`;
  }
  function renderAnalyticsV5(orders, m) {
    const productCounts = {},
      statusCounts = {};
    orders.forEach((o) => {
      statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
      o.items.forEach(
        (i) => (productCounts[i.name] = (productCounts[i.name] || 0) + i.qty),
      );
    });
    const occasions = {};
    orders.forEach((o) => {
      if (o.occasion) occasions[o.occasion] = (occasions[o.occasion] || 0) + 1;
    });
    const fulfil = {};
    orders.forEach((o) => {
      const k = o.method || "Other";
      fulfil[k] = (fulfil[k] || 0) + 1;
    });
    const topOcc = Object.entries(occasions).sort((a, b) => b[1] - a[1])[0],
      topFul = Object.entries(fulfil).sort((a, b) => b[1] - a[1])[0],
      maxS = Math.max(1, ...Object.values(statusCounts)),
      maxP = Math.max(1, ...Object.values(productCounts));
    document.getElementById("insightSales").textContent = money(m.sales);
    document.getElementById("insightOrders").textContent = orders.length;
    document.getElementById("insightAverage").textContent = money(m.avg);
    document.getElementById("insightBest").textContent = m.best;
    document.getElementById("insightOccasion").textContent = topOcc
      ? topOcc[0]
      : "—";
    document.getElementById("insightDelivery").textContent = topFul
      ? topFul[0]
      : "—";
    document.getElementById("statusChartV5").innerHTML = Object.entries(
      statusCounts,
    ).length
      ? Object.entries(statusCounts)
          .map(([k, v]) => chartRow(k, v, maxS))
          .join("")
      : '<div class="empty-state">No data yet.</div>';
    document.getElementById("productChartV5").innerHTML =
      Object.entries(productCounts)
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => chartRow(k, v, maxP))
        .join("") || '<div class="empty-state">No sales yet.</div>';
  }
  function renderActivity() {
    const box = document.getElementById("activityTimeline"),
      a = getActivity();
    box.innerHTML = a.length
      ? a
          .slice(0, 8)
          .map((x) => {
            const d = new Date(x.time);
            return `<div class="activity-item-v5"><span>${esc(x.icon)}</span><div><b>${esc(x.text)}</b><small>${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} • ${d.toLocaleDateString()}</small></div></div>`;
          })
          .join("")
      : '<div class="empty-state">No admin activity yet. Your actions will appear here.</div>';
  }
  function renderAdminV5(animate = true) {
    const orders = getOrders(),
      m = adminMetrics(orders);
    renderStats(m, orders);
    renderPipeline(orders);
    renderToday(orders);
    renderRecent(orders);
    renderOrders();
    renderProductsV5();
    renderCustomersV5();
    renderAnalyticsV5(orders, m);
    renderActivity();
    const now = new Date();
    document.getElementById("adminDate").textContent = now.toLocaleDateString(
      undefined,
      { weekday: "long", day: "numeric", month: "long", year: "numeric" },
    );
    document.getElementById("greetingPeriod").textContent =
      now.getHours() < 12
        ? "morning"
        : now.getHours() < 18
          ? "afternoon"
          : "evening";
    if (animate) {
      document
        .querySelectorAll(
          ".v5-stat-card,.v5-mini-stat,.admin-panel-v5,.activity-panel-v5,.product-admin-card-v5",
        )
        .forEach((el, i) => {
          el.style.animationDelay = Math.min(i * 45, 320) + "ms";
          el.classList.remove("admin-enter");
          void el.offsetWidth;
          el.classList.add("admin-enter");
        });
    }
  }
  function switchTab(tab) {
    const target = document.getElementById("view-" + tab);
    if (!target) return;
    document
      .querySelectorAll(".admin-nav-item")
      .forEach((x) => x.classList.toggle("active", x.dataset.tab === tab));
    document
      .querySelectorAll(".admin-view-v5")
      .forEach((x) => x.classList.toggle("active", x === target));
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    const v = document.getElementById("view-" + tab);
    if (v) {
      v.classList.remove("tab-enter");
      void v.offsetWidth;
      v.classList.add("tab-enter");
    }
    document.getElementById("notificationPanel")?.classList.add("hidden");
  }
  function openOrder(id) {
    const o = getOrders().find((x) => x.id === id);
    if (!o) return;
    const card = document.getElementById("orderModalCard");
    card.innerHTML = `<div class="modal-head"><div><div class="eyebrow">ORDER DETAILS</div><h2>${esc(o.id)}</h2></div><button class="modal-close" id="closeOrder">×</button></div><div class="order-meta-grid"><div><span>Customer</span><b>${esc(o.name)}</b></div><div><span>Phone</span><b>${esc(o.phone || "—")}</b></div><div><span>Date & Time</span><b>${esc(o.date || "—")} • ${esc(o.time || "—")}</b></div><div><span>Fulfilment</span><b>${esc(o.method || "—")}</b></div><div><span>Location</span><b>${esc(o.location || "—")}</b></div><div><span>Payment</span><b>${esc(o.payment || "—")}</b></div></div><div class="modal-items">${o.items.map((i) => `<div><span>${esc(i.name)} × ${i.qty}</span><b>${money(Number(i.price) * i.qty)}</b></div>`).join("")}</div><div class="modal-totals"><div><span>Subtotal</span><b>${money(o.subtotal)}</b></div><div><span>Delivery</span><b>${o.deliveryFee ? money(o.deliveryFee) : "FREE"}</b></div><div><span>Discount</span><b>${o.discount ? "-" + money(o.discount) : "RM0"}</b></div><div class="grand"><span>Total</span><b>${money(o.total)}</b></div></div>${o.notes ? `<div class="order-note"><b>Message / Notes</b><p>${esc(o.notes)}</p></div>` : ""}<div class="modal-status"><label>Status</label><select id="modalStatus">${statuses.map((s) => `<option ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}</select><button class="btn primary" id="updateModalOrder">Update Order</button></div>`;
    document.getElementById("orderModal").classList.remove("hidden");
    requestAnimationFrame(() =>
      document.getElementById("orderModal").classList.add("show"),
    );
    document.getElementById("closeOrder").onclick = closeOrder;
    document.getElementById("updateModalOrder").onclick = () => {
      const os = getOrders(),
        target = os.find((x) => x.id === id),
        old = target.status;
      target.status = document.getElementById("modalStatus").value;
      target.updated = new Date().toISOString();
      saveOrders(os);
      if (old !== target.status)
        addActivity(`Order ${target.id} changed to ${target.status}`, "●");
      closeOrder();
      renderAdminV5(false);
      showToast(`Order ${target.id} updated`);
    };
  }
  function closeOrder() {
    const m = document.getElementById("orderModal");
    m.classList.remove("show");
    setTimeout(() => m.classList.add("hidden"), 220);
  }
  function renderNotifications() {
    const box = document.getElementById("notificationPanel"),
      news = getOrders()
        .filter((o) => o.status === "New")
        .slice(0, 5);
    box.innerHTML =
      `<div class="notification-head"><b>Notifications</b><span>${news.length} new</span></div>` +
      (news.length
        ? news
            .map(
              (o) =>
                `<button data-notify-order="${esc(o.id)}"><span class="notify-dot"></span><div><b>New Order ${esc(o.id)}</b><small>${esc(o.name)} • ${money(o.total)}</small></div><em>New</em></button>`,
            )
            .join("")
        : '<div class="notification-empty">✓ You are all caught up.</div>');
    box
      .querySelectorAll("[data-notify-order]")
      .forEach((x) => (x.onclick = () => openOrder(x.dataset.notifyOrder)));
  }
  function searchData(q) {
    q = q.trim().toLowerCase();
    const out = document.getElementById("searchResults");
    if (!q) {
      out.innerHTML =
        '<div class="search-hint">Try an order ID, customer name, phone number or cake name.</div>';
      return;
    }
    const orders = getOrders(),
      orderHits = orders
        .filter((o) =>
          (o.id + " " + o.name + " " + o.phone).toLowerCase().includes(q),
        )
        .slice(0, 8),
      prodHits = products.filter((p) => p.name.toLowerCase().includes(q));
    out.innerHTML =
      orderHits
        .map(
          (o) =>
            `<button data-search-order="${esc(o.id)}"><span>□</span><div><b>${esc(o.id)}</b><small>${esc(o.name)} • ${money(o.total)} • ${esc(o.status)}</small></div>→</button>`,
        )
        .join("") +
        prodHits
          .map(
            (p) =>
              `<button class="search-product"><span class="search-product-thumb"><img src="${assetPath(p.image)}" alt="" loading="lazy"></span><div><b>${esc(p.name)}</b><small>${money(p.price)} • Product</small></div></button>`,
          )
          .join("") || '<div class="search-hint">No matches found.</div>';
    out.querySelectorAll("[data-search-order]").forEach(
      (x) =>
        (x.onclick = () => {
          document.getElementById("searchOverlay").classList.add("hidden");
          openOrder(x.dataset.searchOrder);
        }),
    );
  }
  const form = document.getElementById("adminForm"),
    user = document.getElementById("adminUser"),
    pass = document.getElementById("adminPass"),
    err = document.getElementById("loginError"),
    btn = document.getElementById("loginButton");
  document.getElementById("togglePassword").onclick = () => {
    const show = pass.type === "password";
    pass.type = show ? "text" : "password";
    document.getElementById("togglePassword").textContent = show ? "◉" : "◌";
    document
      .getElementById("togglePassword")
      .setAttribute("aria-label", show ? "Hide password" : "Show password");
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    err.textContent = "";
    if (user.value !== USER || pass.value !== PASS) {
      err.textContent = "Invalid username or password.";
      form.classList.remove("login-shake");
      void form.offsetWidth;
      form.classList.add("login-shake");
      return;
    }
    btn.disabled = true;
    btn.classList.add("authenticating");
    btn.querySelector("span").textContent = "Authenticating";
    setTimeout(() => {
      sessionStorage.setItem("cc_admin", "1");
      addActivity("Admin signed in", "✓");
      btn.classList.remove("authenticating");
      btn.querySelector("span").textContent = "✓ Authenticated";
      login.classList.add("login-success");
      setTimeout(showDashboard, 420);
    }, 650);
  };
  document.getElementById("logout").onclick = () => {
    addActivity("Admin signed out", "↪");
    lock();
  };
  document.getElementById("lockSession").onclick = lock;
  document.getElementById("settingsLock").onclick = lock;
  document.getElementById("refresh").onclick = () => {
    renderAdminV5();
    showToast("Dashboard refreshed");
  };
  document
    .querySelectorAll(".admin-nav-item")
    .forEach((b) => (b.onclick = () => switchTab(b.dataset.tab)));
  document
    .querySelectorAll("[data-tab-jump]")
    .forEach((b) => (b.onclick = () => switchTab(b.dataset.tabJump)));
  document.querySelectorAll("[data-order-filter]").forEach(
    (b) =>
      (b.onclick = () => {
        orderFilter = b.dataset.orderFilter;
        document
          .querySelectorAll("[data-order-filter]")
          .forEach((x) => x.classList.toggle("active", x === b));
        renderOrders();
      }),
  );
  document.getElementById("notifyButton").onclick = (e) => {
    e.stopPropagation();
    const n = document.getElementById("notificationPanel");
    renderNotifications();
    n.classList.toggle("hidden");
  };
  document.addEventListener("click", (e) => {
    if (
      !e.target.closest(".notification-panel") &&
      !e.target.closest("#notifyButton")
    )
      document.getElementById("notificationPanel")?.classList.add("hidden");
  });
  const toggleTheme = () => {
    const dark = document.body.classList.toggle("admin-dark");
    localStorage.setItem("cc_admin_theme", dark ? "dark" : "light");
    document.getElementById("themeToggle").textContent = dark ? "☀" : "☾";
  };
  document.getElementById("themeToggle").onclick = toggleTheme;
  document.querySelector("[data-setting-theme]").onclick = toggleTheme;
  if (localStorage.getItem("cc_admin_theme") === "dark") {
    document.body.classList.add("admin-dark");
    document.getElementById("themeToggle").textContent = "☀";
  }
  const overlay = document.getElementById("searchOverlay"),
    search = document.getElementById("adminSearch"),
    modalSearch = document.getElementById("searchInputModal");
  const openSearch = () => {
    overlay.classList.remove("hidden");
    requestAnimationFrame(() => {
      overlay.classList.add("show");
      modalSearch.focus();
      searchData(search.value);
    });
  };
  search.onclick = openSearch;
  search.oninput = () => {
    if (!overlay.classList.contains("hidden")) {
      modalSearch.value = search.value;
      searchData(search.value);
    }
  };
  modalSearch.oninput = () => {
    search.value = modalSearch.value;
    searchData(modalSearch.value);
  };
  document.getElementById("searchClose").onclick = () => {
    overlay.classList.remove("show");
    setTimeout(() => overlay.classList.add("hidden"), 180);
  };
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
    if (e.key === "Escape") {
      document.getElementById("searchOverlay").classList.add("hidden");
      closeOrder();
      document.getElementById("notificationPanel")?.classList.add("hidden");
    }
  });
  document.getElementById("sidebarOpen").onclick = () =>
    document.getElementById("adminSidebar").classList.add("open");
  document.getElementById("sidebarClose").onclick = () =>
    document.getElementById("adminSidebar").classList.remove("open");
  document
    .querySelectorAll(".admin-nav-item")
    .forEach((b) =>
      b.addEventListener("click", () =>
        document.getElementById("adminSidebar").classList.remove("open"),
      ),
    );
  if (sessionStorage.getItem("cc_admin") === "1") showDashboard();
  else {
    login.classList.add("login-ready");
    setTimeout(() => user.focus(), 650);
  }
}
function activateAdminTabs() {
  document.querySelectorAll("[data-tab]").forEach(
    (b) =>
      (b.onclick = () => {
        document
          .querySelectorAll("[data-tab]")
          .forEach((x) => x.classList.remove("active"));
        document
          .querySelectorAll(".admin-view")
          .forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        document
          .getElementById("view-" + b.dataset.tab)
          ?.classList.add("active");
      }),
  );
}
function initMenu() {
  const search = document.getElementById("search");
  const params = new URLSearchParams(location.search);
  let filter = params.get("new") === "1" ? "new" : "all";
  const render = () => renderProducts(filter, search?.value || "");
  document.querySelectorAll(".filter").forEach(
    (b) =>
      (b.onclick = () => {
        document
          .querySelectorAll(".filter")
          .forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        filter = b.dataset.filter;
        render();
      }),
  );
  search?.addEventListener("input", render);
  render();
}
function initPage() {
  const page = document.body.dataset.page;
  if (page === "home") shell(document.getElementById("pageContent").innerHTML);
  else if (page === "menu") {
    const c = document.getElementById("pageContent").innerHTML;
    shell(c, "Menu | Crumb & Cloud Bakehouse");
    initMenu();
  } else if (page === "order") {
    shell(
      document.getElementById("pageContent").innerHTML,
      "Order | Crumb & Cloud Bakehouse",
    );
    renderOrderCart();
    renderOrderSummary();
    orderForm();
  } else if (page === "track") {
    shell(
      document.getElementById("pageContent").innerHTML,
      "Track Order | Crumb & Cloud Bakehouse",
    );
    renderTrack();
  } else if (page === "admin") {
    initAdmin();
    updateCount();
  } else if (page === "promotions")
    shell(
      document.getElementById("pageContent").innerHTML,
      "Promotions | Crumb & Cloud Bakehouse",
    );
  else if (page === "about")
    shell(
      document.getElementById("pageContent").innerHTML,
      "About | Crumb & Cloud Bakehouse",
    );
  else if (page === "contact")
    shell(
      document.getElementById("pageContent").innerHTML,
      "Contact | Crumb & Cloud Bakehouse",
    );
}

/* Final polish behavior — intentionally applied AFTER the page shell is rendered. */
const _baseInitPage = initPage;
function addPolishUI() {
  if (!document.body.classList.contains("admin-page")) {
    // First-visit splash: once per browser tab/session so it never becomes annoying.
    if (!sessionStorage.getItem("cc_intro_seen")) {
      const splash = document.createElement("div");
      splash.className = "intro-splash";
      splash.innerHTML =
        '<div class="intro-inner"><img class="intro-mark" src="../images/logo/logo.jpeg" alt="Crumb & Cloud logo"><div class="intro-name">Crumb & Cloud</div><div class="intro-tagline">A LITTLE SLICE OF HAPPINESS</div></div>';
      document.body.prepend(splash);
      sessionStorage.setItem("cc_intro_seen", "1");
    }
    // Slide-out cart drawer.
    if (!document.getElementById("cartDrawer")) {
      const drawer = document.createElement("aside");
      drawer.id = "cartDrawer";
      drawer.className = "cart-drawer";
      drawer.setAttribute("aria-hidden", "true");
      drawer.innerHTML =
        '<div class="drawer-head"><div><div class="eyebrow">YOUR CART</div><h2>Sweet picks</h2></div><button class="drawer-close" aria-label="Close cart">×</button></div><div id="drawerItems" class="drawer-items"></div><div class="drawer-foot"><div id="drawerTotal" class="drawer-total"></div><a class="btn primary full" href="order.html">Go to Checkout →</a></div>';
      document.body.appendChild(drawer);
      const shade = document.createElement("div");
      shade.id = "drawerShade";
      shade.className = "drawer-shade";
      document.body.appendChild(shade);
      const close = () => {
        drawer.classList.remove("open");
        shade.classList.remove("show");
        drawer.setAttribute("aria-hidden", "true");
      };
      drawer.querySelector(".drawer-close").onclick = close;
      shade.onclick = close;
      window.__openCart = () => {
        renderDrawer();
        drawer.classList.add("open");
        shade.classList.add("show");
        drawer.setAttribute("aria-hidden", "false");
      };
    }
    document.querySelectorAll(".cart-btn").forEach((a) => {
      a.onclick = (e) => {
        e.preventDefault();
        window.__openCart?.();
      };
    });
    renderDrawer();
  }
  // Reveal-on-scroll.
  document
    .querySelectorAll(
      "section,.cake,.feature-card,.review,.card,.admin-panel,.admin-stat,.promo,.contact-card",
    )
    .forEach((el, i) => {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
        el.style.transitionDelay = Math.min(i * 35, 280) + "ms";
      }
    });
  const reveal = () =>
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.92)
        el.classList.add("in-view");
    });
  reveal();
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".reveal:not(.in-view)")
      .forEach((el) => io.observe(el));
  }
  // Back-to-top.
  if (!document.getElementById("backTop")) {
    const top = document.createElement("button");
    top.id = "backTop";
    top.className = "back-top";
    top.type = "button";
    top.setAttribute("aria-label", "Back to top");
    top.textContent = "↑";
    document.body.appendChild(top);
    top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
    addEventListener(
      "scroll",
      () => top.classList.toggle("visible", scrollY > 500),
      { passive: true },
    );
  }
  // Mobile menu state.
  const t = document.querySelector(".toggle"),
    links = document.querySelector(".links");
  if (t && links) {
    t.onclick = () => {
      const open = links.classList.toggle("open");
      t.setAttribute("aria-expanded", String(open));
      t.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        t.setAttribute("aria-expanded", "false");
      }),
    );
  }
  // Animate cart count when it changes.
  if (!window.__countPatched) {
    const oldUpdate = updateCount;
    window.__countPatched = true;
    updateCount = function () {
      const before = [...document.querySelectorAll(".cartcount")]
        .map((x) => x.textContent)
        .join("|");
      oldUpdate();
      const after = [...document.querySelectorAll(".cartcount")]
        .map((x) => x.textContent)
        .join("|");
      if (before !== after)
        document.querySelectorAll(".cart-btn").forEach((x) => {
          x.classList.remove("bump");
          void x.offsetWidth;
          x.classList.add("bump");
        });
      renderDrawer();
    };
  }
}
function renderDrawer() {
  const box = document.getElementById("drawerItems"),
    total = document.getElementById("drawerTotal");
  if (!box) return;
  const c = getCart();
  if (!c.length) {
    box.innerHTML =
      '<div class="drawer-empty"><div class="big">🛒</div><h3>Your cart is empty</h3><p>Add a sweet favourite from the menu.</p></div>';
    if (total) total.textContent = "Total  RM0";
    return;
  }
  box.innerHTML = c
    .map(
      (i, k) =>
        `<div class="drawer-item"><div class="drawer-thumb ${products.find((p) => p.name === i.name)?.cls || "lychee"}"><img class="cart-photo" src="${assetPath(products.find((p) => p.name === i.name)?.image || "Hokaido Lychee Cake.jpg")}" alt="${esc(i.name)}" loading="lazy"></div><div class="drawer-item-main"><b>${esc(i.name)}</b><small>${esc(i.occasion || "Just Because")} • ${money(i.price)}</small><div class="drawer-qty"><button data-dminus="${k}">−</button><span>${i.qty}</span><button data-dplus="${k}">+</button></div></div><strong>${money(i.price * i.qty)}</strong></div>`,
    )
    .join("");
  box.querySelectorAll("[data-dplus]").forEach(
    (b) =>
      (b.onclick = () => {
        const c = getCart();
        c[+b.dataset.dplus].qty++;
        saveCart(c);
        renderDrawer();
      }),
  );
  box.querySelectorAll("[data-dminus]").forEach(
    (b) =>
      (b.onclick = () => {
        const c = getCart(),
          i = +b.dataset.dminus;
        c[i].qty--;
        if (c[i].qty < 1) c.splice(i, 1);
        saveCart(c);
        renderDrawer();
      }),
  );
  if (total)
    total.textContent =
      "Total  " + money(c.reduce((s, i) => s + i.price * i.qty, 0));
}
function polishBoot() {
  _baseInitPage();
  addPolishUI();
  // Order tracking progress animation.
  document.querySelectorAll(".timeline").forEach((x) => {
    const done = x.querySelectorAll(".timeline-step.done").length,
      total = x.querySelectorAll(".timeline-step").length;
    x.style.setProperty(
      "--progress",
      total > 1 ? `${Math.max(0, (done - 1) / (total - 1)) * 100}%` : "0%",
    );
  });
}
initPage = polishBoot;
document.addEventListener("DOMContentLoaded", () => initPage());
