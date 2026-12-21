import { defineConfig } from "vite";

export default defineConfig({
    build: {
        rollupOptions: {
            output: {
                // three와 gsap은 거의 바뀌지 않는다. 따로 떼어두면 본문이나 씬 코드를
                // 고쳐 배포해도 재방문자는 이 청크를 다시 받지 않는다.
                //
                // 패키지 이름 배열 대신 경로로 판별한다. 배열 형태는 패키지 진입점만
                // 잡아서 three/examples/jsm(GLTFLoader 등)이 앱 청크에 섞여 들어간다.
                manualChunks(id) {
                    if (/node_modules[\\/]three[\\/]/.test(id)) {
                        return "three";
                    }
                    if (/node_modules[\\/]gsap[\\/]/.test(id)) {
                        return "gsap";
                    }
                },
            },
        },
    },
});
