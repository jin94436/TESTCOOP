/* 한국만화인협동조합 — 메인 인터랙션 */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Header: scroll shadow + mobile menu ---------- */
  const header = $("#header");
  const nav = $("#nav");
  const menuToggle = $("#menuToggle");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
  };
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", closeMenu));

  /* ---------- Hero: thumbnail → featured card ---------- */
  const thumbs = $$("#heroThumbs .thumb");
  const info = $(".feature-card__info");
  const fTags = $("#featureTags");
  const fTitle = $("#featureTitle");
  const fDesc = $("#featureDesc");
  const fDate = $("#featureDate");
  let heroIndex = 0;
  let heroTimer = null;

  function showSlide(i) {
    heroIndex = (i + thumbs.length) % thumbs.length;
    const t = thumbs[heroIndex];
    thumbs.forEach((el) => el.classList.toggle("is-active", el === t));
    info.classList.add("is-fading");
    setTimeout(() => {
      fTags.innerHTML = t.dataset.tags.split(",").map((tag) => `<span>${tag}</span>`).join("");
      fTitle.innerHTML = t.dataset.title;
      fDesc.textContent = t.dataset.desc;
      fDate.textContent = t.dataset.date;
      info.classList.remove("is-fading");
    }, 200);
  }
  function startAuto() {
    stopAuto();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heroTimer = setInterval(() => showSlide(heroIndex + 1), 5000);
  }
  function stopAuto() { if (heroTimer) clearInterval(heroTimer); }

  thumbs.forEach((t, i) =>
    t.addEventListener("click", () => {
      showSlide(i);
      startAuto();
    })
  );
  startAuto();

  /* ---------- Partners: infinite logo marquee ---------- */
  const track = $("#logoTrack");
  if (track) {
    const originals = Array.from(track.children);
    originals.forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      $$("img", clone).forEach((img) => (img.alt = ""));
      track.appendChild(clone);
    });
    const setup = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const distance = originals.reduce((w, el) => w + el.offsetWidth + gap, 0);
      track.style.setProperty("--marquee-distance", `-${distance}px`);
      track.style.setProperty("--marquee-duration", `${Math.round(distance / 50)}s`);
      track.classList.add("is-animated");
    };
    window.addEventListener("load", setup);
    window.addEventListener("resize", setup);
  }

  /* ---------- Education: target filter tabs ---------- */
  const programTabs = $$("#programTabs .chip");
  const programCards = $$("#programGrid .program-card");
  programTabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      programTabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      const f = tab.dataset.filter;
      programCards.forEach((card) =>
        card.classList.toggle("is-hidden", f !== "all" && card.dataset.target !== f)
      );
    })
  );

  /* ---------- Generic tab state (FAQ, News) ---------- */
  function bindTabs(selector) {
    const tabs = $$(selector);
    tabs.forEach((tab) =>
      tab.addEventListener("click", () =>
        tabs.forEach((t) => {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        })
      )
    );
  }
  bindTabs("#faqTabs .chip");
  bindTabs("#newsTabs button");

  /* ---------- FAQ accordion ---------- */
  const faqItems = $$("#faqList .faq-item");
  faqItems.forEach((item) => {
    const btn = $(".faq-q", item);
    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        $(".faq-q", other).setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
})();
