"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { AI_STACK, AI_TOOLS, SKILLS } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

export function Skills() {
  const cats = Object.keys(SKILLS);
  const [active, setActive] = useState(cats[0]);

  return (
    <section className="section" id="skills">
      <SectionHeading num="04" sub="SKILLS" title="A dashboard of what I bring" />

      <div className="skill-filters">
        {cats.map((c) => {
          const Icon = SKILLS[c].icon;
          return (
            <button
              key={c}
              className={`filter ${active === c ? "on" : ""}`}
              onClick={() => setActive(c)}
            >
              <Icon size={14} /> {c}
            </button>
          );
        })}
      </div>

      <div className="skill-panel glass">
        {SKILLS[active].items.map(([name, pct], i) => (
          <div className="bar-row" key={name}>
            <div className="bar-top">
              <span>{name}</span>
              <span className="mono-label">{pct}%</span>
            </div>
            <div className="bar-track">
              <motion.div
                className="bar-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="ai-block">
        <Reveal className="ai-head">
          <span className="eyebrow">[ AI · QUALITY ENGINEERING ]</span>
          <h3>AI woven into the workflow</h3>
          <p className="ai-sub">
            I pair Claude Opus 4.8, Cursor and ChatGPT Pro 5.5 day-to-day to accelerate
            automation testing — from generating and refactoring test suites to debugging failures fast.
          </p>
          <div className="ai-stack">
            {AI_STACK.map((t) => (
              <span key={t} className="chip"><Sparkles size={12} /> {t}</span>
            ))}
          </div>
        </Reveal>
        <div className="ai-grid">
          {AI_TOOLS.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="ai-card glass">
                <a.icon size={18} className="ai-icon" />
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
