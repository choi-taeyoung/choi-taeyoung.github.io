import * as THREE from "three";

/**
 * 선반 위 액자 텍스처 교체.
 *
 * 원본 모델(Finale Version 16.glb)의 "profile pic" 머티리얼은 Three.js GLTFLoader를 거치면서
 * 공백이 밑줄로 치환된 "profile_pic" 이름으로 로드된다. 단일 머티리얼과 배열 머티리얼 모두 대응해
 * 원본 밈 이미지 대신 방 색감에 맞는 캔버스 그래픽으로 덮어쓴다.
 */

const TARGET_PATTERN = /^profile[_ ]pic$/i;
const SIZE = 256;

function createFrameTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#FAF4E5";
    ctx.fillRect(0, 0, SIZE, SIZE);

    const pad = 26;
    const inner = SIZE - pad * 2;
    ctx.fillStyle = "#232338";
    ctx.fillRect(pad, pad, inner, inner);

    ctx.fillStyle = "#E5A1AA";
    ctx.beginPath();
    ctx.arc(SIZE * 0.56, SIZE * 0.42, 36, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#8395CD";
    ctx.beginPath();
    ctx.moveTo(pad, SIZE - pad);
    ctx.lineTo(pad, SIZE * 0.62);
    ctx.lineTo(SIZE * 0.44, SIZE * 0.48);
    ctx.lineTo(SIZE - pad, SIZE * 0.68);
    ctx.lineTo(SIZE - pad, SIZE - pad);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#7AD0AC";
    ctx.beginPath();
    ctx.moveTo(pad, SIZE - pad);
    ctx.lineTo(SIZE * 0.34, SIZE * 0.66);
    ctx.lineTo(SIZE * 0.68, SIZE * 0.54);
    ctx.lineTo(SIZE - pad, SIZE * 0.62);
    ctx.lineTo(SIZE - pad, SIZE - pad);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(51, 51, 50, 0.22)";
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, inner, inner);

    const texture = new THREE.CanvasTexture(canvas);
    texture.flipY = false;
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = 4;

    return texture;
}

export default function applyProfilePicture(root) {
    let sharedTexture = null;

    root.traverse((node) => {
        if (!node.material) {
            return;
        }
        const materials = Array.isArray(node.material)
            ? node.material
            : [node.material];

        materials.forEach((mat) => {
            if (mat && mat.name && TARGET_PATTERN.test(mat.name)) {
                if (!sharedTexture) {
                    sharedTexture = createFrameTexture();
                }
                mat.map = sharedTexture;
                mat.needsUpdate = true;
            }
        });
    });
}
