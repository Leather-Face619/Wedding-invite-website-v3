/* =========================================================
   ROYAL RAJPUTANA — script.js  (GSAP + ScrollTrigger)
   ========================================================= */
(function () {
  "use strict";
  gsap.registerPlugin(ScrollTrigger);

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const NS = "http://www.w3.org/2000/svg";

  /* ---------------------------------------------------------
     DATA — edit here
     --------------------------------------------------------- */
  const MUHURAT = "2027-03-12T11:30:00+05:30";
  const COUPLE = "Aarav & Meera";

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21c0-6 0-10 0-12M12 13c-5 0-8-3-8-8 5 0 8 3 8 8zm0-2c4 0 7-2.5 7-7-4 0-7 2.5-7 7z"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z"/><path d="M12 22c-2 0-3-1.5-3-3.5S12 14 12 14s3 2.5 3 4.5-1 3.5-3 3.5z"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2 5.5L19.5 10.5 14 12.5 12 18l-2-5.5L4.5 10.5 10 8.5z"/><path d="M19 3v4M17 5h4M5 17v4M3 19h4"/></svg>'
  };
  const I = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    dress: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6l-1 5 5 13H5l5-13z"/></svg>',
    food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 0-3 3-3 6s1 4 3 4v8"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l18-8-8 18-2-8z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>'
  };

  const EVENTS = [
    {
      key: "haldi", tag: "01 · Haldi", deva: "(हल्दी)", icon: "sun",
      title: "Golden Hues of Turmeric & Mangalashtak",
      line: "An auspicious morning of fragrant haldi ubtan, fresh marigold showers, folk tunes and a mother's blessings.",
      when: "Wednesday, 10 March 2027", time: "10:00 AM onwards", iso: "2027-03-10T10:00:00+05:30",
      venue: "Deshpande Residence", city: "Pune, Maharashtra", dress: "Shades of yellow",
      theme: { bg: "#FFFDF3", border: "rgba(230,126,34,.45)", accent: "#E67E22", title: "#4A0512", soft: "#FAF2DA", cal: "linear-gradient(to right,#D4AF37,#E5C158)", calFg: "#3B0710" }
    },
    {
      key: "mehendi", tag: "02 · Mehendi", deva: "(मेहंदी की रात)", icon: "leaf",
      title: "Intricate Henna, Flute Melodies & High Tea",
      line: "Heirloom henna designs under shamianas, jasmine in the air, soulful folk melodies and high-tea delicacies.",
      when: "Wednesday, 10 March 2027", time: "4:00 PM onwards", iso: "2027-03-10T16:00:00+05:30",
      venue: "The Courtyard", city: "Pune, Maharashtra", dress: "Greens & florals",
      theme: { bg: "#F6FAF5", border: "rgba(30,70,32,.28)", accent: "#1E4620", title: "#1E4620", soft: "#EAF2EA", cal: "#1E4620", calFg: "#FFFFFF" }
    },
    {
      key: "sangeet", tag: "03 · Sangeet", deva: "(संगीत संध्या)", icon: "music",
      title: "Ghungroo, Dhol & a Royal Gala",
      line: "Family dance face-offs, celebratory toasts and live dhol beats under palace chandeliers.",
      when: "Thursday, 11 March 2027", time: "7:30 PM onwards", iso: "2027-03-11T19:30:00+05:30",
      venue: "The Westin Ballroom", city: "Pune, Maharashtra", dress: "Indo-western glam",
      theme: { bg: "#FAF5FB", border: "rgba(123,17,35,.22)", accent: "#7B1123", title: "#4A0512", soft: "#F5ECF4", cal: "#7B1123", calFg: "#FFE79A" }
    },
    {
      key: "wedding", tag: "04 · Wedding", deva: "(पाणिग्रहण संस्कार)", icon: "flame",
      title: "Saat Phere, Saptapadi & Kanyadaan",
      line: "The eternal Vedic union around the sacred Agni — the Baraat, Jaimala and Mangalashtak, followed by a feast.",
      when: "Friday, 12 March 2027", time: "11:30 AM onwards", iso: "2027-03-12T11:30:00+05:30",
      venue: "Shubh Vivah Lawns", city: "Pune, Maharashtra", dress: "Traditional", note: "Muhurat at 12:15 pm · Lunch to follow",
      theme: { bg: "linear-gradient(135deg,#FFFDF8,#FDF3E0 60%,#FAF0D7)", border: "#D4AF37", accent: "#9B111E", title: "#4A0512", soft: "#FFF8E8", cal: "#7B1123", calFg: "#FFE79A" }
    },
    {
      key: "reception", tag: "05 · Reception", deva: "(स्नेह मिलन)", icon: "sparkle",
      title: "An Evening Under Starlit Canopies",
      line: "A grand royal reception with music, felicitations and an imperial banquet.",
      when: "Friday, 12 March 2027", time: "7:30 PM onwards", iso: "2027-03-12T19:30:00+05:30",
      venue: "Shubh Vivah Lawns", city: "Pune, Maharashtra", dress: "Black tie · Indian formal",
      theme: { bg: "#FFFDF6", border: "rgba(212,175,55,.6)", accent: "#4A0512", title: "#4A0512", soft: "#FBF4E2", cal: "linear-gradient(to right,#D4AF37,#E5C158)", calFg: "#3B0710" }
    }
  ];

  function gcal(title, iso, hours, location) {
    const s = new Date(iso), e = new Date(s.getTime() + hours * 36e5);
    const f = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(title) +
      "&dates=" + f(s) + "/" + f(e) + "&location=" + encodeURIComponent(location || "");
  }

  /* ---------------------------------------------------------
     MOTIF SVGs for event cards
     --------------------------------------------------------- */
  function marigold(cx, cy, r, cls) {
    let p = "";
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      p += `<circle cx="${(cx + Math.cos(a) * r * .62).toFixed(1)}" cy="${(cy + Math.sin(a) * r * .62).toFixed(1)}" r="${(r * .38).toFixed(1)}" fill="${i % 2 ? "#F39C12" : "#E67E22"}"/>`;
    }
    return `<g class="${cls}" style="transform-origin:${cx}px ${cy}px">${p}<circle cx="${cx}" cy="${cy}" r="${r * .45}" fill="#F7B731"/><circle cx="${cx}" cy="${cy}" r="${r * .2}" fill="#C0610E"/></g>`;
  }
  const MOTIFS = {
    haldi: () => `<svg class="motif" width="112" height="96" viewBox="0 0 112 96">${marigold(80, 26, 22, "spin")}${marigold(44, 18, 14, "spin")}${marigold(96, 62, 12, "spin")}${marigold(60, 52, 9, "spin")}</svg>`,
    mehendi: () => `<svg class="motif" width="208" height="78" viewBox="0 0 208 78"><path class="vine" d="M206 6C170 10 160 40 130 30S90 8 60 24 20 40 4 30" fill="none" stroke="#2F6B32" stroke-width="1.6" opacity=".55"/>${[30, 70, 110, 150, 185].map((x, i) => `<path class="vleaf" d="M${x} ${i % 2 ? 26 : 20}c6-8 14-8 16-4-6 6-12 7-16 4z" fill="#3E8A3F" opacity=".55"/>`).join("")}${[50, 130].map(x => `<circle cx="${x}" cy="22" r="3" fill="#F4F1E1" stroke="#2F6B32" stroke-width=".8" opacity=".8"/>`).join("")}</svg>`,
    sangeet: () => `<svg class="motif" width="200" height="70" viewBox="0 0 200 70"><path d="M2 8Q100 52 198 8" fill="none" stroke="#C9A34E" stroke-width="1" opacity=".7"/>${Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10, x = 2 + 196 * t, y = 8 + 88 * t * (1 - t); return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 7}" stroke="#C9A34E" stroke-width=".8"/><circle class="bulb" cx="${x}" cy="${y + 11}" r="4" fill="#FFD66B"/>`; }).join("")}</svg>`,
    wedding: () => `<svg class="motif" width="110" height="100" viewBox="0 0 110 100"><circle cx="70" cy="40" r="32" fill="#FFD66B" opacity=".18" class="glow"/><g class="agni" style="transform-origin:70px 66px"><path d="M70 14c10 14 16 24 16 36a16 16 0 0 1-32 0c0-8 4-14 8-20 0 6 2 10 5 12-1-10 1-18 3-28z" fill="#E67E22" opacity=".55"/><path d="M70 36c5 7 8 12 8 18a8 8 0 0 1-16 0c0-5 3-11 8-18z" fill="#FFD66B" opacity=".7"/></g><path d="M44 72h52l-6 8H50z" fill="#C9A34E" opacity=".5"/></svg>`,
    reception: () => `<svg class="motif" width="120" height="90" viewBox="0 0 120 90">${[[90, 22, 9], [60, 14, 5], [104, 54, 6], [72, 44, 4], [40, 30, 3.5]].map(([x, y, r]) => `<path class="star" style="transform-origin:${x}px ${y}px" d="M${x} ${y - r * 2}L${x + r * .5} ${y - r * .5}L${x + r * 2} ${y}L${x + r * .5} ${y + r * .5}L${x} ${y + r * 2}L${x - r * .5} ${y + r * .5}L${x - r * 2} ${y}L${x - r * .5} ${y - r * .5}Z" fill="#D4AF37" opacity=".75"/>`).join("")}</svg>`
  };

  /* ---------------- Render events ---------------- */
  $("#events").innerHTML = EVENTS.map(e => {
    const t = e.theme;
    const place = `${e.venue}, ${e.city}`;
    return `
    <article class="event ev-${e.key}" style="--ev-bg:${t.bg};--ev-border:${t.border};--ev-accent:${t.accent};--ev-title:${t.title};--ev-soft:${t.soft};--ev-cal:${t.cal};--ev-cal-fg:${t.calFg}">
      ${MOTIFS[e.key]()}
      <div class="ev-top">
        <span class="ev-tag"><span class="ls">${e.tag}</span><span class="deva">${e.deva}</span></span>
        <span class="ev-icon">${ICONS[e.icon]}</span>
      </div>
      <h3 class="ev-title">${e.title}</h3>
      <p class="ev-line">${e.line}</p>
      <div class="ev-details">
        <p>${I.clock}<span><b>${e.when}</b> · ${e.time}</span></p>
        <p>${I.pin}<span><b>${e.venue}</b>, ${e.city}</span></p>
        ${e.note ? `<p class="note">${I.food}<span>${e.note}</span></p>` : ""}
        <p class="dress">${I.dress}<span>Poshak / Dress Code: ${e.dress}</span></p>
      </div>
      <div class="ev-actions">
        <a class="ev-btn dir ls" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}" target="_blank" rel="noopener">${I.nav}Directions</a>
        <a class="ev-btn cal ls" href="${gcal(e.title + " — " + COUPLE, e.iso, 3, place)}" target="_blank" rel="noopener">${I.cal}Calendar</a>
      </div>
    </article>`;
  }).join("");

  // motif idle animations
  gsap.to(".motif .spin", { rotation: 360, duration: 24, repeat: -1, ease: "none" });
  gsap.to(".motif .bulb", { opacity: .35, duration: .8, repeat: -1, yoyo: true, stagger: { each: .15, from: "random" } });
  gsap.to(".motif .agni", { scaleY: 1.1, scaleX: .94, duration: .5, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(".motif .glow", { opacity: .32, scale: 1.1, transformOrigin: "50% 50%", duration: 1.4, repeat: -1, yoyo: true });
  gsap.to(".motif .star", { scale: .5, opacity: .3, duration: 1.2, repeat: -1, yoyo: true, stagger: { each: .3, from: "random" } });
  gsap.to(".motif .vleaf", { rotation: 8, transformOrigin: "0% 100%", duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: .3 });

  /* ---------------------------------------------------------
     GARLAND
     --------------------------------------------------------- */
  (function garland() {
    const svg = $("#garland");
    let html = `<path d="M0 4Q220 22 440 4" fill="none" stroke="#7A5A12" stroke-width="1.2"/>`;
    const n = 20;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = 440 * t, y = 4 + 36 * t * (1 - t);
      if (i % 2 === 0) {
        html += marigold(+x.toFixed(1), +y.toFixed(1), 5.5, "gm");
      } else {
        const len = 10 + (i % 3) * 5;
        html += `<g class="drop" style="transform-origin:${x}px ${y}px">
          <line x1="${x}" y1="${y}" x2="${x}" y2="${y + len}" stroke="#7A5A12" stroke-width=".8"/>
          <path d="M${x} ${y + 2}c-6 2-8 7-5 10 3-2 5-6 5-10zM${x} ${y + 2}c6 2 8 7 5 10-3-2-5-6-5-10z" fill="#2E7D32"/>
          <circle cx="${x}" cy="${y + len + 3}" r="3" fill="${i % 4 === 1 ? "#E74C3C" : "#F7B731"}"/>
        </g>`;
      }
    }
    svg.innerHTML = html;
    $$(".drop", svg).forEach((d, i) => {
      gsap.fromTo(d, { rotation: -6 }, { rotation: 6, duration: rand(1.6, 2.4), repeat: -1, yoyo: true, ease: "sine.inOut", delay: i * .1 });
    });
  })();

  /* ---------------------------------------------------------
     PETAL SKY + GOLD DUST
     --------------------------------------------------------- */
  (function petals() {
    const sky = $("#petalSky");
    const colors = ["#B3122A", "#D4AF37", "#E67E22", "#C0392B", "#F5D77F"];
    for (let i = 0; i < 16; i++) {
      const s = rand(7, 13), c = colors[i % colors.length];
      const el = document.createElementNS(NS, "svg");
      el.setAttribute("viewBox", "0 0 20 20");
      el.setAttribute("width", s); el.setAttribute("height", s);
      el.classList.add("sky-petal");
      el.innerHTML = `<path d="M10 1C15 5 15 14 10 19 5 14 5 5 10 1z" fill="${c}" opacity=".85"/>`;
      sky.appendChild(el);
      fall(el, true);
    }
    function fall(el, first) {
      const W = innerWidth, H = innerHeight;
      gsap.set(el, { x: rand(0, W), y: first ? rand(-H, H * .6) : -30, rotation: rand(0, 360) });
      gsap.to(el, {
        y: H + 40, x: "+=" + rand(-90, 90), rotation: "+=" + rand(200, 520),
        duration: rand(9, 17), ease: "none", onComplete: () => fall(el, false)
      });
    }

    const dust = $("#dust");
    const dcol = ["rgba(230,126,34,.85)", "rgba(212,175,55,.8)", "rgba(155,17,30,.6)", "#FFE79A", "rgba(229,193,88,.9)", "rgba(212,175,55,.7)"];
    dcol.forEach((c, i) => {
      const s = rand(6, 18);
      const d = document.createElement("span");
      d.className = "float";
      d.style.cssText = `width:${s}px;height:${s}px;background:${c};left:${rand(4, 92)}%;top:${rand(30, 90)}%;opacity:.5`;
      dust.appendChild(d);
      gsap.to(d, { y: rand(-40, -15), x: rand(-15, 15), opacity: rand(.2, .7), duration: rand(3, 6), repeat: -1, yoyo: true, ease: "sine.inOut", delay: i * .4 });
    });
  })();

  /* ---------------------------------------------------------
     INTRO
     --------------------------------------------------------- */
  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".toran", { y: -80, duration: .9 })
    .from(".toran > *", { opacity: 0, y: -8, stagger: .12, duration: .5 }, .3)
    .from("#garland", { opacity: 0, y: -14, duration: .7 }, .6)
    .from(".status", { opacity: 0, y: 10, duration: .6 }, .8)
    .from(".env", { y: 70, opacity: 0, rotationX: 12, duration: 1.1 }, .85)
    .from("#seal", { scale: 0, rotation: -90, duration: .9, ease: "back.out(1.8)" }, 1.4);

  gsap.to(".seal-wax", { rotation: 4, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });

  /* ---------------------------------------------------------
     UNSEAL / RE-SEAL
     --------------------------------------------------------- */
  let sealed = true, busy = false;
  gsap.set("#flap", { transformPerspective: 900 });

  function burst() {
    const box = $("#burst");
    box.innerHTML = "";
    for (let i = 0; i < 18; i++) {
      const isMari = i % 2 === 0;
      const s = isMari ? rand(12, 24) : rand(14, 26);
      const el = document.createElementNS(NS, "svg");
      el.setAttribute("viewBox", "0 0 20 20");
      el.setAttribute("width", s); el.setAttribute("height", s);
      el.innerHTML = isMari
        ? `<circle cx="10" cy="10" r="8" fill="#E67E22"/><circle cx="10" cy="10" r="5" fill="#F7B731"/><circle cx="10" cy="10" r="2" fill="#C0610E"/>`
        : `<path d="M10 1C15 5 15 14 10 19 5 14 5 5 10 1z" fill="#B3122A"/>`;
      box.appendChild(el);
      const a = rand(0, Math.PI * 2), d = rand(70, 190);
      gsap.fromTo(el, { x: -s / 2, y: -s / 2, scale: .2, opacity: 1, rotation: 0 }, {
        x: Math.cos(a) * d - s / 2, y: Math.sin(a) * d - s / 2 + 40, scale: 1, rotation: rand(-360, 360),
        opacity: 0, duration: rand(1, 1.6), ease: "power3.out"
      });
    }
  }

  function setStatus(open) {
    $("#statusText").textContent = open ? "Patrika Unveiled" : "Shubh Vivah Nimantran Patrika";
    $("#toggleText").textContent = open ? "Re-seal" : "Unseal Patrika";
  }

  function unseal() {
    if (!sealed || busy) return;
    busy = true;
    gsap.killTweensOf(".seal-wax");
    const tl = gsap.timeline({
      onComplete() {
        sealed = false; busy = false;
        ScrollTrigger.refresh();
      }
    });
    tl.to(".seal-wax", { scale: 1.15, duration: .15, ease: "power2.out" })
      .to("#seal", { scale: 0, rotation: 60, opacity: 0, duration: .45, ease: "back.in(2)" })
      .add(burst, "<.1")
      .to("#flap", { rotationX: 180, duration: 1, ease: "power3.inOut" }, "<.15")
      .to("#flap", { opacity: 0, duration: .3 }, ">-.3")
      .to("#letter", { borderRadius: "200px 200px 15px 15px", paddingTop: 120, duration: .9, ease: "power3.inOut" }, "<-.5")
      .to("#letterMore", { height: "auto", duration: 1, ease: "power3.inOut" }, "<.2")
      .from(".more-inner > *", { y: 20, opacity: 0, stagger: .1, duration: .6, ease: "power2.out" }, "<.3")
      .add(() => {
        setStatus(true);
        gsap.set("#after", { display: "block" });
        initReveals();
        ScrollTrigger.refresh();
      }, "<");
  }

  function reseal() {
    if (sealed || busy) return;
    busy = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
    gsap.timeline({
      delay: .3,
      onComplete() {
        sealed = true; busy = false;
        gsap.to(".seal-wax", { rotation: 4, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
    })
      .to("#letterMore", { height: 0, duration: .8, ease: "power3.inOut" })
      .add(() => { gsap.set("#after", { display: "none" }); ScrollTrigger.refresh(); setStatus(false); })
      .to("#letter", { borderRadius: "22px 22px 15px 15px", paddingTop: 178, duration: .8, ease: "power3.inOut" }, "<")
      .set("#flap", { opacity: 1 })
      .to("#flap", { rotationX: 0, duration: .9, ease: "power3.inOut" }, "<")
      .fromTo("#seal", { scale: 0, rotation: -60, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: .7, ease: "back.out(2)" }, "-=.2");
  }

  $("#seal").addEventListener("click", unseal);
  $("#statusToggle").addEventListener("click", () => (sealed ? unseal() : reseal()));
  $("#reseal2").addEventListener("click", reseal);
  $("#viewUtsav").addEventListener("click", () => $("#dateSec").scrollIntoView({ behavior: "smooth" }));
  $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------------------------------------------------------
     SCROLL REVEALS
     --------------------------------------------------------- */
  // created on first unseal (content is display:none before that)
  let revealsReady = false;
  function initReveals() {
  if (revealsReady) return;
  revealsReady = true;
  $$(".rise").forEach(el => {
    gsap.from(el, { y: 40, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  $$(".event").forEach(el => {
    gsap.from(el, { y: 50, opacity: 0, scale: .97, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });
  gsap.fromTo("#stem", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#story", start: "top 75%", end: "bottom 60%", scrub: true } });
  $$(".chapter").forEach(el => {
    gsap.from(el, { x: 30, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    gsap.from($(".knot", el), { scale: 0, duration: .6, ease: "back.out(2.5)", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  }

  /* ---------------------------------------------------------
     SCRATCH CARD
     --------------------------------------------------------- */
  const foil = $("#foil");
  const ctx = foil.getContext("2d", { willReadFrequently: true });
  let fw = 0, fh = 0, dpr = 1, revealed = false, drawing = false, last = null, moves = 0;

  function sizeFoil() {
    const r = foil.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    fw = r.width; fh = r.height;
    foil.width = Math.round(fw * dpr); foil.height = Math.round(fh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!revealed) drawFoil();
  }

  function drawFoil() {
    const w = fw, h = fh;
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#B8862B"); g.addColorStop(.25, "#F5D77F"); g.addColorStop(.5, "#D4AF37");
    g.addColorStop(.72, "#FFE79A"); g.addColorStop(1, "#A8781F");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

    // diamond lattice
    ctx.strokeStyle = "rgba(138,100,32,.35)"; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = -h; i < w + h; i += 18) { ctx.moveTo(i, 0); ctx.lineTo(i + h, h); ctx.moveTo(i + h, 0); ctx.lineTo(i, h); }
    ctx.stroke();
    // sparkle grain
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${rand(.1, .5)})`;
      ctx.fillRect(rand(0, w), rand(0, h), 1, 1);
    }
    // frame
    ctx.strokeStyle = "#7B1123"; ctx.lineWidth = 2.5; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = "rgba(123,17,35,.4)"; ctx.lineWidth = 1; ctx.strokeRect(15, 15, w - 30, h - 30);
    ctx.fillStyle = "#7B1123";
    [[10, 10], [w - 10, 10], [10, h - 10], [w - 10, h - 10]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x + 6, y); ctx.lineTo(x, y + 6); ctx.lineTo(x - 6, y); ctx.closePath(); ctx.fill();
    });
    // centre medallion
    const cx = w / 2, cy = h / 2, r = Math.min(w, h) * .34;
    const rg = ctx.createRadialGradient(cx - r * .3, cy - r * .3, r * .1, cx, cy, r);
    rg.addColorStop(0, "#A3152A"); rg.addColorStop(.6, "#7B1123"); rg.addColorStop(1, "#5C0B18");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#FFE79A"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, r - 5, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = "#FFE79A"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `${Math.round(r * .15)}px 'Rozha One', serif`;
    ctx.fillText("॥ शुभ लग्न मुहूर्त ॥", cx, cy - r * .42);
    ctx.font = `${Math.round(r * .26)}px 'Rozha One', serif`;
    ctx.fillText("॥ श्री ॥", cx, cy - r * .08);
    ctx.font = `600 ${Math.round(r * .085)}px 'Cinzel', serif`;
    ctx.fillText("SCRATCH WITH COIN / FINGER", cx, cy + r * .3);
    ctx.fillStyle = "#F5D77F";
    ctx.fillText("✦ REVEAL SACRED DATE ✦", cx, cy + r * .48);
  }

  function pos(e) {
    const r = foil.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function scratchAt(p) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 40;
    ctx.beginPath();
    if (last) { ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(p.x, p.y, 20, 0, Math.PI * 2); ctx.fill();
    last = p;
    if (++moves % 6 === 0) checkPct();
  }
  function checkPct() {
    const data = ctx.getImageData(0, 0, foil.width, foil.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) { total++; if (data[i] < 128) clear++; }
    const pct = Math.round((clear / total) * 100);
    setPct(pct);
    if (pct >= 55) revealAll();
  }
  function setPct(p) {
    $("#scratchFill").style.width = p + "%";
    $("#scratchPct").textContent = p + "%";
  }

  foil.addEventListener("pointerdown", e => {
    if (revealed) return;
    drawing = true; last = null;
    foil.setPointerCapture(e.pointerId);
    scratchAt(pos(e));
  });
  foil.addEventListener("pointermove", e => { if (drawing && !revealed) scratchAt(pos(e)); });
  ["pointerup", "pointercancel", "pointerleave"].forEach(t => foil.addEventListener(t, () => {
    if (drawing && !revealed) checkPct();
    drawing = false; last = null;
  }));

  function sparks() {
    const box = $("#sparks");
    box.innerHTML = "";
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      box.appendChild(s);
      gsap.fromTo(s, { left: "50%", top: "50%", scale: rand(.4, 1.2), opacity: 1 }, {
        left: rand(0, 100) + "%", top: rand(0, 100) + "%", opacity: 0, duration: rand(.8, 1.6), ease: "power2.out"
      });
    }
  }

  function revealAll() {
    if (revealed) return;
    revealed = true; drawing = false;
    setPct(100);
    gsap.to(foil, { opacity: 0, duration: .7, onComplete: () => (foil.style.pointerEvents = "none") });
    sparks();
    gsap.from("#reveal > *:not(.watermark)", { y: 16, opacity: 0, scale: .94, stagger: .08, duration: .6, ease: "back.out(1.6)", delay: .2 });
  }
  function resetFoil() {
    revealed = false; moves = 0;
    gsap.killTweensOf(foil);
    gsap.set(foil, { opacity: 1 });
    foil.style.pointerEvents = "auto";
    drawFoil(); setPct(0);
  }
  $("#revealNow").addEventListener("click", revealAll);
  $("#resetFoil").addEventListener("click", resetFoil);

  // the scratch card lives inside a hidden block until unsealed → size it when visible
  new ResizeObserver(() => sizeFoil()).observe(foil);
  if (document.fonts) document.fonts.ready.then(() => { if (!revealed) sizeFoil(); });

  /* ---------------------------------------------------------
     COUNTDOWN
     --------------------------------------------------------- */
  const target = new Date(MUHURAT).getTime();
  const pad = n => String(n).padStart(2, "0");
  const cells = { d: $('[data-k="d"]'), h: $('[data-k="h"]'), m: $('[data-k="m"]'), s: $('[data-k="s"]') };
  function setVal(el, v) {
    if (el.textContent === v) return;
    el.textContent = v;
    gsap.fromTo(el, { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: "power2.out" });
  }
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    setVal(cells.d, pad(d)); setVal(cells.h, pad(h)); setVal(cells.m, pad(m)); setVal(cells.s, pad(s));
  }
  tick(); setInterval(tick, 1000);
  $("#muhuratCal").href = gcal("Vivah Muhurat — " + COUPLE, MUHURAT, 4, "Shubh Vivah Lawns, Pune, Maharashtra");

  /* ---------------------------------------------------------
     RSVP (front-end only)
     --------------------------------------------------------- */
  let choice = null;
  const nameIn = $("#rsvpName"), submit = $("#rsvpSubmit");
  const validate = () => { submit.disabled = !(nameIn.value.trim() && choice); };
  nameIn.addEventListener("input", validate);
  $$(".chip").forEach(c => c.addEventListener("click", () => {
    choice = c.dataset.v;
    $$(".chip").forEach(x => x.classList.toggle("active", x === c));
    gsap.fromTo(c, { scale: .94 }, { scale: 1, duration: .4, ease: "back.out(3)" });
    validate();
  }));
  $("#rsvpForm").addEventListener("submit", e => {
    e.preventDefault();
    if (submit.disabled) return;
    // TODO: send the response to your backend / Google Sheet here
    const name = nameIn.value.trim();
    $("#thanksTitle").textContent = choice === "yes" ? "Dhanyavaad!" : "Aapki kami khalegi";
    $("#thanksText").textContent = choice === "yes"
      ? `${name}, your presence will make our celebration complete.`
      : `${name}, thank you for your blessings — you'll be in our hearts.`;
    gsap.timeline()
      .to("#rsvpForm", { opacity: 0, y: -10, duration: .35 })
      .set("#rsvpForm", { display: "none" })
      .set("#thanks", { display: "block" })
      .from("#thanks > *", { y: 20, opacity: 0, scale: .9, stagger: .12, duration: .6, ease: "back.out(1.7)" })
      .add(() => ScrollTrigger.refresh());
  });
})();
