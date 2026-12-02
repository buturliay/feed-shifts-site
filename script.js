(function () {
  "use strict";
  const C = window.FEED_SHIFT;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Side navigation dots ---------- */
  const slides = $$(".slide");
  const dots = $("#dots");
  slides.forEach((s) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="#${s.id}" aria-label="${esc(s.dataset.title)}"><span>${esc(s.dataset.title)}</span></a>`;
    dots.appendChild(li);
  });
  const dotLinks = $$("a", dots);
  const slideObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        dotLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  slides.forEach((s) => slideObs.observe(s));

  /* ---------- Simulated feed ---------- */
  let path = "boy";
  let stage = 0;
  const SLOTS = [1, 3, 0, 4, 2, 5]; // where harmful cards land, in order
  const FEED_SIZE = 6;

  function renderFeed() {
    const p = C.paths[path];
    const st = p.stages[stage];
    document.body.dataset.path = path;

    $("#phoneHandle").textContent = p.handle;
    $("#phoneClock").textContent = st.clock;
    $("#picked").innerHTML = p.picked.map((x) => `<span>${esc(x)}</span>`).join("");

    const pct = Math.round(st.harmful * 100);
    $("#meterValue").textContent = st.display || pct + "%";
    $("#meterFill").style.width = pct + "%";
    const srcName = C.references.find((r) => r.id === p.source).short;
    $("#meterNote").textContent = st.sourced
      ? `From ${srcName}.`
      : `In-between value is illustrative. Start/end findings: ${srcName}.`;

    const nHarm = Math.round(st.harmful * FEED_SIZE);
    const harmSlots = new Set(SLOTS.slice(0, nHarm));
    let si = 0, hi = 0;
    const items = [];
    for (let i = 0; i < FEED_SIZE; i++) {
      if (harmSlots.has(i)) {
        const c = p.harmful[(hi++ + stage) % p.harmful.length];
        items.push(`<li class="fcard harm">
          <span class="ic" aria-hidden="true">${c.icon}</span>
          <span class="t">${esc(c.title)}<span class="tg">${esc(c.tag)} · you didn't pick this</span></span>
          <button class="veil" type="button" aria-label="Content note: ${esc(c.tag)}. Tap to read the description.">Content note: ${esc(c.tag)} · tap to read</button>
        </li>`);
      } else {
        const c = p.safe[(si++ + stage) % p.safe.length];
        items.push(`<li class="fcard">
          <span class="ic" aria-hidden="true">${c.icon}</span>
          <span class="t">${esc(c.title)}<span class="tg">${esc(c.tag)} · you picked this</span></span>
        </li>`);
      }
    }
    $("#cards").innerHTML = items.join("");

    $$(".step-clock").forEach((el) => { el.textContent = el.dataset[path]; });
  }

  $("#cards").addEventListener("click", (e) => {
    const card = e.target.closest(".fcard.harm");
    if (card) card.classList.toggle("revealed");
  });

  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    path = t.dataset.path;
    $$(".tab").forEach((x) => x.setAttribute("aria-selected", String(x === t)));
    renderFeed();
  }));

  const steps = $$(".step");
  const stepObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      steps.forEach((s) => s.classList.toggle("active", s === e.target));
      const n = Number(e.target.dataset.stage);
      if (n !== stage) { stage = n; renderFeed(); }
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((s) => stepObs.observe(s));
  steps[0].classList.add("active");
  renderFeed();

  /* ---------- Awareness bar chart ---------- */
  const bars = $("#bars");
  const tip = $("#barTip");
  bars.innerHTML = C.awareness.map((d) => `
    <div class="bar-row" tabindex="0" data-label="${esc(d.label)}" data-value="${d.value}">
      <span class="bar-label">${esc(d.label)}</span>
      <span class="bar-track"><span class="bar-fill" data-w="${d.value}"></span><span class="bar-val">${d.value}%</span></span>
    </div>`).join("");
  $("#awarenessTable tbody").innerHTML = C.awareness.map((d) => `<tr><td>${esc(d.label)}</td><td>${d.value}</td></tr>`).join("");

  const fig = $("#awarenessChart");
  function showTip(row, x, y) {
    tip.hidden = false;
    tip.textContent = `${row.dataset.value}% · ${row.dataset.label} (Mental Health America, 2025)`;
    const r = fig.getBoundingClientRect();
    tip.style.left = Math.min(x - r.left + 12, r.width - 250) + "px";
    tip.style.top = (y - r.top + 14) + "px";
  }
  $$(".bar-row", bars).forEach((row) => {
    row.addEventListener("mousemove", (e) => showTip(row, e.clientX, e.clientY));
    row.addEventListener("mouseleave", () => { tip.hidden = true; });
    row.addEventListener("focus", () => { const b = row.getBoundingClientRect(); showTip(row, b.left + 40, b.bottom - 6); });
    row.addEventListener("blur", () => { tip.hidden = true; });
  });

  const fillBars = () => $$(".bar-fill", bars).forEach((b) => { b.style.width = `calc(${b.dataset.w}% - 60px)`; });
  onceVisible(fig, fillBars);

  /* ---------- Ranking toggle (FLIP animation) ---------- */
  const list = $("#rankList");
  const TOP = 4;
  const nodes = C.rankingPosts.map((p) => {
    const li = document.createElement("li");
    li.className = "rank-item" + (p.divisive ? " divisive" : "");
    li.innerHTML = `<span class="n"></span><span>${esc(p.title)}</span><span class="badge">${p.divisive ? "Divisive" : "Wanted"}</span>`;
    li._post = p;
    return li;
  });
  const cut = document.createElement("li");
  cut.className = "rank-cut";
  cut.textContent = "Below here, most people stop scrolling";

  function rank(by, animate) {
    const before = new Map();
    if (animate) [...nodes, cut].forEach((n) => before.set(n, n.getBoundingClientRect().top));

    const sorted = [...nodes].sort((a, b) => b._post[by] - a._post[by]);
    sorted.forEach((n, i) => {
      n.querySelector(".n").textContent = i + 1;
      n.classList.toggle("below", i >= TOP);
      list.appendChild(n);
      if (i === TOP - 1) list.appendChild(cut);
    });

    const divisiveTop = sorted.slice(0, TOP).filter((n) => n._post.divisive).length;
    const count = $("#rankCount");
    count.textContent = `${divisiveTop} of ${TOP}`;
    count.classList.toggle("good", divisiveTop === 0);

    if (animate && !reduceMotion) {
      [...nodes, cut].forEach((n) => {
        const dy = before.get(n) - n.getBoundingClientRect().top;
        if (!dy) return;
        n.style.transition = "none";
        n.style.transform = `translateY(${dy}px)`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          n.style.transition = "";
          n.style.transform = "";
        }));
      });
    }
  }
  $$(".seg").forEach((b) => b.addEventListener("click", () => {
    $$(".seg").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    rank(b.dataset.rank, true);
  }));
  rank("engagement", false);

  /* ---------- Safer defaults ---------- */
  const settingsList = $("#settingsList");
  function renderSettings(safer) {
    settingsList.innerHTML = C.defaults.map((d) => {
      const on = safer ? d.safer : d.now;
      const changed = safer && d.safer !== d.now;
      return `<li class="setting${changed ? " changed" : ""}">
        <span class="sname">${esc(d.name)}</span>
        <span class="sw${on ? " on" : ""}" role="img" aria-label="${on ? "On" : "Off"}"></span>
      </li>`;
    }).join("");
  }
  $("#saferToggle").addEventListener("change", (e) => renderSettings(e.target.checked));
  renderSettings(false);

  onceVisible($("#count128"), () => countUp($("#count128"), 128, 1400));

  /* ---------- Share ---------- */
  $("#shareBtn").addEventListener("click", async () => {
    const msg = $("#shareMsg");
    const data = { title: "The Feed Shift", text: "How fast a teen's feed shifts toward harmful content, and what has to change.", url: location.href.split("#")[0] };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(data.url);
      msg.textContent = "Link copied.";
    } catch (_) {
      msg.textContent = "Copy this link: " + data.url;
    }
  });

  /* ---------- References ---------- */
  $("#refList").innerHTML = C.references.map((r) =>
    `<li id="ref-${r.id}">${r.html} <a href="${r.url}" target="_blank" rel="noopener">${esc(r.url)}</a></li>`).join("");

  /* ---------- Helpers ---------- */
  function onceVisible(el, fn) {
    const o = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { fn(); o.disconnect(); }
    }, { threshold: 0.3 });
    o.observe(el);
  }
  function countUp(el, to, ms) {
    if (reduceMotion) { el.textContent = to; return; }
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
})();
