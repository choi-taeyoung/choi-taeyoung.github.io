/**
 * 배경 음악 수동 재생/정지 (기본 무음).
 *
 * 채용담당자가 조용한 사무실에서 화면을 클릭했을 때 의도치 않게 음악이 터져 나오지 않도록
 * 자동 재생이나 화면 첫 클릭 후킹을 하지 않는다.
 * 우측 상단 음악 버튼(.bgm-button)을 직접 눌렀을 때만 음원을 불러와 재생한다.
 */

const VOLUME = 0.32;

export default function setupBgm() {
    const button = document.querySelector(".bgm-button");
    const audio = document.querySelector(".bgm-audio");

    if (!button || !audio) {
        return;
    }

    audio.volume = VOLUME;

    const sync = () => {
        const playing = !audio.paused;
        button.setAttribute("aria-pressed", String(playing));
        button.setAttribute(
            "aria-label",
            playing ? "배경 음악 정지" : "배경 음악 재생"
        );
    };

    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);

    button.addEventListener("click", () => {
        if (!audio.paused) {
            audio.pause();
            return;
        }
        audio.play().catch((error) => {
            console.warn("배경 음악을 재생하지 못했습니다.", error);
            sync();
        });
    });

    sync();
}
