/* Demo giao diện đề xuất – giakehntech.com. Dựng header/footer chung, thẻ SP, ghim ghi chú, ngăn "Hiện tại". */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => n.toLocaleString("vi-VN") + "₫";
const PAGE = document.body.dataset.page || "";
const pin = (id, cls = "") => `<span class="pin ${cls}" data-id="${id}" tabindex="0"></span>`;

const I = {
  phone: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  zalo: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 5.9 2 10.7c0 2.7 1.4 5.1 3.7 6.7L5 21l4.1-2.2c.9.2 1.9.3 2.9.3 5.5 0 10-3.9 10-8.7S17.5 2 12 2zm-3.6 11H5.9v-.8l1.6-2.3H6V9h2.4v.8L6.8 12h1.6zm2.2 0H9.7V9h.9zm3.4 0h-.8l-.1-.3a1.4 1.4 0 0 1-.9.4c-.8 0-1.4-.7-1.4-1.5s.6-1.6 1.4-1.6c.3 0 .6.1.9.3V10h.9zm3.3-1.4c0 .8-.6 1.5-1.5 1.5s-1.5-.7-1.5-1.5.7-1.5 1.5-1.5 1.5.6 1.5 1.5z"/></svg>',
  doc: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
  search: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  cart: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/></svg>',
  menu: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  mail: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  fb: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V5.5h-3c-2.2 0-4 1.8-4 4V12H7.5v3.5H10V22h3.5v-6.5H16l.7-3.5h-3.2V9.6c0-.3.2-.6.5-.6z"/></svg>',
  yt: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z"/></svg>',
};

/* ---------- Header ---------- */
function header() {
  const nav = [["Trang chủ", "trang-chu.html", "home"], ["Giới thiệu", "gioi-thieu.html", "gt"], ["Sản phẩm", "danh-muc.html", "cat"], ["Tin tức", "tin-tuc.html", "tt"], ["Liên hệ", "lien-he.html", "lh"]];
  const on = { sp: "cat", bv: "tt" }[PAGE] || PAGE;
  const dd = CATS.map(c => `<a href="danh-muc.html">${c[0]}</a>`).join("");
  return `
  <div class="topbar"><div class="wrap">
    <a href="${TEL}">${I.phone} Hotline: <b>${HOTLINE}</b></a>
    <a href="${MAIL}">${I.mail} giakehntech@gmail.com</a>
    <span>Giờ làm việc: 8:00 – 17:30 (T2 – T7)</span>
    <a class="sp" href="lien-he.html">Tư vấn và khảo sát kho miễn phí →</a>${pin(31)}
  </div></div>
  <header class="hd"><div class="wrap">
    <button class="icbtn burger" aria-label="Mở menu" onclick="mnav(1)">${I.menu}</button>
    <a class="logo" href="trang-chu.html"><img src="assets/img/logo.png?v=2312a" alt="Giá kệ HNTECH"><b>GIÁ KỆ HNTECH</b></a>${pin("40,38", "l")}
    <nav class="nav">${nav.map(n => n[2] === "cat"
      ? `<div class="dd"><a href="${n[1]}" class="${on === n[2] ? "on" : ""}">${n[0]} ▾</a><div class="dd-m">${dd}</div></div>`
      : `<a href="${n[1]}" class="${on === n[2] ? "on" : ""}">${n[0]}</a>`).join("")}</nav>
    <div class="hd-r">
      <form class="srch" onsubmit="return false"><input placeholder="Tìm kệ, kích thước…" aria-label="Tìm kiếm"><button aria-label="Tìm">${I.search}</button></form>
      <a class="icbtn" href="#" aria-label="Giỏ hàng">${I.cart}<span class="n">0</span></a>${pin(41)}
    </div>
  </div></header>
  <div class="mnav" id="mnav"><div class="bd" onclick="mnav(0)"></div><div class="pn">
    <button class="x" aria-label="Đóng menu" onclick="mnav(0)">×</button>
    ${nav.map(n => `<a href="${n[1]}">${n[0]}</a>${n[2] === "cat" ? `<div class="sub">${dd}</div>` : ""}`).join("")}
    <div class="mct">${pin(42, "l")}
      <a class="btn btn-pri" href="${TEL}">${I.phone} Gọi ${HOTLINE}</a>
      <a class="btn btn-zalo" href="${ZALO}" target="_blank" rel="noopener">${I.zalo} Chat Zalo</a>
    </div>
  </div></div>`;
}
window.mnav = o => $("#mnav").classList.toggle("open", !!o);

