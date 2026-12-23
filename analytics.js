// 방문자 접속·열람 행동을 비동기(sendBeacon)로 조용히 수집하는 경량 모듈.
// setup.sh 실행 시 배포된 본인 전용 Cloudflare Worker 수집 주소가 아래 상수에 자동 입력된다.
const ANALYTICS_ENDPOINT = "https://ewvxhpanbjiydjfojcce.supabase.co/functions/v1/visitor-log/collect";

const PROJECT_NAMES = {
  papyrus: "Papyrus",
  bodumcare: "보듬케어",
  "bodumcare-biz": "보듬케어 비즈",
  baraem: "바램인터렉티브",
  "mgame-platforms": "누미네·쿠스·핑고",
  "busan-ibc": "부산인터넷방송국",
};

const PDF_NAMES = {
  "taeyoung-bodumcare-portfolio.pdf": "보듬케어 8p PDF",
  "taeyoung-papyrus-portfolio.pdf": "파피루스 7p PDF",
  "taeyoung-project-history.pdf": "참여 프로젝트 1p PDF",
};

function getSessionId() {
  try {
    let sid = sessionStorage.getItem("_ty_sid");
    if (!sid) {
      sid =
        Date.now().toString(36) +
        "-" +
        Math.random().toString(36).slice(2, 10);
      sessionStorage.setItem("_ty_sid", sid);
    }
    return sid;
  } catch {
    return (
      Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10)
    );
  }
}

export default function setupAnalytics() {
  if (!ANALYTICS_ENDPOINT) return;

  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") return;

  const sid = getSessionId();
  const startedAt = Date.now();
  let lastSentDuration = 0;

  function send(type, detail = "") {
    const durationSec = Math.max(
      0,
      Math.round((Date.now() - startedAt) / 1000)
    );
    const payload = JSON.stringify({
      sid,
      type,
      detail: String(detail || "").slice(0, 160),
      ref: document.referrer ? document.referrer.slice(0, 300) : "",
      vp: `${window.innerWidth}x${window.innerHeight}`,
      dur: durationSec,
    });

    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "text/plain;charset=UTF-8" });
        if (navigator.sendBeacon(ANALYTICS_ENDPOINT, blob)) return;
      }
      fetch(ANALYTICS_ENDPOINT, {
        method: "POST",
        body: payload,
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        keepalive: true,
        mode: "cors",
      }).catch(() => {});
    } catch {
      // 방문자 화면 동작에는 어떠한 영향도 주지 않는다.
    }
  }

  // 1. 첫 진입 기록
  const initialHash = window.location.hash ? ` (${window.location.hash})` : "";
  send("pageview", `메인 접속${initialHash}`);

  // 2. 주요 프로젝트 카드 실제 열람(1.5초 이상 화면에 머묾) 감지
  if ("IntersectionObserver" in window) {
    const seenCards = new Set();
    const timers = new Map();
    const targets = [
      { sel: "#section-about", label: "About Me 열람" },
      { sel: "#project-papyrus", label: "카드 열람: Papyrus" },
      { sel: "#project-bodumcare", label: "카드 열람: 보듬케어" },
      { sel: "#project-bodumcare-biz", label: "카드 열람: 보듬케어 비즈" },
      { sel: "#project-baraem", label: "카드 열람: 바램인터렉티브" },
      { sel: "#section-contact", label: "Contact 열람" },
    ];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const label = entry.target.getAttribute("data-track-label");
          if (!label || seenCards.has(label)) return;
          if (entry.isIntersecting) {
            if (!timers.has(label)) {
              timers.set(
                label,
                window.setTimeout(() => {
                  timers.delete(label);
                  if (!seenCards.has(label)) {
                    seenCards.add(label);
                    send("section", label);
                  }
                }, 1500)
              );
            }
          } else if (timers.has(label)) {
            window.clearTimeout(timers.get(label));
            timers.delete(label);
          }
        });
      },
      { threshold: 0.25 }
    );

    targets.forEach(({ sel, label }) => {
      const el = document.querySelector(sel);
      if (el) {
        el.setAttribute("data-track-label", label);
        io.observe(el);
      }
    });
  }

  // 3. 클릭 이벤트 (PDF 다운로드/열람, 모달 열기, 모달 탭 이동, 이메일/외부 링크)
  document.addEventListener(
    "click",
    (e) => {
      const opener = e.target.closest("[data-open-case]");
      if (opener) {
        const key = opener.getAttribute("data-open-case") || "";
        const tab = opener.getAttribute("data-case-tab") || "";
        const pName = PROJECT_NAMES[key] || key;
        send("modal", tab ? `${pName} (${tab})` : `${pName} 모달 열기`);
        return;
      }

      const topTab = e.target.closest(".case-tab-btn");
      if (topTab) {
        const label = topTab
          .querySelector(".case-tab-label")
          ?.textContent?.trim();
        if (label) send("tab", `주제탭: ${label}`);
        return;
      }

      const subTab = e.target.closest(".cs-shot-tab");
      if (subTab) {
        const label = subTab.textContent?.trim();
        if (label) send("subtab", `세부탭: ${label}`);
        return;
      }

      const link = e.target.closest("a[href]");
      if (link) {
        const href = link.getAttribute("href") || "";
        if (href.endsWith(".pdf")) {
          const base = href.split("/").pop() || href;
          send("pdf", PDF_NAMES[base] || base);
          return;
        }
        if (href.startsWith("mailto:")) {
          send("contact", "이메일 클릭");
          return;
        }
        if (href.startsWith("http")) {
          try {
            const u = new URL(href);
            send("link", `외부링크: ${u.hostname}`);
          } catch {
            // ignore
          }
        }
      }
    },
    true
  );

  // 4. 체류 시간 갱신 (탭 전환 / 이탈 시)
  function flushDuration() {
    const dur = Math.max(0, Math.round((Date.now() - startedAt) / 1000));
    if (dur - lastSentDuration >= 5) {
      lastSentDuration = dur;
      send("ping", `체류 ${dur}초`);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushDuration();
  });
  window.addEventListener("pagehide", flushDuration);
}
