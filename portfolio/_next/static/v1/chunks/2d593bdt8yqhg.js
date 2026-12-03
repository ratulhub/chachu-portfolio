(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 14709, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    e.s(["default", 0, function({
        children: e
    }) {
        let i = (0, r.useRef)(null);
        return (0, r.useEffect)(() => {
            let e = i.current;
            if (!e || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let t = 0,
                r = !1,
                n = () => {
                    r = !1;
                    let t = e.getBoundingClientRect(),
                        i = .6 * window.innerHeight,
                        n = 1 - (1 - Math.pow(1 - Math.min(1, Math.max(0, (window.innerHeight - t.top) / i)), 3));
                    e.style.clipPath = `inset(${(5*n).toFixed(2)}% ${(7*n).toFixed(2)}% 0% ${(7*n).toFixed(2)}% round ${(0*n).toFixed(1)}px ${(0*n).toFixed(1)}px 0 0)`
                },
                a = () => {
                    r || (r = !0, t = requestAnimationFrame(n))
                };
            return n(), window.addEventListener("scroll", a, {
                passive: !0
            }), window.addEventListener("resize", a), () => {
                cancelAnimationFrame(t), window.removeEventListener("scroll", a), window.removeEventListener("resize", a)
            }
        }, []), (0, t.jsx)("div", {
            ref: i,
            className: "will-change-[clip-path]",
            children: e
        })
    }])
}, 82963, e => {
    "use strict";
    var t = e.i(43476);
    e.s(["f", 0, function({
        children: e,
        as: r = "div",
        className: i = ""
    }) {
        return (0, t.jsx)(r, {
            className: `relative mx-auto w-full max-w-canvas px-6 sm:px-10 lg:px-margin ${i}`,
            children: e
        })
    }])
}, 90445, e => {
    "use strict";
    e.s(["f", 0, function({
        dark: e = !1
    }) {
        return null
    }])
}, 34172, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(22016),
        i = e.i(18566),
        n = e.i(71645),
        a = e.i(82963),
        s = e.i(8803),
        l = e.i(20239),
        o = e.i(90445),
        d = e.i(93650),
        lenisMod = e.i(2595);
    let c = s.Q.menu.links.length;
    e.s(["default", 0, function({
        variant: e = "home"
    }) {
        let [h, m] = (0, n.useState)(!1), u = (0, i.usePathname)(), p = (0, n.useRef)(null), f = (0, n.useRef)(null);
        (0, n.useEffect)(() => m(!1), [u]), (0, n.useEffect)(() => {
            if (!h) return;
            let e = f.current,
                t = e => {
                    if ("Escape" === e.key) m(!1);
                    else if ("Tab" === e.key) {
                        let t = Array.from(p.current ?.querySelectorAll("a[href], button") ?? []);
                        if (0 === t.length) return;
                        let r = t[0],
                            i = t[t.length - 1],
                            n = p.current ?.contains(document.activeElement);
                        e.shiftKey && (document.activeElement === r || !n) ? (e.preventDefault(), i.focus()) : e.shiftKey || document.activeElement !== i && n || (e.preventDefault(), r.focus())
                    }
                },
                {
                    overflow: r
                } = document.body.style;
            return document.body.style.overflow = "hidden", window.addEventListener("keydown", t), p.current ?.focus(), () => {
                document.body.style.overflow = r, window.removeEventListener("keydown", t), e ?.focus()
            }
        }, [h]);
        let g = "project" === e;
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("div", {
                "data-nav-intro": "home" === e ? "" : void 0,
                className: "site-header-fixed",
                children: [g && (0, t.jsx)(o.f, {}), (0, t.jsx)(a.f, {
                    children: (0, t.jsxs)("nav", {
                        "aria-label": "Primary",
                        className: "flex items-center justify-between lg:h-[calc(26*var(--px))]",
                        children: [(0, t.jsx)(r.default, {
                            href: "/",
                            className: "-my-2 -ml-2 inline-flex min-h-[calc(44*var(--px))] items-center px-2 text-body-lg",
                            children: (0, t.jsx)(d.f, {
                                src: s.C.wordmark.src,
                                width: s.C.wordmark.width,
                                height: s.C.wordmark.height,
                                alt: `${s.C.wordmark.mark} ${s.C.wordmark.suffix}`,
                                className: "daud-logo w-auto"
                            })
                        }), (0, t.jsxs)("button", {
                            ref: f,
                            type: "button",
                            onClick: () => m(e => !e),
                            "aria-expanded": h,
                            "aria-controls": "site-menu",
                            "aria-label": h ? "Close menu" : "Open menu",
                            className: "-my-4 -mr-2 flex w-[calc(56*var(--px))] flex-col items-end justify-center gap-[8px] px-2 py-4",
                            children: [(0, t.jsx)("span", {
                                className: `block h-[2px] w-[calc(40*var(--px))] bg-ink transition-transform duration-300 ease-out-soft ${h?"translate-y-[5px] rotate-45":""}`
                            }), (0, t.jsx)("span", {
                                className: `block h-[2px] w-[calc(40*var(--px))] bg-ink transition-transform duration-300 ease-out-soft ${h?"-translate-y-[5px] -rotate-45":""}`
                            })]
                        })]
                    })
                })]
            }), (0, t.jsx)("div", {
                "aria-hidden": !0,
                "data-menu-scrim": h ? "open" : "closed",
                onClick: ev => { ev.preventDefault(); m(!1); let id = e.href.replace(/^\//, ""); setTimeout(() => { let el = document.querySelector(id); let ln = lenisMod.k(); if (ln && el) { ln.start(); ln.scrollTo(el, { duration: 1.1 }); } else if (el) { el.scrollIntoView({ behavior: "smooth" }); } }, 100); },
                className: "fixed inset-0 z-20 bg-ink/25"
            }), (0, t.jsx)("div", {
                className: "pointer-events-none fixed inset-0 z-30 overflow-hidden",
                children: (0, t.jsx)("div", {
                    id: "site-menu",
                    ref: p,
                    tabIndex: -1,
                    "aria-hidden": !h,
                    "data-menu": h ? "open" : "closed",
                    "data-lenis-prevent": !0,
                    className: "pointer-events-auto absolute inset-0 overflow-y-auto overscroll-contain bg-canvas pt-24 outline-none will-change-transform lg:pt-32",
                    children: (0, t.jsxs)("div", {
                        className: "mx-auto flex w-full max-w-canvas flex-col px-6 pb-16 sm:px-10 lg:px-margin",
                        children: [(0, t.jsx)("ul", {
                            className: "flex flex-col",
                            children: s.Q.menu.links.map((e, i) => (0, t.jsx)("li", {
                                "data-menu-item": !0,
                                style: {
                                    "--menu-i": i
                                },
                                children: (0, t.jsx)("a", {
                                    href: e.href.replace(/^\//, ""),
                                    onClick: ev => {
                                        ev.preventDefault();
                                        m(!1);
                                        let id = e.href.replace(/^\//, "");
                                        setTimeout(() => {
                                            let el = document.querySelector(id);
                                            let ln = lenisMod.k();
                                            if (ln && el) {
                                                ln.start();
                                                ln.scrollTo(el, { duration: 1.1 });
                                            } else if (el) {
                                                el.scrollIntoView({ behavior: "smooth" });
                                            }
                                        }, 100);
                                    },
                                    tabIndex: h ? void 0 : -1,
                                    "data-hw": !0,
                                    className: "block py-3 text-project font-medium text-ink transition-colors duration-200 [--hw-base:#0A0A0A] hover:text-accent",
                                    children: (0, t.jsx)(l.f, {
                                        text: e.label
                                    })
                                })
                            }, e.href))
                        }), (0, t.jsx)("div", {
                            "data-menu-item": !0,
                            style: {
                                "--menu-i": c
                            },
                            className: "mt-10",
                            children: (0, t.jsx)(r.default, {
                                href: s.Q.email.href,
                                onClick: () => m(!1),
                                tabIndex: h ? void 0 : -1,
                                className: "inline-flex items-center py-2 text-body text-muted underline underline-offset-4 transition-colors [@media(pointer:coarse)]:min-h-[calc(48*var(--px))] hover:text-ink",
                                children: s.Q.email.label
                            })
                        })]
                    })
                })
            })]
        })
    }])
}, 64462, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    e.s(["default", 0, function({
        media: e,
        fit: i = !1,
        className: n = ""
    }) {
        let a = (0, r.useRef)(null),
            [s, l] = (0, r.useState)(!1),
            o = (0, r.useRef)(!1);
        return (0, r.useEffect)(() => {
            let e = a.current;
            if (!e) return;
            let t = window.matchMedia("(prefers-reduced-motion: reduce)");
            if (l(t.matches), t.matches) return;
            let r = () => {
                o.current = !0
            };
            e.addEventListener("ended", r);
            let i = new IntersectionObserver(([t]) => {
                t.isIntersecting ? o.current || e.play().catch(() => {}) : e.pause()
            }, {
                rootMargin: "200px 0px",
                threshold: .25
            });
            return i.observe(e), () => {
                i.disconnect(), e.removeEventListener("ended", r)
            }
        }, []), (0, t.jsx)("video", {
            ref: a,
            poster: e.videoPoster ?? e.src,
            width: i ? void 0 : e.width,
            height: i ? void 0 : e.height,
            muted: !0,
            loop: !e.videoOnce,
            playsInline: !0,
            preload: "none",
            controls: s,
            "aria-label": e.alt,
            className: `bg-canvas ${i?"h-full w-full object-cover":"h-auto w-full"} ${n}`,
            children: (0, t.jsx)("source", {
                src: e.video,
                type: "video/mp4"
            })
        })
    }])
}, 66707, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    e.s(["default", 0, function({
        text: e,
        className: i = "",
        aside: n,
        children: a,
        grow: s = !1
    }) {
        let l = (0, r.useRef)(null),
            o = (0, r.useRef)(null),
            d = (0, r.useRef)(null),
            c = (0, r.useMemo)(() => e.split(" "), [e]);
        return (0, r.useEffect)(() => {
            let e = o.current,
                t = l.current;
            if (!e || !t || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let r = Array.from(t.querySelectorAll("[data-char]")),
                i = r.length;
            if (0 === i) return;
            t.setAttribute("data-wave", "");
            let n = 0,
                a = 0,
                c = !1,
                h = window.matchMedia("(min-width: 1024px)"),
                m = () => {
                    c = !1;
                    let t = (h.matches ? e : d.current ?? e).getBoundingClientRect(),
                        a = t.height - window.innerHeight,
                        l = s && h.matches ? 1.35 * a / 2.35 : a,
                        o = Math.round((l > 0 ? Math.min(1, Math.max(0, -t.top / l)) : Math.min(1, Math.max(0, (.85 * window.innerHeight - t.top) / (.6 * window.innerHeight)))) * i);
                    if (o !== n) {
                        if (o > n)
                            for (let e = n; e < o; e++) r[e].setAttribute("data-lit", "");
                        else
                            for (let e = n - 1; e >= o; e--) r[e].removeAttribute("data-lit");
                        n = o
                    }
                },
                u = () => {
                    c || (c = !0, a = requestAnimationFrame(m))
                };
            return m(), window.addEventListener("scroll", u, {
                passive: !0
            }), window.addEventListener("resize", u), h.addEventListener("change", u), () => {
                cancelAnimationFrame(a), window.removeEventListener("scroll", u), window.removeEventListener("resize", u), h.removeEventListener("change", u), t.removeAttribute("data-wave")
            }
        }, [c, s]), (0, r.useEffect)(() => {
            if (!s) return;
            let e = o.current,
                t = e ?.firstElementChild,
                r = e ?.querySelector("[data-grow]"),
                i = r ?.parentElement,
                n = e ?.parentElement;
            if (!e || !t || !r || !i || !n || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let a = window.matchMedia("(min-width: 1024px)"),
                l = 0,
                d = !1,
                c = -1,
                h = -1,
                m = () => {
                    0 !== c && (r.style.transform = "", r.style.width = "", r.style.position = "", r.style.top = "", r.style.left = "", i.style.height = "", r.style.removeProperty("--grow-r"), c = 0)
                },
                u = () => {
                    let s;
                    if (d = !1, !a.matches) {
                        h = 0, m();
                        return
                    }
                    let l = e.getBoundingClientRect(),
                        o = l.height - window.innerHeight,
                        u = 1.35 * o / 2.35,
                        f = (s = Math.min(1, Math.max(0, (-l.top - u) / (o - u)))) < .5 ? 4 * s * s * s : 1 - Math.pow(-2 * s + 2, 3) / 2;
                    h = h < 0 ? f : h + (f - h) * .05, 5e-4 > Math.abs(f - h) ? h = f : p();
                    let g = h;
                    if (0 === g) return void m();
                    let w = i.getBoundingClientRect(),
                        v = t.getBoundingClientRect(),
                        x = n.getBoundingClientRect(),
                        b = getComputedStyle(n),
                        y = x.left + parseFloat(b.paddingLeft),
                        j = x.width - parseFloat(b.paddingLeft) - parseFloat(b.paddingRight),
                        E = r.offsetWidth > 0 ? r.offsetHeight / r.offsetWidth : w.height / w.width,
                        k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--px")) || 1,
                        N = Math.min(j, (v.height - 96 * k) / E),
                        A = y + (j - N) / 2 - w.left,
                        M = (v.height - N * E) / 2 - (w.top - v.top),
                        L = 1 + (N / w.width - 1) * g;
                    i.style.height = `${w.width*E}px`, r.style.position = "absolute", r.style.top = "0", r.style.left = "0", r.style.width = `${w.width*L}px`, r.style.transform = `translate3d(${A*g}px, ${M*g}px, 0)`, r.style.setProperty("--grow-r", "2px"), c = g
                },
                p = () => {
                    d || (d = !0, l = requestAnimationFrame(u))
                };
            return u(), window.addEventListener("scroll", p, {
                passive: !0
            }), window.addEventListener("resize", p), a.addEventListener("change", p), () => {
                cancelAnimationFrame(l), window.removeEventListener("scroll", p), window.removeEventListener("resize", p), a.removeEventListener("change", p), r.style.transform = "", r.style.width = "", r.style.position = "", r.style.top = "", r.style.left = "", i.style.height = "", r.style.removeProperty("--grow-r")
            }
        }, [s]), (0, t.jsx)("div", {
            ref: o,
            className: `lg:[height:calc(100vh+var(--travel)+var(--grow))] ${s?"[--grow:100vh] motion-reduce:[--grow:0px]":"[--grow:0px]"}`,
            style: {
                "--travel": "135vh"
            },
            children: (0, t.jsx)("div", {
                className: "lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center",
                children: (0, t.jsx)("div", {
                    ref: d,
                    className: "h-auto",
                    children: (0, t.jsxs)("div", {
                        className: "flex flex-col justify-center lg:static lg:block lg:min-h-0",
                        children: [(0, t.jsxs)("p", {
                            ref: l,
                            className: i,
                            children: [n, c.map((e, i) => (0, t.jsxs)(r.Fragment, {
                                children: [(0, t.jsx)("span", {
                                    "data-word": !0,
                                    className: "inline-block",
                                    children: Array.from(e).map((e, r) => (0, t.jsx)("span", {
                                        "data-char": !0,
                                        children: e
                                    }, r))
                                }), i < c.length - 1 ? " " : ""]
                            }, `${e}-${i}`))]
                        }), a]
                    })
                })
            })
        })
    }])
}, 71049, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    let i = /^(\D*?)(\d+(?:[.,]\d+)?)([\s\S]*)$/;
    e.s(["default", 0, function({
        value: e,
        className: n = ""
    }) {
        let a = (0, r.useRef)(null),
            s = (0, r.useRef)(!1),
            [l, o] = (0, r.useState)(null),
            [d, c] = (0, r.useState)(["", ""]);
        return (0, r.useEffect)(() => {
            let t = a.current;
            if (!t || s.current) return;
            let r = e.match(i);
            if (!r || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let n = Number(r[2].replace(/,/g, ""));
            if (!Number.isFinite(n)) return;
            let l = (r[2].split(/[.,]/)[1] ?? "").length,
                d = 0,
                h = new IntersectionObserver(([e]) => {
                    if (e.isIntersecting) {
                        let e, t;
                        h.disconnect(), s.current = !0, c([r[1], r[3]]), e = performance.now(), t = r => {
                            let i = Math.min(1, (r - e) / 900);
                            o((n * (1 - Math.pow(1 - i, 3))).toFixed(l)), i < 1 ? d = requestAnimationFrame(t) : o(null)
                        }, d = requestAnimationFrame(t)
                    }
                }, {
                    threshold: .6
                });
            return h.observe(t), () => {
                h.disconnect(), cancelAnimationFrame(d)
            }
        }, [e]), (0, t.jsx)("span", {
            ref: a,
            className: n,
            children: null === l ? e : (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsxs)("span", {
                    "aria-hidden": !0,
                    children: [d[0], l, d[1]]
                }), (0, t.jsx)("span", {
                    className: "sr-only",
                    children: e
                })]
            })
        })
    }])
}, 73195, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    let i = r.useLayoutEffect;
    e.s(["default", 0, function({
        children: e,
        as: n = "div",
        delay: a = 0,
        className: s = ""
    }) {
        let l = (0, r.useRef)(null),
            [o, d] = (0, r.useState)("ssr");
        return i(() => {
            let e = l.current;
            if (!e || "u" < typeof IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            d("waiting");
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && (d("shown"), t.disconnect())
            }, {
                rootMargin: "0px 0px -12% 0px",
                threshold: .05
            });
            return t.observe(e), () => t.disconnect()
        }, []), (0, t.jsx)(n, {
            ref: l,
            "data-reveal": o,
            style: a ? {
                transitionDelay: `${a}ms`
            } : void 0,
            className: `reveal ${s}`,
            children: e
        })
    }])
}, 68998, e => {
    "use strict";
    var t = e.i(43476);
    e.s(["f", 0, function({
        className: e = "",
        dark: r = !1
    }) {
        return (0, t.jsx)("div", {
            "aria-hidden": !0,
            className: `h-[1.5px] w-full ${r?"bg-[var(--night-hr)]":"bg-rule"} ${e}`
        })
    }])
}, 93650, e => {
    "use strict";
    var t = e.i(43476);
    e.s(["f", 0, function({
        src: e,
        width: r,
        height: i,
        alt: n = "",
        className: a = "",
        style: s
    }) {
        return (0, t.jsx)("img", {
            src: e,
            alt: n,
            width: r,
            height: i,
            className: a,
            style: s,
            "aria-hidden": "" === n || void 0
        })
    }])
}, 51459, e => {
    "use strict";
    e.s(["f", 0, function(e = document.documentElement) {
        let t = parseFloat(getComputedStyle(e).getPropertyValue("--px"));
        return Number.isFinite(t) && t > 0 ? t : 1
    }])
}, 8803, e => {
    "use strict";
    e.s(["Q", 0, {
        wordmark: {
            src: "/images/wordmark-pamidor-studio.svg",
            width: 1371,
            height: 118,
            alt: "Md. Abu Daud Sardar"
        },
        tagline: "Keeping systems stable, secure and efficient.",
        email: {
            label: "MDABUDAUDSARDAR@GMAIL.COM",
            href: "mailto:mdabudaudsardar@gmail.com"
        },
        socials: [{
            icon: "facebook",
            label: "Facebook",
            href: "https://www.facebook.com/daud2342"
        }, {
            icon: "instagram",
            label: "Instagram",
            href: "https://www.instagram.com/mabudauds"
        }],
        legal: [{
            label: "B.SC. CSE",
            href: "#art-lab"
        }, {
            label: "CCNA",
            href: "#skillset"
        }],
        copyright: "© 2026 Md. Abu Daud Sardar. All rights reserved.",
        credit: "Assistant Manager, ICT — 14+ Years in Network Infrastructure & IT Operations.",
        menu: {
            label: "MENU",
            links: [{
                label: "Home",
                href: "/#top"
            }, {
                label: "About",
                href: "/#studio"
            }, {
                label: "Experience",
                href: "/#projects"
            }, {
                label: "Education",
                href: "/#art-lab"
            }, {
                label: "Skillset",
                href: "/#skillset"
            }, {
                label: "Contact",
                href: "/#start-project"
            }]
        }
    }, "M", 0, [{
        src: "/images/hero-portrait-2.jpg",
        width: 878,
        height: 1098
    }, {
        src: "/images/hero-portrait-2.jpg",
        width: 878,
        height: 1288
    }, {
        src: "/images/hero-portrait-2.jpg",
        width: 878,
        height: 878
    }, {
        src: "/images/hero-portrait-2.jpg",
        width: 878,
        height: 878
    }, {
        src: "/images/hero-portrait-2.jpg",
        width: 879,
        height: 1241
    }, {
        src: "/images/hero-portrait-2.jpg",
        width: 878,
        height: 1098
    }, {
        src: "/images/hero-portrait-2.jpg",
        width: 878,
        height: 878
    }, {
        src: "/images/hero-portrait-2.jpg",
        width: 878,
        height: 1240
    }, {
        src: "/images/hero-portrait-2.jpg",
        width: 878,
        height: 1240
    }], "j", 0, {
        eyebrow: "(LEAVE YOUR DETAILS)",
        reply: "(01738-030167)",
        title: "GET IN TOUCH",
        direct: {
            label: "Or just write:",
            email: "mdabudaudsardar@gmail.com"
        },
        fields: {
            name: {
                label: "NAME",
                placeholder: "Your full name"
            },
            email: {
                label: "EMAIL",
                placeholder: "name@company.com"
            },
            phone: {
                label: "PHONE",
                placeholder: "+880 1738-030167"
            },
            reason: {
                label: "REASON",
                placeholder: ""
            },
            message: {
                label: "MESSAGE",
                placeholder: "A few words"
            }
        },
        reasons: ["ICT Leadership Role", "Network Consultation", "Just saying hi"],
        submit: "Send Details",
        sending: "Sending…",
        note: "Kaliakair, Gazipur-1750 · Shahjadpur, Sirajganj-6770.",
        privacy: {
            text: "Direct contact: 01738-030167 ·",
            label: "mdabudaudsardar@gmail.com",
            href: "mailto:mdabudaudsardar@gmail.com"
        },
        sent: {
            title: "GOT IT.",
            body: "Your message is received. Thank you for reaching out."
        },
        failed: "That did not go through. Write to mdabudaudsardar@gmail.com or call 01738-030167.",
        invalid: "Name and a valid email are all it takes."
    }, "C", 0, {
        wordmark: {
            mark: "DAUD",
            suffix: "",
            src: "/images/wordmark-pamidor-studio-ink.svg",
            width: 390,
            height: 118
        },
        status: "14+ Yrs ICT",
        cta: {
            label: "Get In Touch",
            href: "#start-project"
        }
    }, "w", 0, {
        heading: "Work Experience",
        timeLabel: "Tenure",
        fieldLabel: "Department",
        jumpLabel: "Role Details"
    }, "n", 0, [{
        n: "01",
        title: "Cisco Networking",
        blurb: "Interface Config, NAT, Static Route, RIP, EIGRP, OSPF, VLAN, VTP, Port Security, Trunk & Access.",
        preview: {
            src: "/images/project-imotion.png",
            width: 1968,
            height: 1161,
            alt: "Cisco Switch & Routing Infrastructure"
        }
    }, {
        n: "02",
        title: "MikroTik Routing",
        blurb: "NAT, Bandwidth Management, DHCP Management, Firewall, Layer 3 VPN, PPTP & Troubleshooting.",
        preview: {
            src: "/images/project-rise.png",
            width: 1990,
            height: 1174,
            alt: "MikroTik Router Configuration & Firewall"
        }
    }, {
        n: "03",
        title: "Operating Systems",
        blurb: "Windows XP, Vista, 7, 8.1, Windows Server 2003–2008 & Linux deployment and administration.",
        preview: {
            src: "/images/project-figcoms.png",
            width: 1967,
            height: 1211,
            alt: "Enterprise Server & OS Administration"
        }
    }, {
        n: "04",
        title: "Infrastructure & Security",
        blurb: "LAN/WAN, Subnetting, NVR/DVR Surveillance, ERP Implementation, Hardware Diagnostics & Remote Support.",
        preview: {
            src: "/projects/israel-police/border-police/cover.jpg",
            width: 1024,
            height: 704,
            alt: "LAN/WAN, NVR/DVR & ERP Operations",
            crop: {
                x: .17,
                y: .05,
                width: .669,
                height: .85
            }
        }
    }]])
}]);