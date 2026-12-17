import { person, metrics, projects, systems, theme } from './content.js';
import { art } from './art.js';

const themeId = 'forma';
const external = (url, text, cls = '') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (opens in a new tab)</span></a>`;
const mark = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 31V9h6l8 14 8-14h6v22h-6V20l-8 13-8-13v11Z" fill="currentColor"/></svg>';
const chip = p => `<span class="project-status">${p.status}</span>`;
const sceneMarkup = () => `<div class="hero-art" data-scene="forma"><div class="scene-fallback">${art(theme.art, theme.color, { light: true })}</div></div>`;
const utilityBar = () => '<aside class="portfolio-bar" aria-label="Site controls"><a href="/">andrewmoss.click</a><span class="portfolio-label">AI automation & developer tools</span><div><button class="motion-toggle" type="button" aria-pressed="true" title="Turn decorative animation on or off">Motion on</button></div></aside>';
const nav = () => `<header class="site-header"><a class="wordmark" href="#top" aria-label="Andrew Moss, back to top">${mark}<span>Andrew Moss</span></a><nav aria-label="Portfolio"><a href="#impact">Impact</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact" class="nav-contact">Let’s talk</a></nav></header>`;

function hero() {
  return `<section class="hero" aria-labelledby="hero-title">${sceneMarkup()}<div class="hero-copy"><p class="eyebrow">Andrew Moss / Engineer & builder</p><h1 id="hero-title">${theme.headline}</h1><p class="hero-lead">${theme.lead}</p><div class="hero-actions"><a class="button button-primary" href="#work">Explore the work</a><a class="text-link" href="#impact">The engineering behind it</a></div></div><div class="hero-foot"><p>Technology, with intention.</p><button type="button" class="perspective">Shift perspective</button><span class="scroll-caption">Scroll to explore</span></div></section>`;
}

function impact() {
  return `<section class="impact section" id="impact" aria-labelledby="impact-title"><div class="section-intro"><p class="eyebrow">Professional impact / Redo</p><h2 id="impact-title">The work behind<br><span>the numbers.</span></h2><p>AI automation built for real engineering teams, across more than five product lines.</p></div><div class="metrics">${metrics.map(m => `<article class="metric"><strong>${m.value}</strong><h3>${m.label}</h3><p>${m.detail}</p></article>`).join('')}</div><p class="measurement-note">Observed workflow outcomes, as reported in my professional experience. These figures are not a guarantee that a pull request is bug-free.</p><div class="systems">${systems.map(s => `<article class="system"><div class="system-symbol ${s.icon}" aria-hidden="true"><i></i><i></i><i></i></div><p class="eyebrow">${s.tag}</p><h3>${s.name}</h3><h4>${s.summary}</h4><p>${s.text}</p></article>`).join('')}</div><div class="reliability"><h3>Better foundations.<br>Faster feedback.</h3><p>Led QA and test architecture across 5+ product lines. Built reusable Puppeteer, Jest, and Playwright tooling, improved failing test run time by 50%+, and cut a scheduled CI test-review wait from roughly two hours to 30 minutes or less by running relevant tests.</p></div></section>`;
}

function card(p, i) {
  return `<article class="project-card" style="--project-color:${p.color}" data-project-card="${p.id}"><button type="button" class="project-art" data-project="${p.id}" aria-label="Read about ${p.name}">${art(p.art, p.color)}<span class="art-open">Explore project</span></button><div class="project-copy"><div class="project-topline"><p class="eyebrow">${p.category}</p>${chip(p)}</div><button type="button" class="project-title" data-project="${p.id}"><h3>${p.name}</h3><span aria-hidden="true">+</span></button><p class="project-tagline">${p.short}</p><p class="project-description">${p.description}</p><div class="tags">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div></div></article>`;
}

function work() {
  return `<section class="work section" id="work" aria-labelledby="work-title"><span id="products" class="legacy-anchor" aria-hidden="true"></span><span id="open-source" class="legacy-anchor" aria-hidden="true"></span><div class="section-intro"><p class="eyebrow">Selected projects</p><h2 id="work-title">Selected<br><span>possibilities.</span></h2><p>Independent products, open-source contributions, and experiments—with a point of view.</p></div><div class="gallery-controls"><p>Browse the collection, then open a project.</p><div><button type="button" class="gallery-prev" aria-label="Previous projects">Previous</button><button type="button" class="gallery-next" aria-label="Next projects">Next</button></div></div><div class="project-grid editorial-track" tabindex="0" role="region" aria-label="Selected projects, horizontally scrollable">${projects.map(card).join('')}</div><p class="art-note">The project illustrations are original visual interpretations, not product screenshots. Private projects are described using public-safe summaries.</p></section>`;
}

function about() {
  return `<section class="about section" id="about" aria-labelledby="about-title"><div class="about-statement"><p class="eyebrow">The person behind the systems</p><h2 id="about-title">Curiosity starts it.<br><span>Care makes it useful.</span></h2></div><div class="about-content"><p class="large-copy">${person.intro}</p><p>I’m interested in the point where an ambitious idea becomes something another person can depend on. That means understanding failure, making decisions inspectable, and keeping people in control of consequential choices.</p><div class="career"><div><span>Redo</span><p>AI Automations & CI Engineer<br><small>Previously SDET & QA Lead Engineer</small></p></div><div><span>FamilySearch</span><p>SDET</p></div><div><span>Brigham Young University</span><p>BS in Computer Science</p></div></div><div class="toolkit"><p class="eyebrow">Working toolkit</p><p>TypeScript · JavaScript · Python · SQL · React · C++</p><p>Playwright · Puppeteer · Jest · GitHub Actions · Bazel · AWS</p></div></div></section><section class="principles section" aria-label="Engineering principles"><p class="eyebrow">A few constants</p><div><h3>Evidence over assumption.</h3><p>Make the claim traceable. Make the decision inspectable.</p></div><div><h3>Local when it matters.</h3><p>Private data and durable state belong under the user’s control.</p></div><div><h3>Humans keep authority.</h3><p>Remove repetitive work without hiding consequential choices.</p></div></section>`;
}

function footer() {
  return `<footer id="contact" class="contact section"><p class="eyebrow">Have a hard workflow worth simplifying?</p><h2>Let’s make<br><span>something useful.</span></h2><div class="contact-actions"><a class="email" href="mailto:${person.email}">${person.email}</a><button type="button" class="copy-email">Copy email</button></div><div class="footer-bottom"><span>Andrew Moss / ${new Date().getFullYear()}</span><div>${external(person.github, 'GitHub')}${external(person.linkedin, 'LinkedIn')}<a href="#top">Back to top</a></div></div></footer>`;
}

function dialogs() {
  return `<dialog class="project-dialog" aria-labelledby="dialog-title"><div class="dialog-toolbar"><span>Selected work</span><button class="dialog-close" type="button" autofocus>Close <span aria-hidden="true">×</span></button></div><div class="dialog-body"></div></dialog><div class="toast" role="status" aria-live="polite"></div>`;
}

export function portfolio() {
  return `<a class="skip-link" href="#main">Skip to content</a><div id="top"></div>${utilityBar()}${nav()}<main id="main">${hero()}${work()}${impact()}${about()}</main>${footer()}${dialogs()}`;
}