/* ---------- Footer ---------- */
function footer() {
  return `
  <footer class="ft"><div class="wrap">
    <div>
      <a class="lg" href="trang-chu.html"><img src="assets/img/logo.png?v=2312a" alt="Giá kệ HNTECH"><b>GIÁ KỆ HNTECH</b></a>${pin(7, "l")}
      <div><b style="color:#fff">Công ty TNHH HN Tech</b> · MST 0110617814</div>
      <p style="margin:8px 0">Thiết kế, sản xuất và lắp đặt giá kệ kho hàng cho doanh nghiệp.</p>
      <div>📍 Kho hàng: Số 251 Đường K3, phường Từ Liêm, Hà Nội</div>
      <div>🏭 Xưởng sản xuất: Xóm Đông, thôn Khê Ngoại 4, xã Mê Linh, Hà Nội</div>
      <a href="${TEL}">📞 ${HOTLINE}</a><a href="${MAIL}">✉️ giakehntech@gmail.com</a>
    </div>
    <div><h4>Chính sách</h4>
      <a href="#">Chính sách bảo hành</a><a href="#">Chính sách đổi trả</a><a href="#">Chính sách mua hàng</a>
      <a href="#">Chính sách vận chuyển</a><a href="#">Chính sách thanh toán</a><a href="#">Chính sách bảo mật thông tin</a></div>
    <div><h4>Sản phẩm</h4>${CATS.map(c => `<a href="danh-muc.html">${c[0]}</a>`).join("")}</div>
    <div><h4>Kết nối</h4>
      <a href="${ZALO}" target="_blank" rel="noopener">Zalo: ${HOTLINE}</a>
      <div class="soc">${pin("50,78", "l")}
        <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a>
        <a href="${ZALO}" target="_blank" rel="noopener" aria-label="Zalo">${I.zalo}</a>
        <a href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="YouTube" class="vd">${I.yt}</a>
      </div>
      <small style="display:block;margin-top:8px;color:#b9c8ea">Chỉ hiện icon của kênh đang có thật.</small>
    </div>
  </div>
  <div class="cr">© 2026 Công ty TNHH HN Tech. Bảo lưu mọi quyền.</div></footer>
  <div class="fab">${pin(13, "l")}<a class="c" href="${TEL}">${I.phone} ${HOTLINE}</a><a class="z" href="${ZALO}" target="_blank" rel="noopener">${I.zalo} Zalo</a></div>
  <div class="mbar"><span class="pin" data-id="14,64" tabindex="0" style="position:absolute;top:-30px;right:8px;margin:0"></span>
    <a class="c" href="${TEL}">${I.phone}Gọi ngay</a>
    <a class="z" href="${ZALO}" target="_blank" rel="noopener">${I.zalo}Zalo</a>
    <button class="q" onclick="quote()">${I.doc}Nhận báo giá</button>
  </div>
  <div class="modal" id="quote"><div class="bd" onclick="quote(0)"></div><div class="pn">
    <button class="x" aria-label="Đóng" onclick="quote(0)">×</button>
    <h2 style="font-size:22px">Nhận báo giá trong 30 phút <span class="vdtag">Nội dung VD</span></h2>
    <p style="color:var(--mute);margin-top:0">Để lại số điện thoại, kỹ sư HNTECH gọi lại tư vấn kích thước và báo giá.</p>
    ${quoteForm("q")}
  </div></div>`;
}

