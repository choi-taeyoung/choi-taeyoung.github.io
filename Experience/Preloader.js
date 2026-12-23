import { EventEmitter } from "events";
import Experience from "./Experience.js";
import GSAP from "gsap";
import convert from "./Utils/covertDivsToSpans.js";

export default class Preloader extends EventEmitter {
    constructor() {
        super();
        this.experience = new Experience();
        this.scene = this.experience.scene;
        this.sizes = this.experience.sizes;
        this.resources = this.experience.resources;
        this.camera = this.experience.camera;
        this.world = this.experience.world;
        this.device = this.sizes.device;

        this.sizes.on("switchdevice", (device) => {
            this.device = device;
        });

        this.world.on("worldready", () => {
            this.setAssets();
            this.playIntro();
        });
    }

    setAssets() {
        convert(document.querySelector(".hero-main-title"));
        convert(document.querySelector(".hero-main-description"));
        convert(document.querySelector(".first-sub"));
        convert(document.querySelector(".second-sub"));

        this.room = this.experience.world.room.actualRoom;
        this.roomChildren = this.experience.world.room.roomChildren;
    }

    openingIntro() {
        return new Promise((resolve) => {
            this.timeline = new GSAP.timeline();
            this.timeline.set(".animatedis", { y: 0, yPercent: 100 });

            // 1) 프리로더 걷어내기
            this.timeline.to(".preloader", {
                opacity: 0,
                delay: 0.25,
                duration: 0.45,
                onComplete: () => {
                    const preloaderEl = document.querySelector(".preloader");
                    if (preloaderEl) {
                        preloaderEl.classList.add("hidden");
                    }
                    document.body.classList.remove("experience-failed");
                },
            });

            // 2) 큐브 등장 후 멈춤 없이 곧바로 3D 방으로 펼쳐지기
            this.timeline
                .to(
                    this.roomChildren.cube.scale,
                    {
                        x: 1.4,
                        y: 1.4,
                        z: 1.4,
                        ease: "back.out(2.2)",
                        duration: 0.42,
                    },
                    ">-0.1"
                )
                .to(
                    ".toggle-bar, .quick-nav",
                    {
                        opacity: 1,
                        duration: 0.35,
                    },
                    "<"
                )
                .to(
                    this.room.position,
                    {
                        x: 0,
                        y: 0,
                        z: 0,
                        ease: "power2.out",
                        duration: 0.55,
                    },
                    "unfold"
                )
                .to(
                    this.roomChildren.cube.rotation,
                    {
                        y: 2 * Math.PI + Math.PI / 4,
                        duration: 0.65,
                        ease: "power2.inOut",
                    },
                    "unfold"
                )
                .to(
                    this.roomChildren.cube.scale,
                    {
                        x: 10,
                        y: 10,
                        z: 10,
                        duration: 0.65,
                        ease: "power2.inOut",
                    },
                    "unfold"
                )
                .to(
                    this.camera.orthographicCamera.position,
                    {
                        y: 6.5,
                        duration: 0.65,
                    },
                    "unfold"
                )
                .to(
                    this.roomChildren.cube.position,
                    {
                        x: 0.638711,
                        y: 8.5618,
                        z: 1.3243,
                        duration: 0.65,
                    },
                    "unfold"
                )
                .set(this.roomChildren.body.scale, {
                    x: 1,
                    y: 1,
                    z: 1,
                })
                .to(
                    this.roomChildren.cube.scale,
                    {
                        x: 0,
                        y: 0,
                        z: 0,
                        duration: 0.55,
                        ease: "power2.in",
                    },
                    "reveal"
                )
                .to(
                    ".hero-main-title .animatedis",
                    {
                        yPercent: 0,
                        stagger: 0.04,
                        duration: 0.45,
                        ease: "back.out(1.5)",
                    },
                    "reveal"
                )
                .to(
                    ".hero-main-description .animatedis",
                    {
                        yPercent: 0,
                        stagger: 0.012,
                        duration: 0.38,
                        ease: "power2.out",
                    },
                    "reveal+=0.08"
                )
                .to(
                    ".hero-actions",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.38,
                        ease: "power2.out",
                    },
                    "reveal+=0.14"
                )
                .to(
                    ".first-sub .animatedis",
                    {
                        yPercent: 0,
                        stagger: 0.03,
                        duration: 0.4,
                        ease: "power2.out",
                    },
                    "reveal+=0.05"
                )
                .to(
                    ".second-sub .animatedis",
                    {
                        yPercent: 0,
                        stagger: 0.03,
                        duration: 0.4,
                        ease: "power2.out",
                    },
                    "reveal+=0.12"
                )
                .to(
                    this.roomChildren.aquarium.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.36,
                    },
                    "reveal+=0.15"
                )
                .to(
                    this.roomChildren.clock.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.34,
                    },
                    ">-0.26"
                )
                .to(
                    this.roomChildren.shelves.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.34,
                    },
                    ">-0.26"
                )
                .to(
                    this.roomChildren.floor_items.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.34,
                    },
                    ">-0.26"
                )
                .to(
                    this.roomChildren.desks.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.34,
                    },
                    ">-0.26"
                )
                .to(
                    this.roomChildren.table_stuff.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.34,
                    },
                    ">-0.26"
                )
                .to(
                    this.roomChildren.computer.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.36,
                    },
                    ">-0.22"
                )
                .set(this.roomChildren.mini_floor.scale, {
                    x: 1,
                    y: 1,
                    z: 1,
                })
                .to(
                    this.roomChildren.chair.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.38,
                    },
                    "chair"
                )
                .to(
                    this.roomChildren.fish.scale,
                    {
                        x: 1,
                        y: 1,
                        z: 1,
                        ease: "back.out(2.0)",
                        duration: 0.38,
                    },
                    "chair"
                )
                .to(
                    this.roomChildren.chair.rotation,
                    {
                        y: 4 * Math.PI + Math.PI / 4,
                        ease: "power2.out",
                        duration: 0.65,
                    },
                    "chair"
                )
                .to(
                    ".arrow-svg-wrapper",
                    {
                        opacity: 1,
                        duration: 0.3,
                        onComplete: resolve,
                    },
                    ">-0.2"
                );
        });
    }

    async playIntro() {
        this.scaleFlag = true;
        await this.openingIntro();
        if (this.controlsReady) {
            return;
        }
        this.scaleFlag = false;
        this.controlsReady = true;
        this.emit("enablecontrols");
    }

    skipToReady() {
        if (this.controlsReady) {
            return true;
        }
        if (!this.room || !this.roomChildren) {
            return false;
        }

        this.controlsReady = true;
        this.scaleFlag = false;

        if (this.timeline) {
            this.timeline.kill();
        }

        const preloaderEl = document.querySelector(".preloader");
        if (preloaderEl) {
            preloaderEl.style.opacity = "0";
            preloaderEl.classList.add("hidden");
        }
        document.body.classList.remove("experience-failed");

        GSAP.set(".toggle-bar, .quick-nav, .arrow-svg-wrapper, .hero-actions", { opacity: 1, y: 0 });
        GSAP.set(
            ".hero-main-title .animatedis, .hero-main-description .animatedis, .first-sub .animatedis, .second-sub .animatedis",
            { y: 0, yPercent: 0 }
        );

        this.room.position.set(0, 0, 0);
        this.camera.orthographicCamera.position.y = 6.5;

        if (this.roomChildren.cube) {
            this.roomChildren.cube.scale.set(0, 0, 0);
            this.roomChildren.cube.position.set(0.638711, 8.5618, 1.3243);
        }

        [
            "body",
            "aquarium",
            "clock",
            "shelves",
            "floor_items",
            "desks",
            "table_stuff",
            "computer",
            "mini_floor",
            "chair",
            "fish",
        ].forEach((name) => {
            if (this.roomChildren[name]) {
                this.roomChildren[name].scale.set(1, 1, 1);
            }
        });

        if (this.roomChildren.chair) {
            this.roomChildren.chair.rotation.y = 4 * Math.PI + Math.PI / 4;
        }

        this.emit("enablecontrols");
        return true;
    }

    scale() {
        this.roomChildren.rectLight.width = 0;
        this.roomChildren.rectLight.height = 0;

        if (this.device === "desktop") {
            this.room.scale.set(0.11, 0.11, 0.11);
        } else {
            this.room.scale.set(0.07, 0.07, 0.07);
        }
    }

    update() {
        if (this.scaleFlag) {
            this.scale();
        }
    }
}
