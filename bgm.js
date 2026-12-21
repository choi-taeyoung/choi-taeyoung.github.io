/**
 * 배경 음악 재생/정지.
 *
 * 자동 재생을 시도하지만, 크롬·사파리·파이어폭스는 소리 있는 자동 재생을 기본으로
 * 막는다(play()가 NotAllowedError로 거부됨). 그래서 차단되면 첫 사용자 동작
 * (클릭·터치·키 입력)에 한 번 더 시도한다. 그 시점부터는 브라우저가 허용한다.
 *
 * 스크롤은 사용자 동작으로 쳐주지 않으므로 wheel은 듣지 않는다.
 *
 * 3D 씬과 무관하게 동작해야 하므로 Experience 바깥에 둔다.
 * WebGL이 없는 기기에서도 이 버튼은 살아 있어야 한다.
 */

const VOLUME = 0.35;
const GESTURES = ["pointerdown", "keydown", "touchstart"];

// 인트로 연출이 끝난 뒤에 안내가 보이도록 한 박자 늦춘다.
// 그 전에는 프리로더가 위를 덮고 있어 어차피 보이지 않는다.
const HINT_DELAY = 5000;

export default function setupBgm() {
    const button = document.querySelector(".bgm-button");
    const audio = document.querySelector(".bgm-audio");
    const hint = document.querySelector(".bgm-hint");

    if (!button || !audio) {
        return;
    }

    audio.volume = VOLUME;

    let hintTimer = null;

    const showHint = () => {
        hintTimer = window.setTimeout(() => {
            if (audio.paused && hint) {
                hint.classList.add("is-visible");
            }
        }, HINT_DELAY);
    };

    const hideHint = () => {
        window.clearTimeout(hintTimer);
        if (hint) {
            hint.classList.remove("is-visible");
        }
    };

    // 사용자가 직접 껐다면 그 의사를 존중한다. 이후 자동으로 다시 켜지 않는다.
    let stoppedByUser = false;

    // play()/pause()는 비동기라 호출 직후 상태를 믿을 수 없다. 이벤트로 맞춘다.
    const sync = () => {
        const playing = !audio.paused;
        button.setAttribute("aria-pressed", String(playing));
        button.setAttribute(
            "aria-label",
            playing ? "배경 음악 정지" : "배경 음악 재생"
        );
    };

    audio.addEventListener("play", () => {
        hideHint();
        sync();
    });
    audio.addEventListener("pause", sync);

    const onFirstGesture = (event) => {
        // 버튼 조작은 아래 click 핸들러가 처리한다. 여기서 먼저 재생해 버리면
        // 이어지는 click이 곧바로 정지시켜 버튼이 먹통처럼 보인다.
        if (button.contains(event.target)) {
            return;
        }

        removeGestureListeners();
        hideHint();

        if (!stoppedByUser) {
            audio.play().catch(() => {});
        }
    };

    function removeGestureListeners() {
        GESTURES.forEach((type) => {
            window.removeEventListener(type, onFirstGesture);
        });
    }

    function addGestureListeners() {
        GESTURES.forEach((type) => {
            window.addEventListener(type, onFirstGesture);
        });
    }

    button.addEventListener("click", () => {
        hideHint();

        if (!audio.paused) {
            stoppedByUser = true;
            removeGestureListeners();
            audio.pause();
            return;
        }

        stoppedByUser = false;
        removeGestureListeners();
        audio.play().catch((error) => {
            // 파일 없음, 코덱 미지원 등
            console.warn("배경 음악을 재생하지 못했습니다.", error);
            sync();
        });
    });

    sync();

    audio.play().catch(() => {
        // 자동 재생 차단. 첫 사용자 동작을 기다리고, 그동안 안내를 띄운다.
        addGestureListeners();
        showHint();
    });
}