/* Form báo giá dùng chung (popup + trang Liên hệ) – chỉ bắt buộc Họ tên + SĐT (#55–#58) */
function quoteForm(k, big) {
  return `<form class="qf" novalidate onsubmit="return sendQ(this)">
    <div class="f2">
      <div class="fg"><label for="${k}n">Họ và tên <span class="rq">*</span></label><input id="${k}n" name="n" autocomplete="name" placeholder="VD: Nguyễn Văn A"><div class="err">Vui lòng nhập họ tên.</div></div>
      <div class="fg"><label for="${k}p">Số điện thoại <span class="rq">*</span></label><input id="${k}p" name="p" type="tel" inputmode="tel" autocomplete="tel" placeholder="VD: 0912 345 678"><div class="err">Số điện thoại gồm 10 số, bắt đầu bằng 0.</div></div>
    </div>
    ${big ? `<div class="fg"><label for="${k}e">Email <span class="op">(không bắt buộc)</span></label><input id="${k}e" type="email" autocomplete="email" placeholder="VD: kho@congty.vn"></div>` : ""}
    <div class="fg"><label for="${k}t">Loại kệ quan tâm <span class="op">(không bắt buộc)</span></label>
      <select id="${k}t"><option>Chưa rõ – cần tư vấn</option>${CATS.map(c => `<option>${c[0]}</option>`).join("")}</select></div>
    <div class="fg"><label for="${k}m">Nhu cầu / kích thước kho <span class="op">(không bắt buộc)</span></label><textarea id="${k}m" placeholder="VD: Kho 200 m², cao 6 m, hàng thùng carton 40 kg"></textarea></div>
    <button class="btn btn-pri btn-block">Gửi yêu cầu báo giá</button>
    <div class="ok-msg" role="status">✅ <b>Đã nhận yêu cầu.</b> HNTECH sẽ gọi lại trong 30 phút (giờ hành chính). Cần gấp, gọi <a href="${TEL}"><b>${HOTLINE}</b></a>.<br><small>(Bản demo: không gửi dữ liệu đi đâu.)</small></div>
  </form>`;
}
window.quote = o => $("#quote").classList.toggle("open", o !== 0);
window.sendQ = f => {
  const n = f.querySelector("[name=n]"), p = f.querySelector("[name=p]");
  const okN = n.value.trim().length > 1, okP = /^0\d{9}$/.test(p.value.replace(/\D/g, ""));
  n.parentNode.classList.toggle("bad", !okN); p.parentNode.classList.toggle("bad", !okP);
  if (okN && okP) { f.querySelector(".ok-msg").style.display = "block"; f.querySelector("button").disabled = true; }
  return false;
};

/* ---------- Thẻ sản phẩm ---------- */
function card(p, opt = {}) {
  const [n, img, pr, cp, spec] = p;
  const off = pr && cp ? Math.round((1 - pr / cp) * 100) : 0;
  const href = "san-pham.html";
  return `<div class="pc"><a class="im" href="${href}"><img loading="lazy" src="${IMG(img)}" alt="${n}">${off ? `<span class="badge">-${off}%</span>` : ""}</a>
    <div class="bd"><a href="${href}"><h3>${n}</h3></a><div class="spec">${spec}</div>
      <div class="pr">${pr ? `<b>${money(pr)}</b>${cp ? `<s>${money(cp)}</s>` : ""}` : `<span class="ct">Liên hệ báo giá</span>`}</div>
      <div class="act">${pr ? `<a class="btn btn-sec btn-sm" href="${href}">Xem chi tiết</a>` : `<button class="btn btn-pri btn-sm" onclick="quote()">Nhận báo giá</button>`}</div>
    </div></div>`;
}
window.renderGrid = (el, key, n, opt) => { el.innerHTML = P[key].slice(0, n).map(p => card(p, opt)).join(""); };

