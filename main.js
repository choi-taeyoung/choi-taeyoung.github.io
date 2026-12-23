import Experience from "./Experience/Experience.js";
import setupAnalytics from "./analytics.js";
import setupBgm from "./bgm.js";
import setupUiEnhancements from "./ui-enhancements.js";

try {
    setupAnalytics();
} catch {
    // 분석 모듈 오류는 무시
}

try {
    setupBgm();
} catch (error) {
    console.error("배경 음악 초기화 실패:", error);
}

try {
    setupUiEnhancements();
} catch (error) {
    console.error("UI 보조 기능 초기화 실패:", error);
}

// 상세 설계 드로어(case-studies.js)는 본문 분량이 크므로 첫 화면 페인트 이후 유휴 시간에 지연 로드한다.
// 단, 해시(#case-...)로 직접 진입했거나 로드 완료 전에 버튼을 누르면 즉시 불러와 연다.
let caseStudiesPromise = null;
function ensureCaseStudies() {
    if (!caseStudiesPromise) {
        caseStudiesPromise = import("./case-studies.js")
            .then((mod) => {
                mod.default();
                return mod;
            })
            .catch((error) => {
                console.error("상세 드로어 모듈 로드 실패:", error);
                caseStudiesPromise = null;
            });
    }
    return caseStudiesPromise;
}

if (window.location.hash.startsWith("#case-")) {
    ensureCaseStudies();
} else {
    document.addEventListener(
        "click",
        (e) => {
            const opener = e.target.closest("[data-open-case]");
            if (opener && !document.querySelector(".case-overlay")) {
                e.preventDefault();
                ensureCaseStudies().then(() => {
                    opener.click();
                });
            }
        },
        true
    );

    const scheduleIdle =
        window.requestIdleCallback || ((cb) => window.setTimeout(cb, 1500));
    scheduleIdle(() => {
        ensureCaseStudies();
    });
}

// 3D 씬은 있으면 좋은 것이지, 포트폴리오를 읽기 위한 전제 조건이 아니다.
const FALLBACK_DELAY = 12000;

let fallbackApplied = false;

function fallbackToStaticPage(reason) {
    if (fallbackApplied) {
        return;
    }
    fallbackApplied = true;
    console.warn(`3D 씬 없이 정적 페이지로 표시합니다: ${reason}`);
    document.body.classList.add("experience-failed");
}

function preloaderStillCovering() {
    const preloader = document.querySelector(".preloader");
    return preloader !== null && !preloader.classList.contains("hidden");
}

window.addEventListener("experiencefailed", () => {
    fallbackToStaticPage("에셋 로드 실패");
});

try {
    new Experience(document.querySelector(".experience-canvas"));
} catch (error) {
    console.error(error);
    fallbackToStaticPage("씬 초기화 실패");
}

window.setTimeout(() => {
    if (preloaderStillCovering()) {
        fallbackToStaticPage(`${FALLBACK_DELAY}ms 안에 씬이 준비되지 않음`);
    }
}, FALLBACK_DELAY);
