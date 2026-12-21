import * as THREE from "three";

/**
 * 3D 방 안 모니터에 붙일 화면 텍스처를 캔버스에 직접 그려서 만든다.
 *
 * 원본 템플릿은 이 자리에 뮤직비디오 mp4를 깔아 두었는데, 제3자 저작물인 데다
 * 저장소에서 가장 무거운 파일(1.7MB)이었다.
 *
 * 글자를 직접 그리지 않고 막대로 추상화한 이유: 화면 메시의 UV 비율에 따라 텍스처가
 * 가로세로로 늘어나는데, 막대는 늘어나도 자연스럽지만 글자는 바로 티가 난다.
 */

const WIDTH = 512;
const HEIGHT = 288;

const COLOR = {
    screen: "#232338",
    chrome: "#2e2e4a",
    gutter: "#3a3a5c",
    keyword: "#e5a1aa",
    ident: "#8395cd",
    string: "#7ad0ac",
    plain: "#6f6f96",
};

const DOT = ["#e5a1aa", "#e8c07d", "#7ad0ac"];

// [들여쓰기 단계, [토큰 너비, 색 이름], ...]
const LINES = [
    [0, [46, "keyword"], [78, "ident"]],
    [1, [38, "plain"], [104, "string"]],
    [1, [62, "ident"], [30, "plain"], [54, "string"]],
    [2, [44, "keyword"], [86, "ident"]],
    [2, [70, "ident"], [40, "plain"]],
    [1, [34, "plain"]],
    [0],
    [0, [52, "keyword"], [96, "ident"]],
    [1, [40, "plain"], [72, "string"]],
    [1, [58, "ident"], [36, "plain"], [48, "string"]],
    [0, [28, "plain"]],
];

const CHROME_HEIGHT = 26;
const LINE_HEIGHT = 20;
const BAR_HEIGHT = 7;
const TOP = CHROME_HEIGHT + 18;
const LEFT = 46;
const INDENT = 16;
const GAP = 8;

function roundedBar(ctx, x, y, width, height, color) {
    const radius = height / 2;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
    ctx.fill();
}

export default function createScreenTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = COLOR.screen;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // 창 상단 바와 신호등 점
    ctx.fillStyle = COLOR.chrome;
    ctx.fillRect(0, 0, WIDTH, CHROME_HEIGHT);
    DOT.forEach((color, index) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(20 + index * 18, CHROME_HEIGHT / 2, 5, 0, Math.PI * 2);
        ctx.fill();
    });

    LINES.forEach(([indent, ...tokens], row) => {
        const y = TOP + row * LINE_HEIGHT;

        roundedBar(ctx, 18, y, 12, BAR_HEIGHT, COLOR.gutter);

        let x = LEFT + indent * INDENT;
        tokens.forEach(([width, tone]) => {
            roundedBar(ctx, x, y, width, BAR_HEIGHT, COLOR[tone]);
            x += width + GAP;
        });
    });

    // 커서
    ctx.fillStyle = COLOR.ident;
    ctx.fillRect(LEFT, TOP + LINES.length * LINE_HEIGHT, 2, BAR_HEIGHT + 2);

    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = 4;

    return texture;
}
