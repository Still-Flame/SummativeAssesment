gsap.registerPlugin(ScrollTrigger);


gsap.to(".intro", {
    opacity: 0,
    duration: 0.2,
    delay: 1,
    onComplete: () => document.querySelector(".intro").remove()
});

gsap.to("#scroll-hint", {
    opacity: 0,
    duration: 0.5,
    onStart: () => {
        document.getElementById("scroll-hint").style.animation = "none";
    },
    onReverseComplete: () => {
        document.getElementById("scroll-hint").style.animation = "";
    },
    scrollTrigger: {
        trigger: "#window_3",
        start: "center center",
        toggleActions: "play none none reverse"
    }
});

gsap.from("#content_1", {
    x: "-100%",
    opacity: 0,
    duration: 2,
    ease: "power2.out",
    delay: 1.2,
    scrollTrigger: {
        trigger: "#window_1",
        start: "top 80%",
        toggleActions: "play none none reverse"
    }
});

gsap.to("#slide-track", {
    x: "-100vw",
    ease: "none",
    scrollTrigger: {
        trigger: "#slide-wrapper",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
    }
});

// ring groups
const ringGroups = [
    { ids: ["#ring_c1",  "#ring_c2",  "#ring_c3",  "#ring_c4",  "#ring_c5"],  trigger: "#window_1", start: "top 80%" },
    { ids: ["#ring_c6",  "#ring_c7",  "#ring_c8",  "#ring_c9",  "#ring_c10"], trigger: "#window_1", start: "bottom 80%" },
    { ids: ["#ring_c11", "#ring_c12", "#ring_c13", "#ring_c14", "#ring_c15"], trigger: "#window_2", start: "top 80%" },
    { ids: ["#ring_c16", "#ring_c17", "#ring_c18", "#ring_c19", "#ring_c20"], trigger: "#window_2", start: "bottom 80%" },
    { ids: ["#ring_c21", "#ring_c22", "#ring_c23", "#ring_c24", "#ring_c25"], trigger: "#window_3", start: "top 80%" },
    { ids: ["#ring_c26", "#ring_c27", "#ring_c28", "#ring_c29", "#ring_c30"], trigger: "#window_3", start: "bottom 80%" },
];

ringGroups.forEach(group => {
    const shuffled = gsap.utils.shuffle([...group.ids]);

    shuffled.forEach((id, index) => {
        const el = document.querySelector(id);
        const radius = el.getAttribute("r");
        const circumference = 2 * Math.PI * radius;
        const isFirst = group.ids.indexOf(id) === 0;         // filled dot
        const isLast = group.ids.indexOf(id) === group.ids.length - 1; // scale-in circle

        if (isFirst) {
            // filled dot scales in from nothing
            gsap.set(id, { attr: { r: 0 } });

            gsap.to(id, {
                attr: { r: radius },
                duration: 0.6,
                ease: "back.out(1.7)",
                delay: index * 0.4 + Math.random() * 0.3,
                scrollTrigger: {
                    trigger: group.trigger,
                    start: group.start,
                    toggleActions: "play none none reverse"
                }
            });

        } else if (isLast) {
            // outermost circle scales in
            gsap.set(id, { attr: { r: 0 } });

            gsap.to(id, {
                attr: { r: radius },
                duration: 1,
                ease: "elastic.out(1, 0.5)",
                delay: index * 0.4 + Math.random() * 0.3,
                scrollTrigger: {
                    trigger: group.trigger,
                    start: group.start,
                    toggleActions: "play none none reverse"
                }
            });

        } else {
            // middle circles draw themselves via stroke
            gsap.set(id, {
                attr: {
                    "stroke-dasharray": circumference,
                    "stroke-dashoffset": circumference
                }
            });

            gsap.to(id, {
                attr: { "stroke-dashoffset": 0 },
                duration: 1 + Math.random() * 0.8,
                ease: "power2.out",
                delay: index * 0.4 + Math.random() * 0.5,
                scrollTrigger: {
                    trigger: group.trigger,
                    start: group.start,
                    toggleActions: "play none none reverse"
                }
            });
        }
    });
});