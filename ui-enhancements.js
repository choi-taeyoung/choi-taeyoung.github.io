import Experience from "./Experience/Experience.js";

/**
 * 1) 좌측 상단 섹션 빠른 이동 네비게이션 (.quick-nav)
 * 2) 프로젝트 카드 내 컴팩트 미디어 전환 탭 (.project-showcase)
 * 3) 페이지 이탈 없는 이미지 확대 라이트박스 (.image-lightbox)
 */
export default function setupUiEnhancements() {
  setupQuickNav();
  setupMediaShowcases();
  setupImageLightbox();
}

function setupQuickNav() {
  const navButtons = document.querySelectorAll("[data-jump-target]");
  if (!navButtons.length) return;

  function scrollToTarget(selector) {
    // 열려 있는 드로어나 라이트박스가 있으면 먼저 닫는다
    const closeLightboxBtn = document.querySelector(".image-lightbox:not([hidden]) [data-lightbox-close]");
    if (closeLightboxBtn) closeLightboxBtn.click();
    const closeCaseBtn = document.querySelector(".case-overlay:not([hidden]) [data-case-close]");
    if (closeCaseBtn) closeCaseBtn.click();

    const exp = Experience.instance;
    const neededSkip = Boolean(exp && exp.preloader && !exp.controls);
    if (neededSkip) {
      exp.preloader.skipToReady();
    }

    const performScroll = () => {
      const targetEl = selector === "top" ? null : document.querySelector(selector);
      const asscroll = exp && exp.controls && exp.controls.asscroll;

      if (asscroll && asscroll.isScrollJacking) {
        const targetY = targetEl
          ? Math.max(0, targetEl.getBoundingClientRect().top + asscroll.currentPos - 118)
          : 0;
        asscroll.scrollTo(targetY);
      } else {
        const targetY = targetEl
          ? Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 104)
          : 0;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    };

    if (neededSkip) {
      // Controls 생성 직후 requestAnimationFrame 안에서 asscroll.enable()이 돌므로 2프레임 뒤 이동
      requestAnimationFrame(() => {
        requestAnimationFrame(performScroll);
      });
    } else {
      performScroll();
    }
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      scrollToTarget(btn.getAttribute("data-jump-target"));
    });
  });

  // 현재 보고 있는 섹션 표시
  const observed = [
    { key: "top", el: document.querySelector(".hero") },
    { key: "#section-about", el: document.querySelector(".first-section") },
    { key: "#section-work", el: document.querySelector(".second-section") },
    { key: "#section-contact", el: document.querySelector(".third-section") },
  ].filter((item) => item.el);

  if ("IntersectionObserver" in window && observed.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const matched = observed.find((item) => item.el === visible.target);
        if (!matched) return;
        navButtons.forEach((btn) => {
          const active = btn.getAttribute("data-jump-target") === matched.key;
          btn.classList.toggle("is-current", active);
        });
      },
      { threshold: [0.08, 0.25, 0.5] }
    );
    observed.forEach((item) => observer.observe(item.el));
  }
}

function setupMediaShowcases() {
  document.querySelectorAll(".project-showcase").forEach((showcase) => {
    const tabs = showcase.querySelectorAll(".showcase-tab");
    const slides = showcase.querySelectorAll(".showcase-slide");

    tabs.forEach((tab, targetIdx) => {
      tab.addEventListener("click", () => {
        tabs.forEach((btn, idx) => {
          const active = idx === targetIdx;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });

        slides.forEach((slide, idx) => {
          const active = idx === targetIdx;
          slide.classList.toggle("is-active", active);
          slide.hidden = !active;
          const video = slide.querySelector("video");
          if (video) {
            if (active) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          }
        });
      });
    });
  });
}

function setupImageLightbox() {
  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox asscroll-block";
  lightbox.setAttribute("hidden", "");
  lightbox.innerHTML = `
    <div class="image-lightbox-backdrop" data-lightbox-close></div>
    <figure class="image-lightbox-stage" role="dialog" aria-modal="true" aria-label="화면 크게 보기">
      <button type="button" class="image-lightbox-close" data-lightbox-close aria-label="확대 화면 닫기">✕ 닫기</button>
      <img class="image-lightbox-img" src="" alt="" />
      <figcaption class="image-lightbox-cap"></figcaption>
    </figure>
  `;
  document.body.appendChild(lightbox);

  const imgEl = lightbox.querySelector(".image-lightbox-img");
  const capEl = lightbox.querySelector(".image-lightbox-cap");
  let lastFocused = null;

  lightbox.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
  lightbox.addEventListener("touchmove", (e) => e.stopPropagation(), { passive: true });

  function openLightbox(src, alt, captionText, trigger) {
    lastFocused = trigger || document.activeElement;
    if (lightbox.parentNode === document.body && document.body.lastElementChild !== lightbox) {
      document.body.appendChild(lightbox);
    }
    imgEl.src = src;
    imgEl.alt = alt || "";
    capEl.textContent = captionText || alt || "";
    capEl.hidden = !capEl.textContent;
    lightbox.removeAttribute("hidden");
  }

  function closeLightbox() {
    if (lightbox.hasAttribute("hidden")) return;
    lightbox.setAttribute("hidden", "");
    imgEl.removeAttribute("src");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus({ preventScroll: true });
      lastFocused = null;
    }
  }

  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-lightbox-close]");
    if (closeBtn) {
      e.preventDefault();
      closeLightbox();
      return;
    }

    // 새 탭 강제 열기(Cmd/Ctrl 클릭)는 브라우저 기본 동작 존중
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const figureLink = e.target.closest("a.project-figure-link, .cs-fig a");
    if (figureLink) {
      const href = figureLink.getAttribute("href");
      if (href && /\.(webp|png|jpg|jpeg)$/i.test(href)) {
        e.preventDefault();
        const innerImg = figureLink.querySelector("img");
        const fig = figureLink.closest("figure");
        const figCap = fig ? fig.querySelector("figcaption") : null;
        openLightbox(
          href,
          innerImg ? innerImg.alt : "",
          figCap ? figCap.textContent.trim() : "",
          figureLink
        );
      }
    }
  });

  // 라이트박스가 열려 있을 때는 ESC가 드로어까지 닫지 않고 라이트박스만 닫도록 캡처 단계에서 먼저 처리
  window.addEventListener(
    "keydown",
    (e) => {
      if (lightbox.hasAttribute("hidden")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeLightbox();
      }
    },
    true
  );
}
