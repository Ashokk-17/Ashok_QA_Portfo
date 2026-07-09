"use client";

import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

const PHASES: [string, string][] = [
  ["Requirement analysis", "Understand intent before writing a single test."],
  ["Framework design", "Reusable, scalable, low-friction automation."],
  ["Continuous validation", "Every merge is gated by evidence in CI."],
];

export function About() {
  return (
    <section className="section" id="about">
      <SectionHeading num="01" sub="ABOUT" title="The engineer behind the green checks" />
      <div className="about-grid">
        <Reveal className="prose">
          <p>
            I&rsquo;m a QA Engineer &amp; <strong>SDET with 3+ years at Adobe</strong>, working on
            enterprise-scale products used by millions. I partner closely with developers,
            product managers, designers, DevOps and QA teams in Agile environments to ship
            quality — not just to find bugs.
          </p>
          <p>
            My expertise spans the <strong>full Software Testing Life Cycle</strong>: requirement
            analysis, test design, automation, execution, defect and root-cause analysis, and
            production validation. I care about frameworks that stay fast and trustworthy as
            products grow.
          </p>
          <p>
            I lean into <strong>AI-assisted quality engineering</strong> — using it to generate
            coverage, debug faster and document better, without letting go of engineering judgment.
          </p>
        </Reveal>
        <Reveal className="mini-timeline" delay={0.12}>
          {PHASES.map(([t, d], i) => (
            <div className="mt-item" key={t}>
              <span className="mt-node" />
              <div>
                <span className="mono-label">phase 0{i + 1}</span>
                <h4>{t}</h4>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal>
        <div className="edu-card glass">
          <div className="edu-icon"><GraduationCap size={26} /></div>
          <div className="edu-main">
            <span className="mono-label">education</span>
            <h3>{EDUCATION.degree}</h3>
            <p className="edu-field">{EDUCATION.field}</p>
            <p className="edu-school">{EDUCATION.school}</p>
          </div>
          <div className="edu-cgpa">
            <div className="grad">{EDUCATION.cgpa}</div>
            <span className="mono-label">CGPA</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