/* ---------- Ghim + ngăn "Hiện tại" ---------- */
function fillPins() {
  $$(".pin").forEach(p => {
    // Chỉ ghim dòng ưu tiên Cao / Trung bình (đã chốt); #5 giữ ghim theo góp ý về banner chung
    const ids = p.dataset.id.split(",").filter(i => i === "5" || (NOTES[i] && ["Cao", "Trung bình"].includes(NOTES[i].p)));
    if (!ids.length) { p.remove(); return; }
    p.dataset.id = ids.join(",");
    p.textContent = ids.map(i => "#" + i).join(" ");
    p.dataset.note = ids.map(i => {
      const n = NOTES[i]; if (!n) return "#" + i;
      return `#${i}${n.p ? " · Ưu tiên " + n.p : ""}\n${n.t}\n→ ${n.dx}`;
    }).join("\n\n");
  });
}
function beforePanel() {
  const mine = Object.entries(IMGS).filter(([, e]) => e.pg.includes(PAGE));
  const all = Object.entries(IMGS).filter(([, e]) => e.pg.includes("all") && !e.pg.includes(PAGE));
  const fig = ([n, e]) => `<figure><img loading="lazy" src="${e.f}" alt="${e.cap}"><figcaption><b>Ảnh ${n}</b> · ${e.cap}<br><small>Dòng checklist: ${e.rows.map(r => "#" + r).join(", ")}</small></figcaption></figure>`;
  const d = document.createElement("div"); d.className = "before"; d.id = "before";
  d.innerHTML = `<div class="bd" onclick="before(0)"></div><div class="pn"><button class="x" aria-label="Đóng" onclick="before(0)">×</button>
    <h2>Giao diện hiện tại (đã khoanh lỗi)</h2><p class="sub">Ảnh chụp giakehntech.com ngày 22/12/2026, khớp tab "2.3 Checklist giao diện nâng cao". Đóng ngăn này để xem bản đề xuất.</p>
    ${mine.length ? mine.map(fig).join("") : "<p>Trang này không có ảnh riêng.</p>"}
    ${all.length ? `<h3>Thành phần chung toàn site</h3>${all.map(fig).join("")}` : ""}</div>`;
  document.body.appendChild(d);
}
window.before = o => $("#before").classList.toggle("open", o !== 0);

document.addEventListener("DOMContentLoaded", () => {
  const h = $("#hd"); if (h) h.outerHTML = header();
  const f = $("#ft"); if (f) f.outerHTML = footer();
  $$("[data-grid]").forEach(el => renderGrid(el, el.dataset.grid, +el.dataset.n || 8));
  if (window.pageInit) pageInit();
  fillPins();
  const b = document.body;
  if (new URLSearchParams(location.search).get("pins") === "0") b.classList.add("nopins");
  if (PAGE !== "index") {
    beforePanel();
    const ui = document.createElement("div"); ui.className = "demo-ui";
    ui.innerHTML = `<a href="index.html">☰ Mục lục demo</a><button class="tg"></button><button class="now" onclick="before()">👁 Xem hiện tại</button>`;
    b.appendChild(ui);
    const t = $(".tg", ui), lab = () => t.textContent = b.classList.contains("nopins") ? "Hiện ghi chú" : "Ẩn ghi chú"; lab();
    t.onclick = () => { b.classList.toggle("nopins"); lab(); };
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") { $$(".open").forEach(x => x.classList.remove("open")); } });
});

/* ---------- Khối bài viết SEO: Xem thêm / Thu gọn (không có JS thì hiện đủ bài) ---------- */
document.addEventListener("DOMContentLoaded", () => $$(".seo").forEach(x => {
  const body = $(".seo-b", x), btn = $(".seo-m button", x);
  if (body.scrollHeight < 380) return;               // bài ngắn: không cần thu gọn
  const set = o => { x.classList.toggle("clamp", !o); btn.setAttribute("aria-expanded", o); btn.textContent = o ? "Thu gọn ▴" : "Xem thêm ▾"; };
  btn.hidden = false; set(false);
  btn.onclick = () => { const o = x.classList.contains("clamp"); set(o); if (!o) x.scrollIntoView({ block: "start" }); };
  body.addEventListener("focusin", () => { if (x.classList.contains("clamp")) { body.scrollTop = 0; set(true); } });
}));
