(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 28856, e => {
    "use strict";
    var t = e.i(43476),
        a = e.i(25164),
        i = e.i(71645),
        s = e.i(8803);
    let o = 230 * s.M.length,
        r = 4 * o;

    function n({
        children: e,
        index: a,
        leaving: i
    }) {
        return (0, t.jsx)("span", {
            className: "-mx-[0.06em] block overflow-hidden px-[0.06em]",
            children: (0, t.jsx)("span", {
                className: "block will-change-transform",
                style: {
                    animation: i ? `loader-letter-out 420ms cubic-bezier(0.65,0,0.2,1) ${26*a}ms both` : `loader-letter-in 620ms cubic-bezier(0.22,1,0.36,1) ${45*a}ms both`
                },
                children: e
            })
        })
    }
    e.s(["default", 0, function() {
        let [e, l] = (0, i.useState)("in"), [d, c] = (0, i.useState)(0), [h, p] = (0, i.useState)(!1), m = (0, i.useRef)(0), g = (0, i.useCallback)(() => {
            document.documentElement.removeAttribute("data-loading"), document.documentElement.removeAttribute("data-intro"), document.body.style.overflow = "", l("done");
            let e = window.location.hash;
            if (e) try {
                document.querySelector(e) ?.scrollIntoView()
            } catch {}
        }, []);
        if ((0, i.useEffect)(() => {
                if ("true" !== document.documentElement.dataset.loading) return;
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void g();
                document.body.style.overflow = "hidden", m.current = performance.now();
                let e = 2 * ("short" !== document.documentElement.dataset.intro),
                    t = [],
                    a = 0;
                t.push(window.setTimeout(() => p(!0), 820)), t.push(window.setTimeout(() => {
                    a = window.setInterval(() => c(e => e + 1), 230)
                }, 1880));
                let i = !1,
                    s = () => {
                        if (i) return;
                        i = !0;
                        let s = performance.now() - m.current,
                            r = Math.max(0, 1880 + Math.max(e, Math.ceil(Math.max(0, s - 1880) / o)) * o - s);
                        t.push(window.setTimeout(() => {
                            window.clearInterval(a), p(!1), l("out"), t.push(window.setTimeout(g, 560))
                        }, r))
                    };
                return "complete" === document.readyState ? s() : window.addEventListener("load", s, {
                    once: !0
                }), t.push(window.setTimeout(s, 1880 + r)), () => {
                    window.clearInterval(a), t.forEach(window.clearTimeout), window.removeEventListener("load", s), document.body.style.overflow = ""
                }
            }, [g]), "done" === e) return null;
        let u = "PAMI".split(""),
            f = "out" === e,
            b = d % s.M.length,
            w = s.M[b],
            y = 1.508 * (w.width / w.height);
        return (0, t.jsx)("div", {
            "aria-hidden": !0,
            "data-intro": !0,
            className: `fixed inset-0 z-[70] flex items-center justify-center bg-canvas transition-opacity duration-[420ms] ${f?"opacity-0 delay-[260ms]":"opacity-100"}`,
            children: (0, t.jsxs)("div", {
                className: "flex items-center gap-[0.06em] font-medium leading-none tracking-[-0.03em] text-ink",
                style: {
                    fontSize: "clamp(min(3rem, calc((100vw - 48px) / 6.75)), 9vw, 8rem)"
                },
                children: [u.map((e, a) => (0, t.jsx)(n, {
                    index: a,
                    leaving: f,
                    children: e
                }, `h${a}`)), (0, t.jsx)("span", {
                    className: "relative block shrink-0 overflow-hidden",
                    style: {
                        height: "1.508em",
                        width: h ? `${y+.24}em` : "0em",
                        transition: `width ${h?300:560}ms cubic-bezier(0.22,1,0.36,1)`
                    },
                    children: (0, t.jsx)("div", {
                        className: "absolute left-1/2 top-0 -translate-x-1/2",
                        style: {
                            width: `${y}em`,
                            height: "1.508em",
                            transition: "width 300ms cubic-bezier(0.22,1,0.36,1)",
                            animation: f ? void 0 : "loader-chip 360ms cubic-bezier(0.22,1,0.36,1) 1180ms both"
                        },
                        children: s.M.map((e, i) => (0, t.jsx)(a.default, {
                            src: e.src,
                            alt: "",
                            fill: !0,
                            sizes: "(min-width: 1729px) 13.9vw, 240px",
                            priority: i < 2,
                            className: `object-cover transition-opacity duration-150 ${i===b?"opacity-100":"opacity-0"}`
                        }, e.src))
                    })
                }), "DOR".split("").map((e, a) => (0, t.jsx)(n, {
                    index: u.length + a,
                    leaving: f,
                    children: e
                }, `t${a}`))]
            })
        })
    }])
}, 5820, e => {
    "use strict";
    var t = e.i(43476),
        a = e.i(71645),
        i = e.i(90445);
    e.s(["default", 0, function({
        travel: e = 1,
        fit: s = .94,
        className: o = "",
        children: r
    }) {
        let n = (0, a.useRef)(null),
            l = (0, a.useRef)(null);
        return (0, a.useEffect)(() => {
            let t = n.current,
                a = l.current;
            if (!t || !a) return;
            let i = window.matchMedia("(max-width: 1023px)"),
                o = window.matchMedia("(prefers-reduced-motion: reduce)"),
                r = !1,
                d = 0,
                c = !1,
                h = () => {
                    t.style.height = "", a.style.position = "", a.style.top = "", a.style.height = "", a.style.overflow = "", t.style.removeProperty("--pin"), delete t.dataset.pinned
                },
                p = () => {
                    let n = a.firstElementChild;
                    if (n) {
                        if (!i.matches || o.matches) {
                            h(), r = !1;
                            return
                        }(t.dataset.pinned = "true", t.style.height = "", a.style.position = "", a.style.height = "", r = n.scrollHeight <= window.innerHeight * s) ? (t.style.height = `calc(${(1+e)*100}dvh)`, a.style.position = "sticky", a.style.top = "0px", a.style.height = "100dvh", a.style.overflow = "hidden", m()) : h()
                    }
                },
                m = () => {
                    if (c = !1, !r) return;
                    let e = t.offsetHeight - window.innerHeight,
                        a = e > 0 ? Math.min(1, Math.max(0, -t.getBoundingClientRect().top / e)) : 0;
                    t.style.setProperty("--pin", a.toFixed(4)), t.dataset.pinProgress = a < .001 ? "start" : a > .999 ? "end" : "mid"
                },
                g = () => {
                    c || (c = !0, d = requestAnimationFrame(m))
                };
            return p(), window.addEventListener("scroll", g, {
                passive: !0
            }), window.addEventListener("resize", p), i.addEventListener("change", p), o.addEventListener("change", p), () => {
                cancelAnimationFrame(d), window.removeEventListener("scroll", g), window.removeEventListener("resize", p), i.removeEventListener("change", p), o.removeEventListener("change", p), h()
            }
        }, [e, s]), (0, t.jsxs)("div", {
            ref: n,
            className: `relative ${o}`,
            children: [(0, t.jsx)(i.f, {}), (0, t.jsx)("div", {
                ref: l,
                className: "flex flex-col justify-center",
                children: r
            })]
        })
    }])
}, 83054, e => {
    "use strict";
    var t = e.i(43476),
        a = e.i(71645);
    e.s(["default", 0, function({
        text: e
    }) {
        let i = (0, a.useRef)(null),
            s = (0, a.useRef)(null);
        return ((0, a.useEffect)(() => {
            let e = i.current,
                t = s.current;
            if (!e || !t) return;
            let a = () => {
                let t = document.createElement("span");
                t.style.cssText = "position:absolute;visibility:hidden;white-space:pre", e.appendChild(t), t.textContent = "Door";
                let a = t.getBoundingClientRect().width;
                t.textContent = "Dor";
                let i = t.getBoundingClientRect().width;
                t.remove(), e.style.setProperty("--door-o", `${a-i}px`), e.setAttribute("data-door-open", "")
            };
            if (a(), "u" < typeof ResizeObserver) return;
            let o = new ResizeObserver(a);
            return o.observe(t), () => o.disconnect()
        }, []), "Dor" !== e) ? (0, t.jsx)("span", {
            className: "block",
            children: e
        }) : (0, t.jsxs)("span", {
            ref: i,
            className: "block",
            children: ["Do", (0, t.jsx)("span", {
                "aria-hidden": !0,
                className: "door-add"
            }), (0, t.jsx)("span", {
                ref: s,
                className: "door-give inline-block",
                children: "r"
            })]
        })
    }])
}, 97329, e => {
    "use strict";
    e.s(["default", 0, function() {
        return null
    }])
}, 81013, e => {
    "use strict";
    var t = e.i(43476),
        a = e.i(71645),
        i = e.i(82963),
        s = e.i(90445),
        o = e.i(73195),
        r = e.i(76525),
        n = e.i(22016),
        l = e.i(8803),
        d = e.i(58249);
    let c = [
            ["name", "email", !1],
            ["phone", "reason", !0]
        ],
        h = {
            name: {
                type: "text",
                autoComplete: "name"
            },
            email: {
                type: "email",
                autoComplete: "email",
                inputMode: "email"
            },
            phone: {
                type: "tel",
                autoComplete: "tel",
                inputMode: "tel"
            },
            reason: {},
            message: {
                type: "text"
            }
        },
        p = {
            toolname: "start_project",
            tooldescription: "Send Md. Abu Daud Sardar an ICT / networking enquiry."
        },
        m = {
            name: "The full name of the person writing",
            email: "Their email address, where the reply goes",
            phone: "Optional phone number",
            reason: `Why they are writing: ${l.j.reasons.join(" / ")}`,
            message: "A few words about the project or the question"
        },
        g = "mt-1 w-full border-b bg-transparent pb-2 text-body-lg text-white outline-none sm:mt-2 sm:pb-3 transition-colors duration-300 [@media(pointer:coarse)]:min-h-[calc(48*var(--px))] focus:border-white/70";

    function u({
        name: e,
        invalid: a,
        wide: i = !1
    }) {
        let s = l.j.fields[e];
        return (0, t.jsxs)("div", {
            className: i ? "lg:col-span-2" : "",
            children: [(0, t.jsx)("label", {
                htmlFor: `lead-${e}`,
                className: "block text-label text-night-muted",
                children: s.label
            }), "reason" === e ? (0, t.jsx)("select", {
                id: `lead-${e}`,
                name: e,
                defaultValue: l.j.reasons[0],
                toolparamdescription: m.reason,
                className: `${g} cursor-pointer border-white/25 [&>option]:text-ink`,
                children: l.j.reasons.map(e => (0, t.jsx)("option", {
                    value: e,
                    children: e
                }, e))
            }) : (0, t.jsx)("input", {
                id: `lead-${e}`,
                name: e,
                placeholder: s.placeholder,
                "aria-invalid": a || void 0,
                ...h[e],
                toolparamdescription: m[e],
                className: `${g} placeholder:text-white/45 ${a?"border-accent":"border-white/25"}`
            })]
        })
    }

    function f({
        text: e
    }) {
        let i = (0, a.useRef)(null),
            s = (0, a.useRef)(null),
            o = (0, a.useRef)(null);
        return ((0, a.useEffect)(() => {
            let e = i.current,
                t = s.current,
                a = o.current;
            if (!e || !t || !a) return;
            let r = () => {
                e.style.setProperty("--door-o", `${a.offsetLeft-t.offsetLeft}px`), e.setAttribute("data-door", "")
            };
            if (r(), "u" < typeof ResizeObserver) return;
            let n = new ResizeObserver(r);
            return n.observe(t), () => n.disconnect()
        }, []), e.endsWith("DOOR")) ? (0, t.jsxs)(t.Fragment, {
            children: [e.slice(0, -4), (0, t.jsxs)("span", {
                ref: i,
                className: "inline-block whitespace-nowrap",
                children: ["DO", (0, t.jsx)("span", {
                    ref: s,
                    className: "door-o inline-block",
                    children: "O"
                }), (0, t.jsx)("span", {
                    ref: o,
                    className: "door-r inline-block",
                    children: "R"
                })]
            })]
        }) : (0, t.jsx)(t.Fragment, {
            children: e
        })
    }

    function b() {
        let e = (0, a.useRef)(null);
        return (0, a.useEffect)(() => {
            let t = e.current;
            if (!t || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let a = new IntersectionObserver(([e]) => {
                e.isIntersecting ? t.play().catch(() => {}) : t.pause()
            }, {
                rootMargin: "300px 0px",
                threshold: .05
            });
            return a.observe(t), () => a.disconnect()
        }, []), (0, t.jsx)("video", {
            ref: e,
            "aria-hidden": !0,
            poster: "/images/form-sky.webp",
            muted: !0,
            loop: !0,
            playsInline: !0,
            preload: "none",
            className: "absolute inset-0 h-full w-full object-cover",
            children: (0, t.jsx)("source", {
                src: "/videos/form-sky.mp4",
                type: "video/mp4"
            })
        })
    }
    e.s(["default", 0, function() {
        let [e, h] = (0, a.useState)("idle"), [m, g] = (0, a.useState)([]), w = async t => {
            if (t.preventDefault(), "sending" === e) return;
            let a = new FormData(t.currentTarget),
                i = [];
            String(a.get("name") ?? "").trim() || i.push("name");
            let s = String(a.get("email") ?? "").trim();
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) || i.push("email"), g(i), !(i.length > 0)) {
                h("sending");
                try {
                    let e = await fetch("/api/lead", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(Object.fromEntries(a))
                    });
                    e.ok && (0, d.f)("generate_lead", {
                        form_name: "open_the_door",
                        lead_reason: String(a.get("reason") ?? "")
                    }), h(e.ok ? "sent" : "failed")
                } catch {
                    h("failed")
                }
            }
        }, y = "sending" === e;
        return (0, t.jsxs)("div", {
            className: "relative bg-canvas",
            children: [(0, t.jsx)(s.f, {}), (0, t.jsxs)("section", {
                className: "relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden py-4 sm:py-16 lg:py-[7svh]",
                children: [(0, t.jsx)(b, {}), (0, t.jsx)(i.f, {
                    children: (0, t.jsxs)("div", {
                        id: "start-project",
                        "data-cursor-invert": !0,
                        className: "relative bg-night px-6 py-5 sm:px-10 sm:py-12 lg:mx-auto lg:w-3/5 lg:min-w-[calc(680*var(--px))] lg:px-[calc(52*var(--px))] lg:py-[calc(40*var(--px))] [box-shadow:0_calc(18*var(--px))_calc(40*var(--px))_calc(-12*var(--px))_rgba(10,10,10,0.28)]",
                        children: [(0, t.jsx)(s.f, {
                            dark: !0
                        }), (0, t.jsx)("div", {
                            className: "flex items-center",
                            children: (0, t.jsx)("span", {
                                className: "text-label text-night-muted",
                                children: l.j.eyebrow
                            })
                        }), "sent" === e ? (0, t.jsxs)("div", {
                            className: "pt-8 lg:pt-[calc(52*var(--px))]",
                            children: [(0, t.jsx)("h2", {
                                className: "text-section font-medium uppercase text-canvas",
                                children: l.j.sent.title
                            }), (0, t.jsx)("p", {
                                className: "mt-6 max-w-[44ch] text-body text-night-body lg:mt-[calc(30*var(--px))]",
                                children: l.j.sent.body
                            })]
                        }) : (0, t.jsxs)(t.Fragment, {
                            children: [(0, t.jsx)(o.default, {
                                as: "h2",
                                className: "pt-3 text-section font-medium uppercase text-canvas sm:pt-8 lg:pt-[calc(16*var(--px))] lg:text-[calc(68*var(--px))]",
                                children: (0, t.jsx)(f, {
                                    text: l.j.title
                                })
                            }), (0, t.jsxs)(o.default, {
                                className: "flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-2 sm:pt-4 lg:pt-[calc(14*var(--px))]",
                                children: [(0, t.jsx)("span", {
                                    className: "text-body text-night-muted",
                                    children: l.j.direct.label
                                }), (0, t.jsx)("a", {
                                    href: `mailto:${l.j.direct.email}`,
                                    className: "inline-flex items-center border-b border-white/30 pb-[calc(2*var(--px))] text-body text-canvas transition-colors duration-300 [@media(pointer:coarse)]:min-h-[calc(48*var(--px))] hover:border-white sm:text-body-lg",
                                    children: l.j.direct.email
                                })]
                            }), (0, t.jsxs)("form", {
                                onSubmit: w,
                                noValidate: !0,
                                ...p,
                                children: [(0, t.jsx)("input", {
                                    type: "text",
                                    name: "website",
                                    tabIndex: -1,
                                    autoComplete: "off",
                                    "aria-hidden": "true",
                                    className: "sr-only"
                                }), c.map(([e, a, i]) => (0, t.jsxs)(o.default, {
                                    className: `grid gap-y-4 pt-4 sm:gap-y-7 sm:pt-7 lg:grid-cols-2 lg:gap-x-[calc(35*var(--px))] lg:pt-[calc(34*var(--px))] ${i?"grid-cols-[2fr_3fr] gap-x-4":"grid-cols-1"}`,
                                    children: [(0, t.jsx)(u, {
                                        name: e,
                                        invalid: m.includes(e)
                                    }), (0, t.jsx)(u, {
                                        name: a,
                                        invalid: m.includes(a)
                                    })]
                                }, e)), (0, t.jsx)(o.default, {
                                    className: "grid grid-cols-1 pt-4 sm:pt-7 lg:pt-[calc(34*var(--px))]",
                                    children: (0, t.jsx)(u, {
                                        name: "message",
                                        invalid: !1,
                                        wide: !0
                                    })
                                }), (0, t.jsxs)(o.default, {
                                    className: "flex flex-row items-center gap-4 pb-3 pt-5 sm:gap-[calc(36*var(--px))] sm:pb-20 sm:pt-9 lg:pb-[calc(46*var(--px))] lg:pt-[calc(36*var(--px))]",
                                    children: [(0, t.jsx)(r.U, {
                                        type: "submit",
                                        tone: "invert",
                                        disabled: y,
                                        className: "shrink-0 whitespace-nowrap",
                                        children: y ? l.j.sending : l.j.submit
                                    }), (0, t.jsx)("p", {
                                        className: `text-label ${"failed"===e?"text-accent":"text-night-muted"}`,
                                        "aria-live": "polite",
                                        children: "failed" === e ? l.j.failed : m.length > 0 ? l.j.invalid : l.j.note
                                    })]
                                }), (0, t.jsx)(o.default, {
                                    className: "sm:-mt-14 lg:-mt-[calc(34*var(--px))]",
                                    children: (0, t.jsxs)("p", {
                                        className: "text-label text-night-muted",
                                        children: [l.j.privacy.text, " ", (0, t.jsx)(n.default, {
                                            href: l.j.privacy.href,
                                            className: "underline underline-offset-4 transition-colors hover:text-white",
                                            children: l.j.privacy.label
                                        })]
                                    })
                                })]
                            })]
                        })]
                    })
                })]
            })]
        })
    }])
}, 10107, e => {
    "use strict";
    var t = e.i(43476),
        a = e.i(25164),
        i = e.i(22016),
        s = e.i(71645),
        o = e.i(82963),
        r = e.i(90445),
        n = e.i(68998),
        l = e.i(8803);
    let d = [{
        slug: "figcoms",
        name: "Figcoms",
        display: "FIGCOMS",
        category: "Product · Venture",
        tags: ["Product Design", "UX | UI", "Art Direction", "Motion & 3D"],
        summary: "Figcoms is a workflow platform built on a simple idea: Figma comments are powerful, but the work around them is broken. Instead of pulling teams out of Figma, Figcoms extends it - turning scattered comments into a structured, syncable workflow that lives where the work already happens.",
        abstract: "Figcoms is a workflow platform I co-founded that turns scattered Figma comments into a structured workflow inside Figma. Past ten frames nobody could tell what was waiting, in review or done; I designed the product - the board, four states and an emoji-based status system - and built the identity, motion language and landing page. We were two people over four months; it was #33 on Product Hunt the day it shipped and has been used on real projects since.",
        meta: {
            role: "Brand & Product Design",
            timeline: "4 Months",
            year: "2025",
            team: "Co-Founder"
        },
        contribution: ["Co-founded Figcoms and designed the product: the board, the four states, and the flow between them.", "Replaced the first control set with an emoji-based status system once it started adding complexity instead of removing it.", "Built the identity, the motion language and the landing page in parallel with the app."],
        framing: [{
            label: "(WHY IT EXISTS)",
            body: "Out of work with the design and dev teams at Elementor and Salesforce. Everyone comments inside Figma; past ten frames nobody can tell what is waiting, working, in review or done."
        }, {
            label: "(THE FIRST VERSION DID TOO MUCH)",
            body: "The early controls turned every comment into a form. They were cut for four states and an emoji."
        }, {
            label: "(AFTER LAUNCH)",
            body: "Two people, four months. #33 on Product Hunt the day it shipped, and used on real projects since."
        }],
        cover: "/images/project-figcoms.png",
        hero: {
            src: "/projects/figcoms/ui-design-1.jpg",
            width: 1280,
            height: 720,
            alt: "Figcoms - the review board, walked through",
            video: "/projects/figcoms/ui-design-1.mp4"
        },
        statements: [{
            label: "OVERVIEW",
            body: "Figcoms started from a problem every product team eventually hits: at small scale, Figma comments are a superpower - fast, visual, in-context. At team scale, they become noise. Hundreds of comments across frames. Unclear ownership. Lost priorities. Conversations that drift into Slack, Notion, and tickets - far from the design."
        }, {
            label: "THE CHALLENGE",
            body: "Designers, developers, PMs, and clients all comment inside Figma - but the moment a project crosses ten frames, the system breaks down. Important feedback gets buried. Tasks are tracked manually in external tools. Handoffs are unclear. Replacing Figma was off the table - whatever we built had to feel like an extension of an existing habit."
        }, {
            label: "THE SOLUTION",
            body: "Figcoms reads the file you already share. Comments become structured tasks across Backlog → Working → In Review → Done. Replies stay threaded with the work. A real-time sync layer pushes every status change back into Figma. The result is a workflow lighter than a project tool and sharper than scattered comments."
        }],
        processTitle: "Process",
        steps: [{
            n: "01",
            title: "Research & Context",
            body: "We mapped how teams actually use Figma comments today. The pain pointed to ownership, priority, and continuity - not to Figma itself."
        }, {
            n: "02",
            title: "Concept & Flow",
            body: "The core mechanic became “one link, instant clarity.” Paste a Figma URL, get an organized workspace built around four states every team already speaks."
        }, {
            n: "03",
            title: "UX/UI & Interaction",
            body: "Soft cards, generous whitespace, and a typographic hierarchy that lets the comment lead. Emoji-based status changes replaced heavy controls."
        }, {
            n: "04",
            title: "System & Experience",
            body: "Identity, motion language, and landing page were built in parallel with the app so marketing and product speak one sentence."
        }],
        sections: [{
            title: "How It Works",
            body: "Paste a Figma link. Every comment becomes a task with an owner and a status, and every change syncs back - what the team sees here is what they see in the file.",
            stats: [],
            media: [{
                src: "/projects/figcoms/userflow-diagram.png",
                width: 1968,
                height: 1230,
                alt: "Figcoms - the user flow, from pasted link to organized board",
                group: "process",
                stage: "User Flow"
            }, {
                src: "/projects/figcoms/ux-diagram.png",
                width: 1968,
                height: 1230,
                alt: "Figcoms - the board structure across four states",
                group: "process",
                stage: "Board Structure"
            }, {
                src: "/projects/figcoms/sync-diagram.png",
                width: 1968,
                height: 1230,
                alt: "Figcoms - the real-time sync layer back into Figma",
                group: "process",
                stage: "Sync Layer"
            }]
        }, {
            title: "The Board",
            body: "The interface had to look like a workflow tool without feeling like one. A Kanban-style flow across Backlog → Working → In Review → Done, stress-tested on real projects before any pixel was drawn.",
            stats: [],
            media: [{
                src: "/projects/figcoms/ui-board.png",
                width: 1968,
                height: 1142,
                alt: "Figcoms - the review board in the browser",
                board: 984
            }, {
                src: "/projects/figcoms/ux-board.png",
                width: 1968,
                height: 1212,
                alt: "Figcoms - comments lifted out of the file and onto cards",
                board: 984
            }]
        }, {
            title: "In The Detail",
            body: "Soft cards, generous whitespace, and emoji-based status changes - fewer clicks, more personality, and a language teams already speak inside Figma.",
            stats: [],
            media: [{
                src: "/projects/figcoms/ui-detail-a.png",
                width: 1288,
                height: 1230,
                alt: "Figcoms - reacting to a comment from the picker",
                span: "half"
            }, {
                src: "/projects/figcoms/ui-detail-b.png",
                width: 1288,
                height: 1232,
                alt: "Figcoms - a comment card and its thread",
                span: "half"
            }]
        }, {
            title: "Marketing Material",
            body: "Identity, motion language, and landing page were built in parallel with the app, so the product and the way it is talked about speak one sentence.",
            stats: [],
            layout: "pin",
            media: [{
                src: "/projects/figcoms/marketing/email-waitlist.webp",
                width: 1425,
                height: 7257,
                alt: "Figcoms - the waitlist email: You are officially on the list, an invite prompt, and a look at the board ahead",
                span: "inset"
            }, {
                src: "/projects/figcoms/marketing/step1-form.webp",
                width: 1474,
                height: 1744,
                alt: "Figcoms landing, step one - Welcome to Figcoms, log in with Google"
            }, {
                src: "/projects/figcoms/marketing/step1-visual.webp",
                width: 1626,
                height: 1744,
                alt: "A board with cards moving from In Review to Working to Done, on yellow"
            }, {
                src: "/projects/figcoms/marketing/step2-form.webp",
                width: 1474,
                height: 1744,
                alt: "Figcoms landing, step two - connect your Figma account"
            }, {
                src: "/projects/figcoms/marketing/step2-visual.webp",
                width: 1626,
                height: 1744,
                alt: "The Figcoms mark beside the Figma mark, on purple"
            }, {
                src: "/projects/figcoms/marketing/step3-form.webp",
                width: 1474,
                height: 1744,
                alt: "Figcoms landing, step three - paste a Figma file URL and load its comments"
            }, {
                src: "/projects/figcoms/marketing/step3-visual.webp",
                width: 1626,
                height: 1744,
                alt: "Four teammates around a Figcoms mark, their comments in flight, on green"
            }]
        }, {
            title: "Shipped",
            framing: [{
                label: "(SINCE)",
                body: "TODO(dor): users, teams or projects on Figcoms since launch - a real number, or the honest sentence if there is no number."
            }],
            stats: [],
            media: [{
                src: "/projects/figcoms/ui-screens.png",
                width: 1967,
                height: 1211,
                alt: "Figcoms - the board on desktop",
                board: 984
            }, {
                src: "/projects/figcoms/ui-design-2.jpg",
                width: 1280,
                height: 720,
                alt: "Figcoms - status change interaction",
                span: "full",
                video: "/projects/figcoms/ui-design-2.mp4",
                videoOnce: !0
            }]
        }],
        next: "imotion"
    }, {
        slug: "rise",
        name: "Rise",
        display: "RISE",
        category: "Product · In-house",
        tags: ["Product Design", "Brand Design", "UX | UI", "Art Direction", "Motion & 3D"],
        summary: "Rise is an AI-powered programmatic advertising company building machine-learning infrastructure for publishers across web, in-app, and CTV. We helped evolve Rise from a deeply technical infrastructure brand into a scalable, premium, AI-first visual ecosystem - one that speaks the same language across brand, product, and marketing.",
        abstract: "Brand and product design for Rise, an AI-powered programmatic advertising company, over 17 months with its in-house studio. Rise was a deeply technical infrastructure brand; I built its brand system across product, marketing and events, designed the Dashboard Finder across 45+ Looker Studio dashboards and the customer dashboard, and made the motion and 3D in-house - one visual language across brand, product and marketing.",
        meta: {
            role: "Brand · Product · Marketing · Motion & 3D",
            timeline: "17 Months",
            year: "2025-2026",
            team: "In-House Studio"
        },
        contribution: ["Designed the Dashboard Finder across 45+ Looker Studio dashboards.", "Designed the customer dashboard: which KPIs lead, which client data stays out.", "Built the brand system with the in-house studio, applied across product, marketing and events.", "Made the motion and 3D in-house."],
        cover: "/images/project-rise.png",
        hero: {
            src: "/projects/rise/hero.png",
            width: 1968,
            height: 1091,
            alt: "Rise - case study hero"
        },
        statements: [{
            label: "OVERVIEW",
            body: "Rise builds the AI-driven infrastructure behind programmatic advertising - real-time auctions, optimization models, large-scale data. We led the evolution of its brand from technical AdTech company into a premium, AI-first visual ecosystem coherent across product, web, motion, and marketing."
        }, {
            label: "THE CHALLENGE",
            body: "AdTech is one of the hardest categories to brand. The work is invisible - auctions that close in milliseconds, optimization models that adjust budgets in real time, infrastructure measured in throughput and revenue lift. The challenge was to translate technical depth into a visual language that signals premium AI without clichés."
        }, {
            label: "THE SOLUTION",
            body: "A unified visual ecosystem built in layers. A refreshed brand identity at the core. A modular design system that powers both the dashboard UI and the marketing surface. A 3D and motion language with a cinematic, AI-native edge. And an AI-augmented creative pipeline fast enough for a startup-pace marketing team."
        }],
        processTitle: "Approach",
        steps: [{
            n: "01",
            title: "Research & System",
            body: "We audited every existing Rise touchpoint to map the gaps between what Rise was technically and what it looked like externally. The brief: evolve, don’t replace."
        }, {
            n: "02",
            title: "Brand Evolution",
            body: "A refined typographic system, a sharper palette, and a 3D-led key visual approach that signals AI without leaning on clichés. Every brand asset rebuilt to scale."
        }, {
            n: "03",
            title: "Product & Web",
            body: "Website and dashboard UI treated as one system - same components, same logic, same rhythm, so a customer moves from marketing to product without a seam."
        }, {
            n: "04",
            title: "Motion & AI",
            body: "Motion and 3D became the brand’s signature surface. AI-augmented workflows turned weeks of exploration into days while raising visual quality."
        }],
        sections: [{
            title: "Dashboard Finder",
            framing: [{
                label: "(45+ DASHBOARDS. FINDING ONE WAS THE TASK.)",
                body: "Reporting had grown across Looker Studio until locating the right file was part of the work. Two months: enough to organize what existed, not to rebuild the data under it."
            }, {
                label: "(FINDABILITY OVER REPORTING)",
                body: "One entry point, structured around how account managers search rather than how the data is stored."
            }],
            part: {
                label: "(PART 01)",
                title: "Product Systems",
                body: "Two internal tools for a company whose reporting had outgrown its own filing. Both start from an information problem rather than a visual one."
            },
            label: "(SYSTEM 01 · DASHBOARD FINDER)",
            body: "One search for 45 Looker dashboards across Rise and SaaS. Instead of hunting by name, the team picks fields, measures, dimensions, time frame, and every dashboard is ranked live by how well it matches: perfect first, gaps shown honestly. Final UI below, with the discovery, wireframes and flow that led there.",
            stats: [{
                value: "45+",
                label: "dashboards in one index"
            }, {
                value: "2",
                label: "platforms searched together"
            }, {
                value: "4",
                label: "filters ranking every result"
            }],
            media: [{
                src: "/projects/rise/finder-discovery.png",
                width: 1968,
                height: 1504,
                alt: "Dashboard Finder - discovery and UX definition",
                group: "process",
                stage: "Discovery"
            }, {
                src: "/projects/rise/finder-userflow.png",
                width: 1968,
                height: 1504,
                alt: "Dashboard Finder - user flow",
                group: "process",
                stage: "User Flow"
            }, {
                src: "/projects/rise/finder-wireframes.png",
                width: 1968,
                height: 1504,
                alt: "Dashboard Finder - lo-fi wireframes",
                group: "process",
                stage: "Wireframes"
            }],
            band: "finder"
        }, {
            title: "Customer Dashboard",
            framing: [{
                label: "(CLIENTS HAD TO ASK A PERSON)",
                body: "A parent account wanting its network's performance went through its account manager. Part of that data was confidential and could not simply be handed over."
            }, {
                label: "(KPIS FIRST, DETAIL SECOND)",
                body: "The state of a network in one glance, with the restricted layer left out of the interface entirely."
            }],
            label: "(SYSTEM 02 · CUSTOMER DASHBOARD)",
            body: "The client-facing side of the platform. A parent account sees its whole network on one screen, KPI health on top, child organizations ranked below, settings and blocklists self-serve. Monitor, locate, act, without a single ticket to the Rise team. Client data anonymized throughout.",
            stats: [{
                value: "1",
                label: "screen for the whole network"
            }, {
                value: "4",
                label: "KPIs above the fold"
            }, {
                value: "3",
                label: "tabs, all self-serve"
            }],
            band: "admin",
            media: [{
                src: "/projects/rise/cd-discovery.png",
                width: 1968,
                height: 1504,
                alt: "Customer Dashboard - discovery and UX definition",
                group: "process",
                stage: "Discovery"
            }, {
                src: "/projects/rise/cd-userflow.png",
                width: 1968,
                height: 1504,
                alt: "Customer Dashboard - user flow",
                group: "process",
                stage: "User Flow"
            }, {
                src: "/projects/rise/cd-wireframes.png",
                width: 1968,
                height: 1504,
                alt: "Customer Dashboard - lo-fi wireframes",
                group: "process",
                stage: "Wireframes"
            }]
        }, {
            part: {
                label: "(PART 02)",
                title: "Brand Ecosystem",
                body: "The same company, the other half of the job: one visual system that had to survive brand, product, marketing, events, 3D and a sales deck without becoming four different companies."
            },
            title: "Visual Ecosystem",
            body: "Four layers: brand sets the tone, product applies it, marketing extends it, motion carries it.",
            stats: [],
            band: "gallery",
            media: [{
                src: "/projects/rise/cd-system.jpg",
                width: 1990,
                height: 1903,
                alt: "Rise - brand system: palette, logo, shapes, tags and imagery",
                span: "inset",
                note: "The brand system on one board - palette, logo, shapes, tags and imagery."
            }]
        }, {
            title: "Marketing Ecosystem",
            body: "Landing pages, ads, decks, social and event branding, all from one modular system.",
            stats: [],
            media: [{
                src: "/projects/rise/marketing-2.jpg",
                width: 1280,
                height: 720,
                alt: "Rise - the 3D system running across the live site",
                span: "full",
                video: "/projects/rise/marketing-2.mp4"
            }]
        }, {
            title: "Motion & 3D System",
            body: "Modeled, lit and composited in-house rather than commissioned - one material library, reused.",
            stats: [],
            media: [{
                src: "/projects/rise/marketing-1.jpg",
                width: 1280,
                height: 798,
                alt: "Rise - marketing motion reel",
                span: "full",
                video: "/projects/rise/marketing-1.mp4"
            }]
        }, {
            title: "Pieces of Tomorrow",
            framing: [{
                label: "(WHAT CHANGED)",
                body: 'TODO(dor): what the Dashboard Finder changed for account managers - adoption, time saved, or simply "in daily use by the AM and sales teams" if that is the honest version.'
            }, {
                label: "(WHAT SHIPPED)",
                body: "TODO(dor): which of these systems are live today, and where."
            }],
            label: "(RISE · KICK OFF 26)",
            body: "Full branding for Rise’s internal 2026 kick off, from concept to the room itself. One shape system carried across print, physical objects, stage screens and motion.",
            stats: [],
            band: "shapes",
            layout: "chapters",
            notes: [{
                label: "PHYSICAL PRODUCTION",
                body: "Every puzzle piece was designed in house and produced with local vendors: CNC cut, hand finished, and color matched to the brand palette. Posters, legend cards and table sets were printed and assembled for every team in the company."
            }, {
                label: "3D & MOTION",
                body: "The same pieces were rebuilt in 3D for the digital layer of the event: animated loops for the stage screens, reveal videos and social assets, all rendered in the brand colors and reused across Rise channels after the kick off."
            }],
            media: [{
                src: "/projects/rise/kickoff-poster-red.jpg",
                width: 1074,
                height: 1520,
                alt: "Rise kick off - “Every piece matters” poster"
            }, {
                src: "/projects/rise/kickoff-poster-blue.jpg",
                width: 1074,
                height: 1520,
                alt: "Rise kick off - “Connect the pieces” poster"
            }, {
                src: "/projects/rise/kickoff-table.jpg",
                width: 856,
                height: 1520,
                alt: "Rise kick off - printed legend cards and table set",
                stage: "PHYSICAL PRODUCTION"
            }, {
                src: "/projects/rise/kickoff-build.jpg",
                width: 856,
                height: 1520,
                alt: "Rise kick off - assembled puzzle piece",
                stage: "PHYSICAL PRODUCTION"
            }, {
                src: "/projects/rise/kickoff-pieces.png",
                width: 760,
                height: 1520,
                alt: "Rise kick off - the shape system built in 3D",
                stage: "3D & MOTION"
            }, {
                src: "/projects/rise/kickoff-stage.jpg",
                width: 1140,
                height: 1520,
                alt: "Rise kick off - the stage screen in the room",
                stage: "3D & MOTION"
            }]
        }],
        next: "figcoms"
    }, {
        slug: "imotion",
        name: "iMotion",
        display: "IMOTION",
        category: "Brand · Device launch",
        tags: ["Brand Design", "Product Design", "Art Direction"],
        summary: "A brand and digital launch for iMotion, a professional EMDR device that runs visual, auditory and tactile stimulation from one unit instead of three. Identity, product communication, and the site therapists pre-order it on.",
        abstract: "Brand and digital launch for iMotion, a professional EMDR device that runs visual, auditory and tactile stimulation from one unit instead of three. A new clinical device has to feel credible without going cold; I built the brand system, designed how the device is explained, and designed the product site and the pre-order flow therapists reserve it through. The device has shipped and customers have received it.",
        meta: {
            role: "Brand & Product Designer",
            timeline: "3 Months",
            year: "2025 / 2026",
            team: "Co-founded studio"
        },
        contribution: ["Built the brand system - typography, palette and the rules that keep a clinical device from reading cold.", "Designed how the device is explained: one unit doing what three separate tools used to.", "Designed the product site and the pre-order flow therapists reserve the device through."],
        framing: [{
            label: "(THE PROBLEM)",
            body: "EMDR therapists typically run visual, auditory, and tactile stimulation from separate tools. iMotion brings the three into one device, so the therapist manages the session without switching between disconnected equipment."
        }, {
            label: "(TRUST & POSITIONING)",
            body: "A new clinical device has to feel credible without going cold or overly medical. So the product is presented through precise explanation: what the system is, what is included, how it is used in session, and the practical layer - support, warranty, shipping."
        }, {
            label: "(WHAT CHANGED)",
            body: "Shipped. Customers have placed orders and received devices. The product has since been refined with industrial designers - the look and the functionality improved, the same idea carried to a modern standard."
        }],
        cover: "/images/project-imotion.png",
        hero: {
            src: "/projects/imotion/hero-band.jpg",
            width: 2624,
            height: 1548,
            alt: "The iMotion device, controller and companion app",
            span: "full"
        },
        heroAfterMeta: !0,
        statements: [{
            label: "OVERVIEW",
            body: "iMotion is a health-tech startup creating professional EMDR tools for therapists. The project focused on shaping the brand, product story, and digital presence around trust, clarity, and clinical confidence."
        }, {
            label: "THE CHALLENGE",
            body: "The product lives in a sensitive space: therapy, trauma treatment, and professional care. The brand had to feel advanced without becoming cold, technical without feeling complicated, and trustworthy without sounding medical-generic."
        }, {
            label: "THE SOLUTION",
            body: "A clean, premium visual and verbal system that positions iMotion as a clinic-ready EMDR tool - simple to understand, easy to trust, and designed to support therapists without interrupting the session."
        }],
        processTitle: "Approach",
        steps: [{
            n: "01",
            title: "Positioning",
            body: "Defined the product’s core story around trust, clinical flow, and multi-sensory EMDR support."
        }, {
            n: "02",
            title: "Brand System",
            body: "A restrained visual direction using light tones, sharp typography, product focus, and medical-tech precision."
        }, {
            n: "03",
            title: "Website Structure",
            body: "A landing-page narrative that explains the product, its use cases, and its value for therapists."
        }, {
            n: "04",
            title: "Product Communication",
            body: "Translated technical features into clear user benefits across visual, auditory, and tactile stimulation."
        }],
        sections: [{
            title: "One Device. Three Stimulations.",
            body: "iMotion brings visual, auditory, and tactile stimulation into one connected EMDR tool. The goal was to present the device as a complete clinical system, not a collection of separate accessories - making the value clear from the first interaction.",
            stats: [],
            media: [{
                src: "/projects/imotion/device-trio.jpg",
                width: 2622,
                height: 1522,
                alt: "The iMotion base and light bar annotated - controller, tactile stimulation, visual stimulation and the start/stop button",
                span: "full",
                video: "/projects/imotion/device-screen.mp4",
                videoPoster: "/projects/imotion/device-screen.jpg",
                videoInset: {
                    left: "61.14%",
                    top: "14.52%",
                    width: "33.52%",
                    height: "71.42%"
                }
            }, {
                src: "/projects/imotion/companion-app.jpg",
                width: 2630,
                height: 1316,
                alt: "Combining visual, auditory and tactile stimulation - the iMotion app icon on a phone",
                span: "full"
            }, {
                src: "/projects/imotion/stimulation.jpg",
                width: 2618,
                height: 1298,
                alt: "The blue field the brand uses for the stimulation itself",
                span: "full"
            }]
        }, {
            title: "Website & Pre-Order Flow",
            body: "A product-led website that presents iMotion as a professional EMDR system and guides therapists toward reserving the device. Calm layouts, focused product visuals, sharp messaging, and a direct path from understanding the device to taking action - supporting pre-orders without feeling aggressive.",
            stats: [],
            media: [{
                src: "/projects/imotion/website.png",
                width: 1968,
                height: 1142,
                alt: "iMotion - Website & Pre-Order Flow (1)"
            }, {
                src: "/projects/imotion/web-card-1.png",
                width: 1090,
                height: 836,
                alt: "iMotion - pre-order flow, step 1",
                span: "third",
                group: "stack"
            }, {
                src: "/projects/imotion/web-card-2.png",
                width: 1090,
                height: 836,
                alt: "iMotion - pre-order flow, step 2",
                span: "third",
                group: "stack"
            }, {
                src: "/projects/imotion/web-card-3.png",
                width: 1090,
                height: 836,
                alt: "iMotion - pre-order flow, step 3",
                span: "third",
                group: "stack"
            }, {
                src: "/projects/imotion/web-card-4.png",
                width: 1090,
                height: 836,
                alt: "iMotion - pre-order flow, step 4",
                span: "third",
                group: "stack"
            }]
        }, {
            title: "Brand System",
            framing: [{
                label: "(WHAT SHIPPED)",
                body: "TODO(dor): where iMotion stands now - pre-orders open, units out, clinics using it. Whatever is true and public."
            }],
            body: "Sharp typography, a restrained color palette, and clean visual rules create a brand that feels precise without becoming cold - calm, trustworthy, and easy to recognize across the website, product visuals, decks, and marketing touchpoints.",
            stats: [],
            media: [{
                src: "/projects/imotion/brand-card-1.webp",
                width: 2624,
                height: 1486,
                alt: "The iMotion wordmark on its ground",
                span: "full",
                group: "pile"
            }, {
                src: "/projects/imotion/brand-card-2.webp",
                width: 2624,
                height: 1486,
                alt: "The wordmark enlarged to outlines, o t i o running off both edges",
                span: "full",
                group: "pile"
            }, {
                src: "/projects/imotion/brand-card-3.webp",
                width: 2624,
                height: 1486,
                alt: "Type specimen - Poppins Medium, alphabet and numerals",
                span: "full",
                group: "pile"
            }, {
                src: "/projects/imotion/brand-card-4.webp",
                width: 2624,
                height: 1486,
                alt: "A New Standard For EMDR Tools, set on blue silk",
                span: "full",
                group: "pile"
            }, {
                src: "/projects/imotion/brand-card-5.webp",
                width: 2624,
                height: 1486,
                alt: "An approach and perspective that blend technology with emotion",
                span: "full",
                group: "pile"
            }, {
                src: "/projects/imotion/brand-billboard.jpg",
                width: 2624,
                height: 1040,
                alt: "The brand out of doors - a hoarding reading “a tool both patients and therapists can fully trust”, beside the icon set",
                span: "full"
            }]
        }],
        next: "israel-police"
    }, {
        slug: "gloog",
        name: "Gloog",
        display: "GLOOG",
        category: "Product · Live",
        tags: ["Product Design", "UX | UI", "Art Direction", "Motion & 3D"],
        summary: "An autonomous bar for crowded events. GLOOG takes ordering, paying and pickup off the bartender and puts them on a screen people glance at. V1 is pouring in real venues. V2 doubles the output, shortens the path to a drink, and turns the screen into ad inventory.",
        meta: {
            role: "Brand & Product Design",
            timeline: "3 Months",
            year: "2026",
            team: "Solo Project"
        },
        contribution: ["Designed the full ordering flow, from attract screen to pickup, including the interruptions and the error states.", "Took the product from V1 to V2: two dispensing sides, fewer taps before the drink, and advertising inventory inside the ordering screens.", "Placed the payment and upsell moments so they add steps to the business rather than to the queue.", "Built the brand and the one-pager that sells the machine to venues and producers."],
        framing: [{
            label: "(THE PROBLEM)",
            body: "At a crowded event the bar is the bottleneck. Ordering, paying, and pickup all compete for one bartender's attention, and noise and pressure make every extra interaction slower. Gloog moves that whole flow into an autonomous machine."
        }, {
            label: "(THE CONSTRAINT)",
            body: "Loud room, crowded floor, a screen people glance at. The interface had to talk fast and in motion: an animation signals the drink is ready, reminds the customer to collect it, and returns the machine to its loading state after pickup. And the ordering flow had to reach dispensing in as few taps as possible."
        }, {
            label: "(V1)",
            body: "The first version dispensed from one side. It proved the core experience - and showed its limits: one output side capped how many drinks a machine could pour, and the ordering flow had more steps than it needed."
        }, {
            label: "(V2 · THE DECISION)",
            body: "Two dispensing sides, doubling the machine's potential output. A shorter ordering flow with fewer taps before the drink. Upsells folded into the screens that already existed rather than added as a step of their own.",
            versions: !0
        }, {
            label: "(THE BUSINESS LAYER)",
            body: "V2 also opened advertising inventory inside the ordering screens - a second reason for alcohol suppliers, event sponsors, and partners to want the machine in the room. The screen became a service interface and a sellable media surface at once.",
            adInventory: !0,
            feature: {
                label: "PRODUCER DASHBOARD",
                title: "All the revenue, data and control in one place.",
                bullets: ["Real-time revenue transparency", "Control over free drinks", "Data by event, drink and time"],
                side: "left",
                image: {
                    src: "/projects/gloog/producer-dashboard.webp",
                    width: 1288,
                    height: 798,
                    alt: "The producer dashboard, showing revenue and event data for a machine"
                }
            }
        }, {
            label: "(WHAT CHANGED)",
            body: "V1 to V2 improved both sides of the product: more capacity for the venue, more commercial value per machine.",
            results: !0
        }],
        cover: "/images/project-gloog.png",
        hero: {
            src: "/projects/gloog/hero-band.jpg",
            width: 2624,
            height: 1496,
            alt: "The GLOOG mark lit on a purple starfield",
            src1x: "/projects/gloog/hero-band@1x.jpg",
            small: {
                src: "/projects/gloog/hero-band-m.webp",
                width: 780,
                height: 860,
                bleed: !0
            }
        },
        heroAfterMeta: !0,
        statements: [],
        processTitle: "Process",
        steps: [{
            n: "01",
            title: "Map the queue",
            body: "Six moments from attract to pick up, with the interruptions and the error states drawn in before any visual direction."
        }, {
            n: "02",
            title: "Design for a glance",
            body: "A loud room and a screen people look at for seconds. Motion carries the state: pouring, ready, collect, reset."
        }, {
            n: "03",
            title: "Shorten the path to a drink",
            body: "Fewer taps before dispensing, payment kept to the steps that still feel safe, and upsells folded into screens that already existed."
        }, {
            n: "04",
            title: "Build the system",
            body: "One set of components, colors and type that every screen reuses, so the V2 screens could be assembled fast."
        }],
        sections: [{
            title: "The Flow",
            body: "The full journey was mapped before any visual direction: attract screen, age gate, menu, options and upsells, summary, payment and success. Every branch was written down, including what the kiosk offers for each drink type and what happens when a customer says no.",
            stats: [],
            diagrams: ["flow", "upsell"],
            media: [{
                src: "/projects/gloog/d-constellation.webp",
                width: 2624,
                height: 1640,
                alt: "One machine, six moments - the user-flow constellation: the machine at the centre, six branches fanning out to attract, choose drink, upsell moment, tap to pay, pouring, and ready",
                span: "full",
                src1x: "/projects/gloog/d-constellation@1x.webp",
                hideBelowLg: !0
            }, {
                src: "/projects/gloog/d-kiosk-flow.webp",
                width: 2624,
                height: 1760,
                alt: "Kiosk user flow, from the attract screen to pick up - start, attract screen, the 18+ gate, main menu, choose category, drink options, the upsell, add to cart, order summary, payment, approved, pouring, ready, pick up",
                span: "full",
                src1x: "/projects/gloog/d-kiosk-flow@1x.webp",
                small: {
                    src: "/projects/gloog/d-kiosk-flow-m.webp",
                    width: 780,
                    height: 3342,
                    upTo: 1023
                }
            }, {
                src: "/projects/gloog/d-upsell-logic.webp",
                width: 2624,
                height: 1520,
                alt: "Upsell logic, by drink type - a mix drink is offered a premium upgrade, an extra shot, a promo and a chaser; beer a second-beer promo and a chaser; wine 25 ml more and a second glass; a cocktail a second-cocktail promo; every path ends at the order summary",
                span: "full",
                src1x: "/projects/gloog/d-upsell-logic@1x.webp",
                hideBelowLg: !0
            }]
        }, {
            title: "Payment & Upsell",
            body: "Payment flows were simplified to reduce friction while maintaining clarity and trust. Upsell moments were carefully positioned to feel natural within the flow, without interrupting the user’s intent. Error states and edge cases keep continuity even when things don’t go as expected.",
            stats: [],
            diagrams: ["payment"],
            media: [{
                src: "/projects/gloog/d-payment.webp",
                width: 2624,
                height: 1280,
                alt: "Payment and upsell - where the business steps sit inside the order: drink selected, the upsell tagged as the revenue layer, tap card or phone, approved, pouring, pick up, with a declined card routed straight back to the tap",
                span: "full",
                src1x: "/projects/gloog/d-payment@1x.webp",
                hideBelowLg: !0
            }],
            features: [{
                label: "CUSTOMER INTERFACE",
                title: "Order on the phone. Scan at the machine.",
                bullets: ["Double click to pay, Apple Pay and Google Pay", "QR at the machine starts the pour", "Age verification built in, 18+ or 21+", "Facial recognition or ID scan", "No lines, no cash, no waiting"],
                side: "right",
                image: {
                    src: "/projects/gloog/customer-interface.webp",
                    width: 1288,
                    height: 1137,
                    alt: "The phone ordering flow, from the drink list to the code scanned at the machine"
                }
            }]
        }, {
            title: "The Screens",
            body: "Interface decisions were informed by established patterns from high-performing products, adapted into a fast-paced physical environment. Key actions, navigation, and feedback are always within immediate reach and easy to understand.",
            stats: [],
            media: [{
                src: "/projects/gloog/ui-screens.webp",
                width: 2624,
                height: 2428,
                alt: "Eight kiosk screens from attract to pick up - the start screen, the age gate, the menu, a drink added, the shots sheet, the order summary, pay at the terminal, and the drink being prepared",
                span: "full",
                src1x: "/projects/gloog/ui-screens@1x.webp",
                small: {
                    src: "/projects/gloog/ui-screens-m.webp",
                    width: 780,
                    height: 2730,
                    bleed: !0
                }
            }]
        }, {
            title: "Design System",
            body: "One small system behind every screen: a dark base, five grays, three neon accents and two purples, one Hebrew typeface at two sizes, and a set of components the kiosk reuses everywhere.",
            stats: [],
            palette: {
                label: "COLORS · DARK BASE, FIVE GRAYS, THREE NEONS, TWO PURPLES",
                swatches: [{
                    name: "Base",
                    hex: "#1D0E32"
                }, {
                    name: "Ink",
                    hex: "#303030"
                }, {
                    name: "Gray 60",
                    hex: "#686868"
                }, {
                    name: "Gray 30",
                    hex: "#BABABA"
                }, {
                    name: "Gray 20",
                    hex: "#CFCFCF"
                }, {
                    name: "Gray 10",
                    hex: "#EFEFEF"
                }, {
                    name: "White",
                    hex: "#FFFFFF"
                }, {
                    name: "Neon yellow",
                    hex: "#E5FF15"
                }, {
                    name: "Neon green",
                    hex: "#8DFE6E"
                }, {
                    name: "Neon cyan",
                    hex: "#0CFFF2"
                }, {
                    name: "Purple",
                    hex: "#8675FA"
                }, {
                    name: "Lilac",
                    hex: "#B481F8"
                }, {
                    name: "Magenta",
                    hex: "#F715F7"
                }]
            },
            media: [{
                src: "/projects/gloog/ds-typography.webp",
                width: 2624,
                height: 1458,
                alt: "The type scale, set at the sizes drawn on the 336-wide kiosk artboard - display, title, section, label, body and meta, in Hebrew and English",
                span: "full",
                src1x: "/projects/gloog/ds-typography@1x.webp",
                small: {
                    src: "/projects/gloog/ds-typography-m.webp",
                    width: 684,
                    height: 1962,
                    upTo: 1023
                }
            }, {
                src: "/projects/gloog/ds-option-sheet.webp",
                width: 1288,
                height: 1120,
                alt: "The option sheet - alcohol base, mixer, extras and price on one card",
                span: "half",
                small: {
                    src: "/projects/gloog/ds-option-sheet-m.webp",
                    width: 780,
                    height: 814,
                    bleed: !0
                }
            }, {
                src: "/projects/gloog/ds-kiosk-frame.webp",
                width: 1288,
                height: 1120,
                alt: "The kiosk frame the sheets open inside - the brand bar, the Hebrew and English switch, and the looping ad surface that makes the window sellable",
                span: "half",
                video: "/projects/gloog/ad-surface.mp4",
                videoInset: {
                    left: "15.998%",
                    top: "26.563%",
                    width: "68.022%",
                    height: "47.568%",
                    borderRadius: "1.66% / 2.72%"
                },
                videoPoster: "/projects/gloog/ad-surface-poster.webp"
            }]
        }, {
            title: "The One-Pager",
            framing: [{
                label: "(V1 TO V2)",
                body: "TODO(dor): taps to order in V1 vs V2, and drinks per hour if either is verified."
            }, {
                label: "(IN THE ROOM)",
                body: "TODO(dor): venues, events or clients running Gloog today."
            }],
            body: "A product-led landing page built to sell GLOOG to venues and producers - hero, live performance stats, the producer dashboard, event verticals, and a straight path to “Get in touch.” Same system, same neon-purple voice, from kiosk screen to marketing surface.",
            stats: [],
            media: [{
                src: "/projects/gloog/onepager-laptop.jpg",
                width: 935,
                height: 851,
                alt: "The one-pager open on a laptop, showing the producer dashboard and the customer interface",
                span: "half",
                group: "row"
            }, {
                src: "/projects/gloog/onepager-banner.jpg",
                width: 1650,
                height: 851,
                alt: "The Pouring Memories banner - the GLOOG sticker set on deep purple with a lime swoosh",
                group: "row"
            }, {
                src: "/projects/gloog/vertical-festivals.webp",
                width: 2596,
                height: 1160,
                alt: "Festivals - a crowd under sail shades, on the first of the event cards",
                group: "pile",
                src1x: "/projects/gloog/vertical-festivals@1x.webp",
                small: {
                    src: "/projects/gloog/vertical-festivals-sm.webp",
                    width: 710,
                    height: 638
                }
            }, {
                src: "/projects/gloog/vertical-concerts.webp",
                width: 2596,
                height: 1160,
                alt: "Live Concerts - a lit crowd facing a stage",
                group: "pile",
                src1x: "/projects/gloog/vertical-concerts@1x.webp",
                small: {
                    src: "/projects/gloog/vertical-concerts-sm.webp",
                    width: 710,
                    height: 638
                }
            }, {
                src: "/projects/gloog/vertical-sports.webp",
                width: 2596,
                height: 1160,
                alt: "Sports Events - rows of empty green stadium seats",
                group: "pile",
                src1x: "/projects/gloog/vertical-sports@1x.webp",
                small: {
                    src: "/projects/gloog/vertical-sports-sm.webp",
                    width: 710,
                    height: 638
                }
            }, {
                src: "/projects/gloog/vertical-conferences.webp",
                width: 2596,
                height: 1160,
                alt: "Conferences - silhouettes against a wide lit screen",
                group: "pile",
                src1x: "/projects/gloog/vertical-conferences@1x.webp",
                small: {
                    src: "/projects/gloog/vertical-conferences-sm.webp",
                    width: 710,
                    height: 638
                }
            }, {
                src: "/projects/gloog/vertical-private.webp",
                width: 2596,
                height: 1160,
                alt: "Private Events & more - a garden bar strung with festoon lights",
                group: "pile",
                src1x: "/projects/gloog/vertical-private@1x.webp",
                small: {
                    src: "/projects/gloog/vertical-private-sm.webp",
                    width: 710,
                    height: 638
                }
            }]
        }, {
            title: "Product Experience",
            body: "The cup is part of the system, not packaging: recycled, drawn around the machine’s constraints, and tested in real use.",
            stats: [],
            layout: "aside",
            media: [{
                src: "/projects/gloog/cup.jpg",
                width: 1574,
                height: 1574,
                alt: "A GLOOG cup poured and stickered - Pouring Memories, the mascot, and the recycled seal",
                span: "full"
            }]
        }],
        next: "imotion",
        unlisted: !0
    }, {
        slug: "israel-police",
        name: "Israel Police",
        display: "ISRAEL POLICE",
        category: "Brand · Client",
        tags: ["Brand Design", "Art Direction"],
        summary: "Two identity projects for the Israel Police, as an external brand design consultant. A brand refresh for the Border Police, and a new emblem and identity for YAMAM, its national counter-terror unit.",
        abstract: "Two identity projects for the Israel Police as an external brand design consultant: a refresh of the Border Police brand and a new emblem and identity for YAMAM, its national counter-terror unit. Both badges existed only as traced files with no rules; I redrew the Border Police emblem and built its system - six colors, one Hebrew typeface, twelve unit insignia and a uniform placement map - and designed a new symbol, seal and black, gray and yellow system for YAMAM.",
        meta: {
            role: "Brand Design",
            timeline: "Ongoing",
            year: "2026",
            team: "Israel Police (external)"
        },
        contribution: ["Redrew the Border Police emblem and built the system around it: six colors with print values, one Hebrew typeface, and twelve unit insignia as one family.", "Wrote the uniform placement map - every patch, rank and tag, by sleeve and by shoulder.", "Designed a new symbol and seal for YAMAM, and the black, gray and yellow system around them."],
        framing: [{
            label: "(OVERVIEW)",
            body: "Two units, two badges, one design division. The Border Police emblem was rebuilt as a full system, and YAMAM got a new symbol and seal. Both projects share the same rules: keep what people recognize, redraw it clean, and write down how it is used."
        }, {
            label: "(THE CHALLENGE)",
            body: "Both badges existed only as traced files with no rules: no color values, no typeface, no guide for the uniform. Each unit needed a mark that works on a patch, a screen and a wall."
        }, {
            label: "(THE SOLUTION)",
            body: "Two brand books built as tools. For the Border Police: a clean emblem, twelve unit insignia, a palette, a Hebrew typeface and a uniform map. For YAMAM: a facelift of the badge, a new symbol and a black, gray and yellow system."
        }],
        cover: "/projects/israel-police/border-police/cover.webp",
        hero: {
            src: "/projects/israel-police/border-police/hero-poster.webp",
            width: 1920,
            height: 1080,
            alt: "Israel Police - the refreshed Border Police emblem struck as a coin, turning in the light",
            video: "/projects/israel-police/border-police/hero.mp4"
        },
        statements: [],
        processTitle: "Process",
        steps: [{
            n: "01",
            title: "Audit",
            body: "Reviewing both badges, the existing files and how each unit shows up in the field."
        }, {
            n: "02",
            title: "Identity Systems",
            body: "Logo rules, colors and typography for the Border Police and for YAMAM."
        }, {
            n: "03",
            title: "Uniform & Insignia",
            body: "Unit insignia, the YAMAM seal, and one placement map for the uniform."
        }, {
            n: "04",
            title: "Rollout",
            body: "Patches, posters, social and web, all from the same systems."
        }],
        sections: [{
            part: {
                label: "(PART 01)",
                title: "Border Police",
                body: "A brand refresh: emblem, colors, type, twelve unit insignia and a placement map for the uniform."
            },
            title: "Brand Refresh",
            body: "Same watchtower, same arched name. The emblem was redrawn on a grid, extra points were removed, and it now holds up at small sizes.",
            stats: [],
            media: [{
                src: "/projects/israel-police/border-police/previous-logo.webp",
                width: 843,
                height: 840,
                alt: "Border Police - the previous emblem, an auto-trace carrying hundreds of extra points",
                span: "third",
                group: "row"
            }, {
                src: "/projects/israel-police/border-police/construction-grid.webp",
                width: 844,
                height: 840,
                alt: "Border Police - the emblem redrawn on its construction grid",
                span: "third",
                group: "row"
            }, {
                src: "/projects/israel-police/border-police/vector-cleanup.webp",
                width: 844,
                height: 840,
                alt: "Border Police - the cleaned vector, point by point",
                span: "third",
                group: "row"
            }, {
                src: "/projects/israel-police/border-police/emblem-refresh.webp",
                width: 2624,
                height: 1200,
                alt: "Border Police - the refreshed emblem beside the one it replaces",
                span: "full",
                small: {
                    src: "/projects/israel-police/border-police/emblem-refresh-m.webp",
                    width: 780,
                    height: 780
                }
            }],
            figures: [{
                label: "05 · THE FAMILY",
                columns: 3,
                items: [{
                    src: "/projects/israel-police/border-police/family-primary.webp",
                    width: 1012,
                    height: 840,
                    alt: "Border Police - the primary emblem, in Off-Road Green",
                    caption: "Primary emblem"
                }, {
                    src: "/projects/israel-police/border-police/family-one-color.webp",
                    width: 1012,
                    height: 840,
                    alt: "Border Police - the emblem in one colour",
                    caption: "One color"
                }, {
                    src: "/projects/israel-police/border-police/family-seal.webp",
                    width: 1012,
                    height: 840,
                    alt: "Border Police - the official seal, ringed with the force name in Hebrew and English",
                    caption: "Official seal"
                }]
            }]
        }, {
            title: "Emblem in Material",
            body: "The new emblem tested on different materials: brass, polymer, print, chrome, ink, stone, leather and fabric.",
            stats: [],
            band: "materials",
            media: []
        }, {
            title: "Color & Type",
            body: "The colors come from the force itself: the green of the beret and the gray of the patches. The light green is a tactical choice, a muted tone that does not reflect light at night. One Hebrew typeface, Fb Constructor, in four weights.",
            stats: [],
            palette: {
                swatches: [{
                    name: "Off-Road Green",
                    hex: "#003E27",
                    pantone: "Pantone 3435 C",
                    body: "The green of the Border Police beret. Main brand color."
                }, {
                    name: "Nightly Woods",
                    hex: "#032616",
                    pantone: "Pantone 5535 C",
                    body: "A darker green for backgrounds. Depth without using black."
                }, {
                    name: "Lady Fern",
                    hex: "#8FA57C",
                    pantone: "Pantone 7494 C",
                    body: "A tactical choice. A muted green that does not reflect light at night. Used for details and insignia."
                }, {
                    name: "Dark River",
                    hex: "#3D4344",
                    pantone: "Pantone 446 C",
                    body: "The gray of the patches. The base of every unit insignia."
                }, {
                    name: "Raven's Coat",
                    hex: "#000000",
                    pantone: "Pantone Black 6 C",
                    body: "Black for text and one-color use."
                }, {
                    name: "Snowflake",
                    hex: "#EFEFEF",
                    pantone: "Pantone 663 C",
                    body: "Off-white for backgrounds. Softer than pure white."
                }]
            },
            figures: [{
                label: "FB CONSTRUCTOR · THE NEW BRAND TYPEFACE · PRINT, SOCIAL AND UNIFORM",
                columns: 1,
                items: [{
                    src: "/projects/israel-police/border-police/type-weights-float.webp",
                    width: 470,
                    height: 425,
                    alt: "Border Police - the aleph drawn in each of the four weights",
                    caption: "WEIGHTS"
                }, {
                    src: "/projects/israel-police/border-police/type-alpha-bold-float.webp",
                    width: 2040,
                    height: 120,
                    alt: "Border Police - the Hebrew alphabet, first weight",
                    caption: "ALPHABET"
                }, {
                    src: "/projects/israel-police/border-police/type-alpha-medium-float.webp",
                    width: 2040,
                    height: 120,
                    alt: "Border Police - the Hebrew alphabet, second weight"
                }, {
                    src: "/projects/israel-police/border-police/type-alpha-light-float.webp",
                    width: 2040,
                    height: 120,
                    alt: "Border Police - the Hebrew alphabet, third weight"
                }, {
                    src: "/projects/israel-police/border-police/type-name-float.webp",
                    width: 1600,
                    height: 255,
                    alt: "Border Police - the force name set in Fb Constructor",
                    caption: "THE NAME"
                }]
            }],
            media: []
        }, {
            title: "Unit Insignia",
            body: "Twelve units, one family. Every insignia uses the same ring, the same lettering and the same two colors, and was produced as a patch.",
            stats: [],
            band: "units",
            media: [{
                src: "/projects/israel-police/border-police/units-board.webp",
                width: 2616,
                height: 1781,
                alt: "Border Police - the twelve unit insignia drawn as one family",
                span: "full"
            }]
        }, {
            title: "Uniform Placement",
            stats: [],
            media: [{
                src: "/projects/israel-police/border-police/uniform-a.webp",
                width: 1502,
                height: 2002,
                alt: "Border Police - the uniform shirt the system is worn on",
                span: "half",
                hideOnPhone: !0
            }, {
                src: "/projects/israel-police/border-police/uniform-b.webp",
                width: 1502,
                height: 2002,
                alt: "Border Police - the same shirt from the other side",
                span: "half",
                hideOnPhone: !0
            }, {
                src: "/projects/israel-police/border-police/placement-shirt.webp",
                width: 2624,
                height: 1300,
                alt: "Border Police - the placement map: the shirt with every patch, rank and tag numbered by sleeve and shoulder",
                span: "full"
            }, {
                src: "/projects/israel-police/border-police/placement-right.webp",
                width: 1250,
                height: 1666,
                alt: "Border Police - the right sleeve, with name and role tags",
                span: "third"
            }, {
                src: "/projects/israel-police/border-police/placement-left-mandatory.webp",
                width: 1250,
                height: 1666,
                alt: "Border Police - the left sleeve, mandatory service",
                span: "third"
            }, {
                src: "/projects/israel-police/border-police/placement-left-career.webp",
                width: 1250,
                height: 1666,
                alt: "Border Police - the left sleeve, career service",
                span: "third"
            }, {
                src: "/projects/israel-police/border-police/deck-display.webp",
                width: 1312,
                height: 738,
                alt: "Border Police - the system laid out as a deck on a 45-degree lattice",
                span: "full"
            }],
            glossary: {
                label: "WHAT GOES WHERE",
                items: [{
                    term: "Right sleeve",
                    body: "01 Name tag · 02 Role tag · 03 Region / brigade pin"
                }, {
                    term: "Shoulders",
                    body: "04 Permanent / officer rank"
                }, {
                    term: "Left sleeve",
                    body: "05 Border Police emblem · 06 Regular rank / flag"
                }]
            }
        }, {
            part: {
                label: "(PART 02)",
                title: "YAMAM",
                body: "A new emblem and identity for YAMAM, Israel's national counter-terror unit: a facelift of the badge, a clean symbol and a black, gray and yellow system.",
                media: {
                    src: "/projects/israel-police/yamam/cover.webp",
                    width: 2624,
                    height: 1476,
                    alt: "YAMAM - the new symbol on its construction geometry",
                    span: "full"
                }
            },
            title: "The Symbol",
            body: "The old badge, the construction grid and the new symbol. Wings, sword and star stayed. Everything was redrawn.",
            stats: [],
            media: [{
                src: "/projects/israel-police/yamam/old-badge-v2.webp",
                width: 422,
                height: 420,
                alt: "YAMAM - the old badge, before the redraw",
                span: "third",
                group: "row"
            }, {
                src: "/projects/israel-police/yamam/construction.webp",
                width: 844,
                height: 840,
                alt: "YAMAM - the symbol on its construction grid",
                span: "third",
                group: "row"
            }, {
                src: "/projects/israel-police/yamam/symbol.webp",
                width: 844,
                height: 840,
                alt: "YAMAM - the new symbol, drawn clean",
                span: "third",
                group: "row"
            }],
            glossary: {
                label: "WHAT THE SYMBOL CARRIES",
                items: [{
                    term: "Wings",
                    body: "Freedom of action, crossing borders, and constant pursuit of the mission."
                }, {
                    term: "Sword",
                    body: "The continuity of Jewish fighting, from the Bible to today."
                }, {
                    term: "Star of David",
                    body: "Jewish identity and nationhood, an anchor of values."
                }, {
                    term: "Menorah",
                    body: "Light, path and leadership. Stability and order."
                }]
            }
        }, {
            title: "Seven Becomes Nine",
            body: "The emblem already carries a menorah. Two more bases make its seven branches nine - a chanukiah - and the sword stands as the shamash. It puts the unit inside the story of the rededication: a light relit, and a state brought back with it.",
            stats: [],
            media: [{
                src: "/projects/israel-police/yamam/chanukiah-band.svg",
                width: 2500,
                height: 1300,
                alt: "YAMAM - the emblem read as a chanukiah: eight segments lit across the wings, the sword standing as the shamash",
                span: "full",
                small: {
                    src: "/projects/israel-police/yamam/chanukiah-m.webp",
                    width: 780,
                    height: 780
                }
            }]
        }, {
            title: "The Badge",
            body: "The round seal rebuilt around the new symbol, in Hebrew and in English, and tested at every size down to a 10 percent patch.",
            stats: [],
            media: [],
            figures: [{
                label: "THE SEAL · TWO VERSIONS, DIGITAL AND PATCHES / PRINT",
                columns: 2,
                items: [{
                    src: "/projects/israel-police/yamam/seal-digital.webp",
                    width: 1380,
                    height: 1323,
                    alt: "YAMAM - the seal drawn in outline, for digital use",
                    caption: "Digital"
                }, {
                    src: "/projects/israel-police/yamam/seal-print.webp",
                    width: 1380,
                    height: 1323,
                    alt: "YAMAM - the seal drawn solid, for patches and print",
                    caption: "Patches / print"
                }]
            }, {
                label: "MINIMUM SIZES",
                tone: "dark",
                columns: 4,
                items: [{
                    src: "/projects/israel-police/yamam/size-100.webp",
                    width: 529,
                    height: 520,
                    alt: "YAMAM - the full seal, used at full size",
                    caption: "100%"
                }, {
                    src: "/projects/israel-police/yamam/size-80.webp",
                    width: 529,
                    height: 520,
                    alt: "YAMAM - the full seal at eighty percent",
                    caption: "80%"
                }, {
                    src: "/projects/israel-police/yamam/size-25.webp",
                    width: 529,
                    height: 520,
                    alt: "YAMAM - wings and sword only, the mark simplified for small use",
                    caption: "25%"
                }, {
                    src: "/projects/israel-police/yamam/size-10.webp",
                    width: 529,
                    height: 520,
                    alt: "YAMAM - the simplest form of the mark, for a ten percent patch",
                    caption: "10%"
                }]
            }]
        }, {
            title: "Color & Type",
            body: "Five grays from off-white to near black, and one yellow for what matters. Fb Trick as the Hebrew typeface.",
            stats: [],
            palette: {
                swatches: [{
                    name: "Off-white",
                    hex: "#E9E9E9"
                }, {
                    name: "Light gray",
                    hex: "#D9D9D9"
                }, {
                    name: "Mid gray",
                    hex: "#B2B2B2"
                }, {
                    name: "Dark gray",
                    hex: "#404040"
                }, {
                    name: "Near black",
                    hex: "#202020"
                }, {
                    name: "Yellow",
                    hex: "#E7AD33"
                }, {
                    name: "Pale yellow",
                    hex: "#FFDD97"
                }]
            },
            figures: [{
                label: "FB TRICK · THE HEBREW TYPEFACE",
                columns: 1,
                items: [{
                    src: "/projects/israel-police/yamam/type-letter-vec.webp",
                    width: 610,
                    height: 600,
                    alt: "YAMAM - the aleph of Fb Trick, drawn large",
                    caption: "01 · THE LETTER"
                }, {
                    src: "/projects/israel-police/yamam/type-alphabet-vec.webp",
                    width: 1400,
                    height: 514,
                    alt: "YAMAM - the Hebrew alphabet in Fb Trick",
                    caption: "02 · ALPHABET"
                }, {
                    src: "/projects/israel-police/yamam/type-numerals-vec.webp",
                    width: 840,
                    height: 104,
                    alt: "YAMAM - the numerals in Fb Trick",
                    caption: "03 · NUMERALS"
                }]
            }],
            media: []
        }, {
            title: "Photography",
            stats: [],
            band: "photos",
            media: []
        }],
        next: "rise"
    }];
    var c = e.i(76525),
        h = e.i(20239);
    let p = [{
        slug: "rise",
        name: "The IBN SINA Pharmaceutical Industry Ltd.",
        category: "Assistant Manager, ICT",
        cover: "/images/project-rise.png",
        meta: { role: "Assistant Manager, ICT", timeline: "Nov 2019 – Present", year: "2019–Present", team: "Shafipur, Gazipur" },
        summary: "Structured LAN/WAN infrastructure, Cisco switch VLANs/trunks/recovery, MikroTik routing/NAT/firewall, NVR/DVR surveillance, ERP implementation & user support."
    }, {
        slug: "figcoms",
        name: "Topstar Cargo Systems Limited",
        category: "Sr. Executive, IT",
        cover: "/images/project-figcoms.png",
        meta: { role: "Sr. Executive, IT", timeline: "Apr 2018 – Oct 2019", year: "2018–2019", team: "Gulshan-1, Dhaka" },
        summary: "Network infrastructure, Cisco switch configuration (trunk, access, VLAN, backup), LAN/WAN troubleshooting, hardware diagnostics, NVR/DVR & ERP support."
    }, {
        slug: "gloog",
        name: "Tamishna Group",
        category: "IT Executive",
        cover: "/images/project-imotion.png",
        meta: { role: "IT Executive", timeline: "Jan 2017 – Apr 2018", year: "2017–2018", team: "Uttara, Dhaka" },
        summary: "Network infrastructure, LAN/WAN monitoring and troubleshooting, all user & hardware support, NVR/DVR configuration, ERP software implementation & online support."
    }, {
        slug: "imotion",
        name: "Tara Spinning Mills Ltd.",
        category: "IT Executive",
        cover: "/images/project-imotion.png",
        meta: { role: "IT Executive", timeline: "Dec 2013 – Dec 2016", year: "2013–2016", team: "Baridhara, Dhaka" },
        summary: "MikroTik router operation, WAN/LAN support, all user & hardware/software support, NVR/DVR configuration and ERP software implementation."
    }, {
        slug: "israel-police",
        name: "Nishat Computer's",
        category: "Hardware & Network Engineer",
        cover: "/projects/israel-police/border-police/cover.jpg",
        meta: { role: "Hardware & Network Engineer", timeline: "Nov 2011 – Dec 2013", year: "2011–2013", team: "Gulshan-2, Dhaka" },
        summary: "All kinds of computer hardware setup, diagnostics and servicing."
    }],
        m = 112 * (p.length - 1) + 270;
    e.s(["default", 0, function() {
        let [e, d] = (0, s.useState)(0), [g, u] = (0, s.useState)(null), w = (0, s.useRef)([]), y = (0, s.useRef)([]), v = g ?? e;
        return (0, s.useEffect)(() => {
            let e = w.current.filter(Boolean);
            if (0 === e.length || "u" < typeof IntersectionObserver) return;
            let updateActive = () => {
                let t = window.innerHeight / 2,
                    a = 0,
                    i = 1 / 0;
                e.forEach((el, s) => {
                    let o = (y.current[s] ?? el).getBoundingClientRect(),
                        r = Math.abs(o.top + o.height / 2 - t);
                    r < i && (i = r, a = s)
                }), d(a)
            };
            let t = new IntersectionObserver(updateActive, {
                rootMargin: "-35% 0px -35% 0px",
                threshold: [0, 0.25, 0.5, 0.75, 1]
            });
            e.forEach(e => t.observe(e));
            window.addEventListener("scroll", updateActive, { passive: true });
            return () => {
                t.disconnect();
                window.removeEventListener("scroll", updateActive);
            };
        }, []), (0, t.jsxs)("section", {
            id: "projects",
            className: "relative flex min-h-[100svh] w-full flex-col justify-center bg-canvas py-16 lg:pb-52 lg:pt-32",
            children: [(0, t.jsx)(r.f, {}), (0, t.jsxs)(o.f, {
                children: [(0, t.jsx)("div", {
                    children: (0, t.jsx)("h2", {
                        className: "text-section font-medium text-ink",
                        children: l.w.heading
                    })
                }), (0, t.jsx)(n.f, {
                    className: "mt-8 lg:mt-[calc(24*var(--px))]"
                }), (0, t.jsx)("ul", {
                    onMouseLeave: () => u(null),
                    className: "lg:flex lg:h-[calc(var(--list-h)*var(--px))] lg:flex-col",
                    style: {
                        "--list-h": m
                    },
                    children: p.map((e, s) => {
                        let o = s === v;
                        return (0, t.jsxs)("li", {
                            ref: e => {
                                w.current[s] = e
                            },
                            onMouseEnter: () => u(s),
                            onFocus: () => u(s),
                            className: `lg:relative lg:flex lg:flex-1 lg:flex-col lg:overflow-hidden lg:transition-[min-height] lg:duration-500 lg:ease-out-soft ${o?"lg:min-h-[calc(270*var(--px))]":"lg:min-h-[calc(112*var(--px))]"} `,
                            children: [(0, t.jsx)("div", {
                                className: "group block py-8 lg:py-[calc(24*var(--px))]",
                                children: (0, t.jsx)("div", {
                                    className: "grid grid-cols-1 items-start",
                                    children: (0, t.jsxs)("div", {
                                        className: "min-w-0 lg:relative",
                                        children: [(0, t.jsx)("div", {
                                            className: "flex flex-col items-start gap-y-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-6",
                                            children: (0, t.jsx)("h3", {
                                                ref: e => {
                                                    y.current[s] = e
                                                },
                                                "data-hw": !0,
                                                "data-hw-on": o || void 0,
                                                className: `text-project font-medium transition-colors duration-300 [--hw-base:#0A0A0A] ${o?"text-accent":"text-ink lg:opacity-45"}`,
                                                children: (0, t.jsx)(h.f, {
                                                    text: e.name
                                                })
                                            })
                                        }), (0, t.jsxs)("div", {
                                            "data-hw-appear": !0,
                                            "data-hw-on": o || void 0,
                                            className: `mt-4 lg:mt-[calc(22*var(--px))] transition-[opacity,transform] duration-500 ease-out-soft motion-reduce:transition-none ${o?"translate-y-0 opacity-100":"pointer-events-none lg:translate-y-1.5 lg:opacity-0 hidden lg:block"}`,
                                            children: [(0, t.jsx)("dl", {
                                                className: "flex max-w-full flex-wrap gap-x-12 gap-y-2",
                                                children: [
                                                    ["ROLE", e.meta.role],
                                                    ["TIMELINE", e.meta.timeline],
                                                    ["YEAR", e.meta.year],
                                                    ["LOCATION", e.meta.team]
                                                ].map(([e, a]) => (0, t.jsxs)("div", {
                                                    children: [(0, t.jsx)("dt", {
                                                        className: "text-label text-muted",
                                                        children: (0, t.jsx)(h.f, {
                                                            text: e
                                                        })
                                                    }), (0, t.jsx)("dd", {
                                                        className: "mt-1 text-body text-ink",
                                                        children: (0, t.jsx)(h.f, {
                                                            text: a
                                                        })
                                                    })]
                                                }, e))
                                            }), (0, t.jsx)("p", {
                                                className: "mt-3 max-w-[calc(820*var(--px))] text-body text-muted",
                                                children: e.summary
                                            })]
                                        })]
                                    })
                                })
                            }), (0, t.jsx)(n.f, {
                                className: "lg:absolute lg:inset-x-0 lg:bottom-0"
                            })]
                        }, e.slug)
                    })
                })]
            })]
        })
    }], 10107)
}, 46792, e => {
    "use strict";
    var t = e.i(43476),
        a = e.i(25164),
        i = e.i(71645),
        s = e.i(82963),
        o = e.i(90445),
        r = e.i(8803);
    let n = [-4, 3, -3, 4],
        l = e => Math.min(1, Math.max(0, e));
    e.s(["default", 0, function() {
        let e = (0, i.useRef)(null),
            d = (0, i.useRef)(null);
        return (0, i.useEffect)(() => {
            let t = e.current,
                a = d.current;
            if (!t || !a || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let i = Array.from(t.querySelectorAll("[data-row]")).map(e => e.querySelector("[data-line]")),
                s = t.querySelector("[data-column]"),
                o = 0,
                r = !1,
                n = null,
                c = () => {
                    r = !1;
                    let e = a.getBoundingClientRect(),
                        t = e.height - window.innerHeight,
                        o = t > 0 ? l(-e.top / t) : 1,
                        d = s ?.getBoundingClientRect().left ?? 0,
                        c = window.innerWidth - d + 48,
                        p = i.map((e, t) => 1 - (1 - Math.pow(1 - l((o - .2 * t) / .2), 3))),
                        m = null === n,
                        g = n ?? p.slice(),
                        u = !1;
                    i.forEach((e, t) => {
                        let a = p[t] - g[t];
                        m || Math.abs(a) * c < .5 ? g[t] = p[t] : (g[t] += .05 * a, u = !0), e.style.transform = 0 === g[t] ? "" : `translate3d(${(c*g[t]).toFixed(1)}px, 0, 0)`
                    }), n = g, u && h()
                },
                h = () => {
                    r || (r = !0, o = requestAnimationFrame(c))
                };
            return c(), window.addEventListener("scroll", h, {
                passive: !0
            }), window.addEventListener("resize", h), () => {
                cancelAnimationFrame(o), window.removeEventListener("scroll", h), window.removeEventListener("resize", h), i.forEach(e => e.style.transform = "")
            }
        }, []), (0, t.jsxs)("section", {
            ref: e,
            id: "skillset",
            "data-cursor-invert": !0,
            className: "skills relative w-full bg-night",
            children: [(0, t.jsx)(o.f, {
                dark: !0
            }), (0, t.jsx)("div", {
                ref: d,
                className: "relative h-auto motion-safe:h-[300svh] motion-safe:lg:h-[400vh]",
                children: (0, t.jsx)("div", {
                    className: "flex min-h-[100svh] flex-col justify-center overflow-hidden py-16 motion-safe:sticky motion-safe:top-0 motion-safe:h-[100svh] lg:py-[calc(56*var(--px))]",
                    children: (0, t.jsx)(s.f, {
                        children: (0, t.jsxs)("div", {
                            "data-column": !0,
                            className: "[container-type:inline-size]",
                            children: [(0, t.jsx)("div", {
                                className: "flex items-baseline justify-between",
                                children: (0, t.jsx)("h2", {
                                    className: "text-label uppercase tracking-[0.08em] text-night-muted before:content-['('] after:content-[')']",
                                    children: "Skillset"
                                })
                            }), (0, t.jsx)("ul", {
                                className: "skills-list mt-6 lg:mt-[calc(28*var(--px))]",
                                children: r.n.map((e, i) => (0, t.jsx)("li", {
                                    "data-row": !0,
                                    className: "skills-row",
                                    style: {
                                        "--tilt": `${n[i]}deg`
                                    },
                                    children: (0, t.jsxs)("div", {
                                        "data-line": !0,
                                        className: "will-change-transform",
                                        children: [(0, t.jsxs)("div", {
                                            className: "flex items-start",
                                            children: [(0, t.jsx)("h3", {
                                                className: "skills-name",
                                                children: e.title
                                            })] }), (0, t.jsx)("p", {
                                            className: "skills-blurb text-body text-night-body",
                                            children: e.blurb
                                        })]
                                    })
                                }, e.n))
                            })]
                        })
                    })
                })
            })]
        })
    }])
}]);