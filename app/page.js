"use client";

import { Fragment, useEffect, useState } from "react";
import { C } from "./data";

const star = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
  </svg>
);

const marqueeItems = [...C.skills, ...C.skills, ...C.skills, ...C.skills];
const arrow = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

function Art({ p, i, className = "" }) {
  const cls = `art s${i % 4}${p.image ? " has-img" : ""} ${className}`.trim();
  return (
    <div className={cls} style={{ "--a": p.c[0], "--b": p.c[1] }}>
      {p.image ? <img src={p.image} alt={p.t} loading="lazy" /> : null}
      {p.image ? <span className="wmask" aria-hidden="true">{p.tag || "Project"}</span> : null}
    </div>
  );
}

export default function Home() {
  const [year, setYear] = useState("");
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => [...document.querySelectorAll(s)];
    const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;

    // preloader + hero reveal
    const c = $("#pc");
    const pre = $("#pre");
    let n = 0;
    const t0 = performance.now();
    const D = rm ? 200 : 1700;
    let raf = 0;
    const tick = (t) => {
      n = Math.min(100, Math.round(((t - t0) / D) * 100));
      if (c) c.textContent = String(n);
      if (n < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          pre?.classList.add("done");
          document.body.classList.add("ready");
          setTimeout(() => pre?.remove(), 1100);
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);

    // theme
    const root = document.documentElement;
    let th = null;
    try {
      th = localStorage.getItem("th");
    } catch (e) {}
    if (th) root.dataset.theme = th;
    const tg = $("#tg");
    const onTheme = () => {
      const d =
        (root.dataset.theme ||
          (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light")) === "dark"
          ? "light"
          : "dark";
      root.dataset.theme = d;
      try {
        localStorage.setItem("th", d);
      } catch (e) {}
    };
    tg?.addEventListener("click", onTheme);

    // cursor, hero light, magnets
    const cur = $("#cur");
    const pv = $("#pv");
    const hero = $(".hero");
    let mx = 0,
      my = 0,
      px = 0,
      py = 0,
      pvOn = false,
      pvRaf = 0;
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (cur) cur.style.transform = `translate(${mx}px,${my}px)`;
      if (hero) {
        const h = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", mx - h.left + "px");
        hero.style.setProperty("--my", my - h.top + "px");
      }
    };
    window.addEventListener("pointermove", onMove);
    const hoverables = $$("a,button");
    const onEnterBig = () => cur?.classList.add("big");
    const onLeaveBig = () => cur?.classList.remove("big");
    hoverables.forEach((a) => {
      a.addEventListener("pointerenter", onEnterBig);
      a.addEventListener("pointerleave", onLeaveBig);
    });

    const mags = $$("[data-mag]");
    const magHandlers = [];
    mags.forEach((m) => {
      if (!fine || rm) return;
      const move = (e) => {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${
          (e.clientY - r.top - r.height / 2) * 0.35
        }px)`;
      };
      const leave = () => {
        m.style.transform = "";
      };
      m.addEventListener("pointermove", move);
      m.addEventListener("pointerleave", leave);
      magHandlers.push({ m, move, leave });
    });

    // work preview follows cursor
    if (fine && !rm && pv) {
      const follow = () => {
        px += (mx - px) * 0.14;
        py += (my - py) * 0.14;
        pv.style.transform = `translate3d(${px + 30}px,${py - 120}px,0) scale(${pvOn ? 1 : 0.7}) rotate(${
          (mx - px) * 0.03
        }deg)`;
        pvRaf = requestAnimationFrame(follow);
      };
      pvRaf = requestAnimationFrame(follow);
    }

    // case study panel
    const cs = $("#cs");
    const pn2 = $("#pn2");
    const sc = $("#sc");
    let lastFocus = null;
    const closeCase = () => {
      cs?.classList.remove("on");
      cs?.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    const openCase = (i) => {
      const p = C.projects[i];
      lastFocus = document.activeElement;
      if (pn2) {
        const img = p.image
          ? `<img src="${p.image}" alt="${p.t}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"/><span class="wmask" aria-hidden="true">${p.tag || "Project"}</span>`
          : "";
        pn2.innerHTML = `
          <button class="x" id="cx" aria-label="Close project">×</button>
          <div style="--a:${p.c[0]};--b:${p.c[1]}" class="art s${i % 4}${p.image ? " has-img" : ""}">${img}</div>
          <h3>${p.t}${p.company ? ' <span class="cp">Company Project</span>' : ''}</h3>
          <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}<span>${p.y}</span></div>
          <p>${p.d}. My role: ${p.role}.</p>
          <div class="mt">${p.res.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
          <h4>${p.story[0]}</h4><p>${p.story[1]}</p>
          <h4>${p.work[0]}</h4><p>${p.work[1]}</p>`;
        pn2.querySelector("#cx")?.addEventListener("click", closeCase);
      }
      cs?.classList.add("on");
      cs?.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      pv?.classList.remove("on");
      pvOn = false;
      pn2?.querySelector("#cx")?.focus();
    };
    sc?.addEventListener("click", closeCase);
    const onKey = (e) => {
      if (e.key === "Escape") closeCase();
    };
    window.addEventListener("keydown", onKey);

    // rows
    const rows = $$(".row");
    const rowHandlers = [];
    rows.forEach((r) => {
      const idx = Number(r.dataset.i);
      const p = C.projects[idx];
      const enter = () => {
        if (!pv) return;
        pv.style.setProperty("--a", p.c[0]);
        pv.style.setProperty("--b", p.c[1]);
        pv.className = `art s${idx % 4}${p.image ? " has-img" : ""} on`;
        pv.innerHTML = p.image
          ? `<img src="${p.image}" alt="${p.t}" /><span class="wmask" aria-hidden="true">${p.tag || "Project"}</span>`
          : "";
        pv.style.backgroundImage = p.image ? `url("${p.image}")` : "";
        pv.style.backgroundSize = p.image ? "cover" : "";
        pv.style.backgroundPosition = p.image ? "center 40%" : "";
        pvOn = true;
      };
      const leave = () => {
        pv?.classList.remove("on");
        pv.style.backgroundImage = "";
        pv.style.backgroundSize = "";
        pv.style.backgroundPosition = "";
        pvOn = false;
      };
      const click = () => openCase(idx);
      r.addEventListener("pointerenter", enter);
      r.addEventListener("pointerleave", leave);
      r.addEventListener("click", click);
      rowHandlers.push({ r, enter, leave, click });
    });

    // scroll effects
    const wd = $$("#about .wd");
    const ex = $$(".ex");
    const nav = $("#nav");
    const ab = $("#ab");
    const tl = $("#tl");
    const fl = $("#fl");
    let ly = 0;
    const onS = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      nav?.classList.toggle("hide", y > ly && y > 300);
      nav?.classList.toggle("scrolled", y > 40);
      ly = y;
      if (ab) {
        const a = ab.getBoundingClientRect();
        const pr = Math.min(1, Math.max(0, (vh * 0.85 - a.top) / (a.height + vh * 0.3)));
        wd.forEach((w, i) => w.classList.toggle("on", i / wd.length < pr * 1.05));
      }
      if (tl && fl) {
        const t = tl.getBoundingClientRect();
        const q = Math.min(1, Math.max(0, (vh * 0.6 - t.top) / t.height));
        fl.style.setProperty("--p", q * 100 + "%");
        ex.forEach((e) => e.classList.toggle("on", e.getBoundingClientRect().top < vh * 0.6));
      }
    };
    window.addEventListener("scroll", onS, { passive: true });
    onS();

    // stats count
    const counters = $$("[data-n]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const el = entry.target;
          const nVal = Number(el.dataset.n);
          const sVal = el.dataset.s || "";
          const st = performance.now();
          const f = (t) => {
            const k = rm ? 1 : Math.min(1, (t - st) / 1400);
            const v = Math.round(nVal * (1 - Math.pow(1 - k, 4)));
            el.textContent = v + sVal;
            if (k < 1) requestAnimationFrame(f);
          };
          requestAnimationFrame(f);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((e) => io.observe(e));

    // quotes
    const qEls = $$(".q");
    const dEls = $$("#dots button");
    let qi = 0;
    let qt = null;
    const showQ = (i) => {
      qi = i;
      qEls.forEach((q, j) => q.classList.toggle("on", j === i));
      dEls.forEach((d, j) => {
        d.classList.remove("on");
        if (j === i) {
          void d.offsetWidth;
          d.classList.add("on");
        }
      });
      if (qt) clearInterval(qt);
      if (!rm && qEls.length > 1) qt = setInterval(() => showQ((qi + 1) % qEls.length), 6000);
    };
    const dotHandlers = [];
    dEls.forEach((d, i) => {
      const fn = () => showQ(i);
      d.addEventListener("click", fn);
      dotHandlers.push({ d, fn });
    });
    showQ(0);

    // copy email
    const mail = $("#mail");
    const toast = $("#tt");
    const onMail = async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(C.email);
      } catch (x) {
        window.location.href = `mailto:${C.email}`;
        return;
      }
      if (toast) {
        toast.textContent = "Email copied. Talk soon.";
        toast.classList.add("on");
        setTimeout(() => toast.classList.remove("on"), 2200);
      }
    };
    mail?.addEventListener("click", onMail);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pvRaf);
      if (qt) clearInterval(qt);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onS);
      window.removeEventListener("keydown", onKey);
      tg?.removeEventListener("click", onTheme);
      sc?.removeEventListener("click", closeCase);
      mail?.removeEventListener("click", onMail);
      hoverables.forEach((a) => {
        a.removeEventListener("pointerenter", onEnterBig);
        a.removeEventListener("pointerleave", onLeaveBig);
      });
      magHandlers.forEach(({ m, move, leave }) => {
        m.removeEventListener("pointermove", move);
        m.removeEventListener("pointerleave", leave);
      });
      rowHandlers.forEach(({ r, enter, leave, click }) => {
        r.removeEventListener("pointerenter", enter);
        r.removeEventListener("pointerleave", leave);
        r.removeEventListener("click", click);
      });
      dotHandlers.forEach(({ d, fn }) => d.removeEventListener("click", fn));
      io.disconnect();
      document.body.style.overflow = "";
    };
  }, []);

  const resumeHref = C.links.find((l) => /résumé|resume/i.test(l[0]))?.[1] || "/resume.pdf";

  return (
    <>
      <div id="pre" aria-hidden="true">
        <span id="pn">Loading portfolio</span>
        <b id="pc">0</b>
      </div>
      <div id="cur"></div>
      <div id="pv" className="art"></div>

      <nav id="nav">
        <a className="lg" href="#top" id="logo">{C.initials}</a>
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#exp">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="tg" id="tg" aria-label="Switch light or dark theme">
          <svg viewBox="0 0 24 24"><path d="M20 14A8 8 0 019.5 4a8 8 0 1010.5 10z"/></svg>
        </button>
      </nav>

      <header className="hero" id="top">
        <div className="badge" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <defs><path id="c" d="M50 50m-38 0a38 38 0 1176 0a38 38 0 11-76 0"/></defs>
            <text><textPath href="#c" id="bt">{C.badge.repeat(2)}</textPath></text>
          </svg>
          <i></i>
        </div>
        <h1 id="h1" aria-label={C.name.join(" ")}>
          {C.name.map((w, i) => (
            <span className="w" key={i}><span style={{ "--i": i }}>{w}</span></span>
          ))}
        </h1>
        <div className="hrow">
          <p id="intro">{C.intro}</p>
          <div className="btns">
            <a className="btn pri" href="#work" data-mag="true">See my work</a>
            <a className="btn ghost" href={resumeHref} id="cv" data-mag="true" target="_blank" rel="noopener noreferrer">Download résumé</a>
          </div>
        </div>
      </header>

      <div className="mq" aria-hidden="true">
        <div id="mq">
          {marqueeItems.map((s, i) => (
            <Fragment key={i}>
              <span>{s}</span>
              {star}
            </Fragment>
          ))}
        </div>
      </div>

      <section id="about">
        <div className="wrap">
          <p className="big" id="ab">
            {C.about.split(" ").map((w, i) => (
              <span className="wd" key={i}>{w} </span>
            ))}
          </p>
          <div className="stats" id="st">
            {C.stats.map(([n, s, l], i) => (
              <div key={i}>
                <b data-n={n} data-s={s}>0{s}</b>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="wh">
            <h2>Selected work</h2>
            <p className="sub" style={{ margin: 0 }}>Hover to preview. Open any project for the full story and results.</p>
          </div>
          <div className="rows" id="rows">
            {C.projects.map((p, i) => (
              <button className="row" data-i={i} aria-haspopup="dialog" key={i}>
                <div>
                  <h3>
                    {p.t}
                    {p.company && <span className="cp">Company Project</span>}
                    <small>{p.d}</small>
                  </h3>
                </div>
                <span className="y">{p.y}</span>
                <span className="ar">{arrow}</span>
                <Art p={p} i={i} className="th" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="services">
        <div className="wrap two">
          <div>
            <h2>What I do</h2>
            <p className="sub">One person from first sketch to shipped code, so nothing gets lost in handoff.</p>
          </div>
          <div id="sv">
            {C.services.map(([t, d, k], i) => (
              <div className="sv" key={i}>
                <h3>{t}</h3>
                <div>
                  <p>{d}</p>
                  <em>{k}</em>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="exp">
        <div className="wrap two">
          <div><h2>Where I’ve worked</h2></div>
          <div className="tl" id="tl">
            <div className="fill" id="fl"></div>
            {C.exp.map(([y, r, o, d], i) => (
              <div className="ex" key={i}>
                <time>{y}</time>
                <h3>{r}, {o}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="qs">
        <div className="wrap">
          <h2 style={{ marginBottom: 40 }}>Kind words</h2>
          <div className="qb" id="qb">
            {C.quotes.map(([q, n, r], i) => (
              <figure className={`q${i === 0 ? " on" : ""}`} key={i}>
                <p>“{q}”</p>
                <cite>{n} <span>{r}</span></cite>
              </figure>
            ))}
          </div>
          <div className="dots" id="dots">
            {C.quotes.map((_, i) => (
              <button className={i === 0 ? "on" : ""} aria-label={`Show quote ${i + 1}`} key={i}></button>
            ))}
          </div>
        </div>
      </section>

      <section className="ct" id="contact">
        <div className="wrap">
          <h2>Let’s build something good</h2>
          <a className="mail" id="mail" href={`mailto:${C.email}`} data-mag="true">{C.email}</a>
          <p className="sub" style={{ color: "#ffffffc0" }}>Hiring, freelancing or just saying hi? I reply within a day.</p>
          <div className="soc" id="soc">
            {C.links.map(([n, u], i) => (
              <a href={u} key={i} target={u.startsWith("http") ? "_blank" : undefined} rel={u.startsWith("http") ? "noopener noreferrer" : undefined}>{n}</a>
            ))}
          </div>
          <div className="ft">
            <span id="ftl">© {year} {C.name.join(" ")} · {C.city}</span>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </section>

      <aside id="cs" aria-hidden="true">
        <div className="sc" id="sc"></div>
        <div className="pn" role="dialog" aria-label="Project details" id="pn2"></div>
      </aside>
      <div className="tt" id="tt" role="status"></div>
    </>
  );
}
