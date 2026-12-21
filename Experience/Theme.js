import { EventEmitter } from "events";

const STORAGE_KEY = "theme";

// style.css의 --color-background-light / --color-background-dark와 같은 값이어야 한다
const BROWSER_UI_COLOR = {
    light: "#FAF4E5",
    dark: "#8395CD",
};

export default class Theme extends EventEmitter {
    constructor() {
        super();

        this.toggleButton = document.querySelector(".toggle-button");
        this.toggleCircle = document.querySelector(".toggle-circle");
        this.themeColorMeta = document.querySelector('meta[name="theme-color"]');

        // 초기 테마는 index.html의 인라인 스크립트가 이미 body에 반영해 두었다.
        // 여기서는 그 결과를 읽어 버튼 모양과 상태만 맞춘다.
        this.theme = document.body.classList.contains("dark-theme")
            ? "dark"
            : "light";
        this.syncToggle();

        this.setEventListeners();
    }

    syncToggle() {
        const isDark = this.theme === "dark";

        this.toggleCircle.classList.toggle("slide", isDark);
        // 버튼 안이 빈 div뿐이라 눌린 상태를 스크린리더에 따로 알려야 한다.
        this.toggleButton.setAttribute("aria-pressed", String(isDark));

        if (this.themeColorMeta) {
            this.themeColorMeta.setAttribute(
                "content",
                BROWSER_UI_COLOR[this.theme]
            );
        }
    }

    setEventListeners() {
        this.toggleButton.addEventListener("click", () => {
            this.theme = this.theme === "light" ? "dark" : "light";

            document.body.classList.toggle("dark-theme");
            document.body.classList.toggle("light-theme");
            this.syncToggle();

            try {
                localStorage.setItem(STORAGE_KEY, this.theme);
            } catch (error) {
                // 시크릿 모드 등에서 저장이 막혀도 전환 자체는 동작해야 한다
            }

            this.emit("switch", this.theme);
        });
    }
}
