(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mapUrl = (m) => (/^https?:/.test(m) ? m : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(m));
  const linkBtn = (label, url, cls = "") =>
    `<a class="btn ${cls}" href="${esc(url)}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>`;

  // 日本時間的今天（YYYY-MM-DD）
  const todayJP = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(new Date());

  $("#trip-title").textContent = TRIP.title;
  $("#trip-sub").textContent = TRIP.subtitle;

  // 頂部提示
  const banner = $("#today-banner");
  const dayIdx = DAYS.findIndex((d) => d.date === todayJP);
  if (dayIdx >= 0) {
    banner.textContent = `今天是 Day ${dayIdx + 1}：${DAYS[dayIdx].title}`;
    banner.hidden = false;
  } else if (todayJP < TRIP.start) {
    const diff = Math.round((new Date(TRIP.start) - new Date(todayJP)) / 86400000);
    banner.textContent = `距離出發還有 ${diff} 天 ✈️`;
    banner.hidden = false;
  }

  // 行程
  const md = (d) => d.date.slice(5).replace("-", "/").replace(/^0/, "");
  $("#day-chips").innerHTML = DAYS.map(
    (d) => `<a class="chip ${d.date === todayJP ? "today" : ""}" href="#d-${d.date}">${md(d)} ${esc(d.city)}</a>`
  ).join("");

  $("#days").innerHTML = DAYS.map((d, i) => {
    const isToday = d.date === todayJP;
    const items = d.items.map((it) => {
      const cls = ["item", it.train && "train", it.important && "important"].filter(Boolean).join(" ");
      const notes = it.notes && it.notes.length ? `<ul>${it.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "";
      const btns = [];
      if (it.map) btns.push(linkBtn("📍 地圖", mapUrl(it.map), "map"));
      (it.links || []).forEach(([l, u]) => btns.push(linkBtn(l, u)));
      return `<li class="${cls}">
        <div class="time">${esc(it.t)}</div>
        <div class="ititle">${esc(it.title)}${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ""}</div>
        ${notes}
        ${btns.length ? `<div class="links">${btns.join("")}</div>` : ""}
      </li>`;
    }).join("");
    return `<details class="day ${isToday ? "today" : ""}" id="d-${d.date}">
      <summary>
        <div class="date-badge"><b>${md(d)}</b><small>週${esc(d.dow)}・D${i + 1}</small></div>
        <div class="day-head"><div class="city">${esc(d.city)}</div><div class="title">${esc(d.title)}</div></div>
        <span class="chev">›</span>
      </summary>
      ${d.hotel ? `<div class="hotel-line">🏨 今晚：${esc(d.hotel)}</div>` : ""}
      <ol class="timeline">${items}</ol>
    </details>`;
  }).join("");

  // 旅行中只展開今天；其他時候全部展開
  document.querySelectorAll(".day").forEach((el) => {
    el.open = dayIdx < 0 || el.id === "d-" + todayJP;
  });

  // 點日期 chip：展開並捲動過去
  $("#day-chips").addEventListener("click", (e) => {
    const a = e.target.closest("a.chip");
    if (!a) return;
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    target.open = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // 住宿
  $("#hotels").innerHTML = HOTELS.map((h) => `<div class="card">
    <div class="meta">${esc(h.date)}・${h.nights} 晚</div>
    <div class="name">${esc(h.name)}</div>
    <div class="meta">${esc(h.jp)}</div>
    <p class="note">${esc(h.note)}</p>
    <div class="links">${linkBtn("📍 地圖／導航", h.map, "map")}</div>
  </div>`).join("");

  // 交通
  $("#reservations").innerHTML = RESERVATIONS.map((r) => `<div class="card">
    <div class="meta">${esc(r.title)}</div>
    <div class="code">${esc(r.code)}</div>
    <table class="rows">${r.rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
    ${r.link ? `<div class="links">${linkBtn(r.link[0], r.link[1])}${r.link2 ? linkBtn(r.link2[0], r.link2[1]) : ""}</div>` : ""}
  </div>`).join("");
  $("#drive-link").innerHTML = linkBtn(DRIVE_LINK[0] + " ↗", DRIVE_LINK[1]);
  $("#transport-notes").innerHTML = TRANSPORT_NOTES.map((n) => `<li>${esc(n)}</li>`).join("");
  $("#transport-list").innerHTML = DAYS.flatMap((d) =>
    d.items.filter((it) => it.train).map((it) => `<div class="card">
      <div class="meta">${md(d)}（${esc(d.dow)}）・${esc(it.t)}</div>
      <div class="name">${esc(it.title)}</div>
      <ul class="note" style="padding-left:18px;margin:6px 0 0">${(it.notes || []).map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
    </div>`)
  ).join("");
  $("#transport-links").innerHTML = TRANSPORT_LINKS.map(([l, u]) => linkBtn(l + " ↗", u)).join("");

  // 清單（勾選狀態存在手機上）
  const KEY = "shikoku2026-checks";
  const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
  $("#checklists").innerHTML = CHECKLISTS.map((g, gi) => `<div class="card checklist">
    <div class="name">${esc(g.title)}</div>
    ${g.items.map((it, ii) => {
      const id = `c${gi}-${ii}`;
      return `<label><input type="checkbox" data-id="${id}" ${saved[id] ? "checked" : ""}><span>${esc(it)}</span></label>`;
    }).join("")}
  </div>`).join("");
  $("#checklists").addEventListener("change", (e) => {
    const id = e.target.dataset.id;
    if (!id) return;
    saved[id] = e.target.checked;
    localStorage.setItem(KEY, JSON.stringify(saved));
  });
  $("#reset-checks").addEventListener("click", () => {
    if (!confirm("確定要清除所有勾選嗎？")) return;
    localStorage.removeItem(KEY);
    document.querySelectorAll("#checklists input").forEach((i) => (i.checked = false));
  });

  // 分頁切換
  document.querySelectorAll(".tabbar button").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".tabbar button").forEach((x) => x.classList.toggle("active", x === b));
      document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.id === "tab-" + b.dataset.tab));
      window.scrollTo(0, 0);
    })
  );

  // 旅行中自動捲到今天
  if (dayIdx >= 0) {
    setTimeout(() => document.getElementById("d-" + todayJP).scrollIntoView({ block: "start" }), 50);
  }

  // 離線快取
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js");
  }
})();
