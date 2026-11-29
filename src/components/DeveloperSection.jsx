import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUpRight, Mail, Globe, CodeXml, Briefcase, GraduationCap, Trophy, LayoutGrid } from 'lucide-react';
import { CrownMark } from './CrownLogo';
import { CountUp } from './demos/shared';
import { OWNER } from '../data/profile';
import { LINKS, BIO, BADGES, CODING_STATS, EXPERIENCE, EDUCATION, AWARDS, OTHER_PROJECTS } from '../data/developer';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function DeveloperSection() {
  const stats = useRef(null);
  const seen = useInView(stats, { once: true, amount: 0.4 });

  return (
    <section id="developer" className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 className="section-title">Meet the developer</h2>
            <p className="section-subtitle">The person behind all five Crown products</p>
          </div>
        </div>

        <div className="dev-top">
          <div className="dev-card dev-intro">
            <div className="dev-who">
              <span className="dev-avatar" aria-hidden="true">
                <CrownMark size={24} />
                <span>PM</span>
              </span>
              <div>
                <h3 className="dev-name">{OWNER.name}</h3>
                <p className="dev-motto">I build infrastructure, not just apps</p>
              </div>
            </div>

            <p className="dev-bio">{BIO}</p>

            <ul className="dev-badges">
              {BADGES.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>

            <div className="dev-actions">
              <a href={LINKS.portfolio} {...external} className="btn btn-primary btn-lg">
                <Globe size={18} strokeWidth={1.5} /> View portfolio
              </a>
              <a href={LINKS.github} {...external} className="btn btn-secondary btn-lg">
                <CodeXml size={18} strokeWidth={1.5} /> GitHub
              </a>
              <a href={LINKS.email} className="btn btn-secondary btn-lg">
                <Mail size={18} strokeWidth={1.5} /> Email me
              </a>
            </div>
          </div>

          <dl className="dev-stats" ref={stats}>
            {CODING_STATS.map((s) => (
              <div key={s.label} className="dev-card dev-stat">
                <dd>
                  <CountUp value={seen ? s.value : 0} />+
                </dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="dev-columns">
          <div className="dev-card">
            <h4 className="dev-heading">
              <Briefcase size={18} strokeWidth={1.5} /> Experience
            </h4>
            <ol className="dev-timeline">
              {EXPERIENCE.map((job) => (
                <li key={job.place}>
                  <strong>{job.role}</strong>
                  <span>
                    {job.place} · {job.year}
                  </span>
                  <p>{job.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="dev-card">
            <h4 className="dev-heading">
              <GraduationCap size={18} strokeWidth={1.5} /> Education
            </h4>
            <ul className="dev-list">
              {EDUCATION.map((e) => (
                <li key={e.title}>
                  <strong>{e.title}</strong>
                  <span>
                    {e.place} · {e.years}
                  </span>
                  <b>{e.score}</b>
                </li>
              ))}
            </ul>
          </div>

          <div className="dev-card">
            <h4 className="dev-heading">
              <Trophy size={18} strokeWidth={1.5} /> Awards
            </h4>
            <ul className="dev-list">
              {AWARDS.map((a) => (
                <li key={a.event}>
                  <strong>{a.event}</strong>
                  <b>{a.rank}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="dev-more-title">More projects</h3>
        <ul className="dev-projects">
          {OTHER_PROJECTS.map((p) => {
            const body = (
              <>
                <span className="dev-tag">{p.tag}</span>
                <strong>
                  {p.name}
                  {p.url && <ArrowUpRight size={16} strokeWidth={1.5} />}
                </strong>
                <span className="dev-project-text">{p.text}</span>
              </>
            );
            return (
              <li key={p.name}>
                {p.url ? (
                  <a href={p.url} {...external} className="dev-card dev-project">
                    {body}
                  </a>
                ) : (
                  <div className="dev-card dev-project">{body}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="dev-card dev-all">
          <span className="dev-all-icon" aria-hidden="true">
            <LayoutGrid size={24} strokeWidth={1.5} />
          </span>
          <div>
            <h3>All-in-one: all my projects in one place</h3>
            <p>
              Web, app, AI, blockchain, database, framework and hackathon projects at all-10.vercel.app
            </p>
          </div>
          <a href={LINKS.projects} {...external} className="btn btn-primary btn-lg">
            See all my projects <ArrowUpRight size={18} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
