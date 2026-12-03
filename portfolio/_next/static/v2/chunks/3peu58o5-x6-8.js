(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 28856, e => {
    "use strict";
    e.s(["default", 0, function() {
        return null
    }])
}, 5820, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(90445);
    e.s(["default", 0, function({
        className: o = "",
        children: r
    }) {
        return (0, t.jsxs)("div", {
            className: `relative ${o}`,
            children: [(0, t.jsx)(i.f, {}), (0, t.jsx)("div", {
                className: "flex flex-col justify-center",
                children: r
            })]
        })
    }])
}, 83054, e => {
    "use strict";
    var t = e.i(43476);
    e.s(["default", 0, function({
        text: e
    }) {
        return (0, t.jsx)("span", {
            className: "block",
            children: e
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
            toolname: "contact_form",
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
                        form_name: "contact_form",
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
                        id: "contact",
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
                                        children: [`${l.j.privacy.text} `, (0, t.jsx)(n.default, {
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
    var c = e.i(76525),
        h = e.i(20239);
    let p = [{
        slug: "ibn-sina",
        name: "The IBN SINA Pharmaceutical Industry Ltd.",
        category: "Assistant Manager, ICT",
        meta: { role: "Assistant Manager, ICT", timeline: "Nov 2019 – Present", year: "2019–Present", team: "Shafipur, Gazipur" },
        summary: "Structured LAN/WAN infrastructure, Cisco switch VLANs/trunks/recovery, MikroTik routing/NAT/firewall, NVR/DVR surveillance, ERP implementation & user support."
    }, {
        slug: "topstar-cargo",
        name: "Topstar Cargo Systems Limited",
        category: "Sr. Executive, IT",
        meta: { role: "Sr. Executive, IT", timeline: "Apr 2018 – Oct 2019", year: "2018–2019", team: "Gulshan-1, Dhaka" },
        summary: "Network infrastructure, Cisco switch configuration (trunk, access, VLAN, backup), LAN/WAN troubleshooting, hardware diagnostics, NVR/DVR & ERP support."
    }, {
        slug: "tamishna-group",
        name: "Tamishna Group",
        category: "IT Executive",
        meta: { role: "IT Executive", timeline: "Jan 2017 – Apr 2018", year: "2017–2018", team: "Uttara, Dhaka" },
        summary: "Network infrastructure, LAN/WAN monitoring and troubleshooting, all user & hardware support, NVR/DVR configuration, ERP software implementation & online support."
    }, {
        slug: "tara-spinning",
        name: "Tara Spinning Mills Ltd.",
        category: "IT Executive",
        meta: { role: "IT Executive", timeline: "Dec 2013 – Dec 2016", year: "2013–2016", team: "Baridhara, Dhaka" },
        summary: "MikroTik router operation, WAN/LAN support, all user & hardware/software support, NVR/DVR configuration and ERP software implementation."
    }, {
        slug: "nishat-computers",
        name: "Nishat Computer's",
        category: "Hardware & Network Engineer",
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
            id: "experience",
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