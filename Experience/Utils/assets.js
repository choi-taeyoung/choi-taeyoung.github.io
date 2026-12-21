export default [
    {
        name: "room",
        type: "glbModel",
        path: "/models/Finale Version 16.glb",
    },
    // 모니터 화면은 screenTexture.js가 캔버스로 그린다.
    // 직접 만든 영상을 쓰고 싶다면 아래처럼 등록하면 그쪽이 우선 적용된다.
    // { name: "screen", type: "videoTexture", path: "/textures/screen.mp4" },
];
