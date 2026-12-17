// Original, deterministic concept illustrations. No private screenshots or third-party imagery.
let serial = 0;
const f = n => Number(n.toFixed(2));
const line = (x1, y1, x2, y2, attrs = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" ${attrs}/>`;

export function art(type = 'orbital', accent = '#cea772', options = {}) {
  const id = `art${serial++}`;
  const { light = false, label = '' } = options;
  const ink = light ? '#f0eef4' : '#0c111c';
  const stroke = light ? '#35294a' : '#f4e6cf';
  let shapes = '';
  if (type === 'orbital') {
    shapes = `<circle cx="500" cy="350" r="178" fill="url(#${id}-sphere)"/><circle cx="500" cy="350" r="178" fill="none" stroke="${accent}" stroke-width="1.2"/>`;
    for (let i = -4; i <= 4; i++) {
      const y = 350 + i * 34;
      const rx = Math.sqrt(Math.max(0, 178 ** 2 - (i * 34) ** 2));
      shapes += `<ellipse cx="500" cy="${y}" rx="${f(rx)}" ry="${f(rx * .13)}" fill="none" stroke="${accent}" opacity=".27"/>`;
    }
    for (let i = 1; i <= 5; i++) shapes += `<ellipse cx="500" cy="350" rx="${i * 31}" ry="178" fill="none" stroke="${accent}" opacity=".18" transform="rotate(-16 500 350)"/>`;
    shapes += `<g fill="none" stroke="${accent}"><ellipse cx="500" cy="350" rx="335" ry="112" transform="rotate(-28 500 350)" stroke-width="2"/><ellipse cx="500" cy="350" rx="278" ry="233" transform="rotate(48 500 350)" opacity=".38"/><ellipse cx="500" cy="350" rx="360" ry="258" transform="rotate(-12 500 350)" opacity=".17" stroke-dasharray="3 10"/></g><circle cx="786" cy="188" r="12" fill="${accent}"/><circle cx="215" cy="512" r="6" fill="${stroke}"/><path d="M68 350H160M840 350H932M500 48V93M500 607V652" stroke="${accent}" opacity=".5"/>`;
  } else if (type === 'wave') {
    for (let i = 0; i < 72; i++) {
      const x = 126 + i * 10.5;
      const h = 50 + Math.pow(Math.sin(i * .16), 2) * 190 + Math.sin(i * .47) * 22;
      shapes += `<rect x="${f(x)}" y="${f(350 - h / 2 + Math.sin(i * .07) * 62)}" width="4.5" height="${f(h)}" rx="2.2" fill="url(#${id}-metal)" opacity="${f(.42 + Math.sin(i * .03) * .5)}"/>`;
    }
    shapes += `<ellipse cx="500" cy="355" rx="386" ry="205" fill="none" stroke="${accent}" opacity=".2" transform="rotate(-12 500 355)"/><path d="M90 540H910M90 160H910" stroke="${accent}" opacity=".12"/>`;
    for (let i = 0; i < 42; i++) shapes += line(90 + i * 20, 545, 90 + i * 20, i % 5 === 0 ? 562 : 553, `stroke="${accent}" opacity=".4"`);
  } else if (type === 'network') {
    const points = Array.from({ length: 13 }, (_, i) => i === 0 ? [500, 350] : [500 + Math.cos(i * 2.399) * (155 + i * 12), 350 + Math.sin(i * 2.399) * (110 + i * 9)]);
    for (let i = 1; i < points.length; i++) {
      shapes += line(...points[0], ...points[i], `stroke="${accent}" opacity=".35"`);
      if (i > 2) shapes += line(...points[i - 2], ...points[i], `stroke="${accent}" opacity=".13" stroke-dasharray="3 6"`);
    }
    points.forEach(([x, y], i) => {
      shapes += `<circle cx="${f(x)}" cy="${f(y)}" r="${i === 0 ? 53 : 18 + i % 3 * 5}" fill="url(#${id}-sphere)" stroke="${accent}" stroke-opacity=".7"/><circle cx="${f(x)}" cy="${f(y)}" r="${i === 0 ? 15 : 4}" fill="${accent}"/>`;
    });
    shapes += `<circle cx="500" cy="350" r="89" fill="none" stroke="${accent}" stroke-dasharray="2 8" opacity=".4"/>`;
  } else if (type === 'terrain') {
    for (let row = 0; row < 33; row++) {
      const points = [];
      for (let col = 0; col <= 90; col++) {
        const x = 70 + col * 9.6;
        const peak = Math.exp(-(((col - 48) / 17) ** 2)) * Math.exp(-(((row - 16) / 14) ** 2)) * 270;
        const y = 245 + row * 10 - peak + Math.sin(col * .13 + row * .18) * 23;
        points.push(`${col ? 'L' : 'M'}${f(x)},${f(y)}`);
      }
      shapes += `<path d="${points.join(' ')}" fill="none" stroke="${accent}" stroke-width="${row % 5 === 0 ? 1.5 : .65}" opacity="${f(.2 + row / 50)}"/>`;
    }
    shapes += `<circle cx="790" cy="168" r="52" fill="${accent}" opacity=".8"/><path d="M105 580H895" stroke="${accent}" opacity=".2"/>`;
  } else if (type === 'prism') {
    for (let i = 0; i < 7; i++) {
      const x = 250 + i * 48, y = 260 + i * 13;
      shapes += `<g transform="translate(${x} ${y})"><path d="M0 0L135 -92L235 -35L100 58Z" fill="url(#${id}-metal)" stroke="${accent}" stroke-opacity=".6"/><path d="M0 0V150L100 208V58Z" fill="${accent}" opacity=".12" stroke="${accent}"/><path d="M100 58L235 -35V115L100 208Z" fill="${accent}" opacity=".3" stroke="${accent}"/></g>`;
    }
  } else if (type === 'table') {
    shapes = `<ellipse cx="500" cy="418" rx="255" ry="141" fill="${accent}" opacity=".07"/><ellipse cx="500" cy="358" rx="255" ry="141" fill="url(#${id}-metal)" opacity=".75"/><ellipse cx="500" cy="340" rx="255" ry="141" fill="url(#${id}-sphere)" stroke="${accent}"/>`;
    [[500, 253], [660, 340], [500, 427], [340, 340]].forEach(([x, y]) => {
      shapes += `<ellipse cx="${x}" cy="${y}" rx="50" ry="26" fill="none" stroke="${accent}" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="35" ry="18" fill="${accent}" opacity=".12"/>`;
    });
    shapes += `<path d="M500 335V215" stroke="${accent}"/><ellipse cx="500" cy="210" rx="30" ry="16" fill="${accent}"/><path d="M500 211C440 200 438 155 470 168C485 175 494 194 500 211M500 211C548 184 552 145 530 154C507 166 501 194 500 211" fill="${accent}" opacity=".6"/>`;
  } else if (type === 'record') {
    shapes = `<g transform="translate(500 350) rotate(-20) scale(1 .82)"><circle r="233" fill="url(#${id}-sphere)" stroke="${accent}"/>`;
    for (let i = 0; i < 22; i++) shapes += `<circle r="${80 + i * 6.5}" fill="none" stroke="${accent}" opacity="${i % 3 ? .15 : .35}"/>`;
    shapes += `<circle r="66" fill="${accent}"/><circle r="12" fill="${ink}"/></g><path d="M780 150V360L648 444" fill="none" stroke="${stroke}" stroke-width="12" stroke-linecap="round"/><circle cx="780" cy="150" r="23" fill="${accent}"/>`;
  } else if (type === 'world') {
    shapes = `<path d="M190 370L500 205L810 370L500 550Z" fill="url(#${id}-metal)" opacity=".35"/><path d="M190 370V415L500 595V550ZM500 550V595L810 415V370Z" fill="${accent}" opacity=".15"/>`;
    for (let i = 0; i < 15; i++) {
      const x = 295 + (i % 5) * 88, y = 310 + Math.floor(i / 5) * 65;
      const h = 32 + Math.sin(i * 3) ** 2 * 75;
      shapes += `<path d="M${x} ${y}l25 -${f(h)}l26 ${f(h)}l-26 16Z" fill="${accent}" opacity="${.3 + (i % 4) * .15}"/>`;
    }
    shapes += `<path d="M500 380V245L565 265L500 290" fill="${accent}" stroke="${accent}" stroke-width="3"/>`;
  } else if (type === 'portal') {
    for (let i = 0; i < 45; i++) {
      const points = [];
      for (let j = 0; j <= 180; j++) {
        const a = j / 180 * Math.PI * 2;
        const r = 142 + i * 2.4 + Math.sin(a * 3 + i * .07) * 28 + Math.sin(a * 7 - i * .025) * 9;
        points.push(`${j ? 'L' : 'M'}${f(500 + Math.cos(a) * r * 1.18)},${f(350 + Math.sin(a) * r)}`);
      }
      shapes += `<path d="${points.join(' ')}Z" fill="none" stroke="url(#${id}-metal)" stroke-width="1.7" opacity="${f(.25 + i / 70)}"/>`;
    }
  } else if (type === 'ribbon') {
    for (let i = 0; i < 48; i++) {
      const t = i / 48 * Math.PI * 2;
      const x = 500 + Math.cos(t) * 196, y = 350 + Math.sin(t) * 170;
      shapes += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="105" ry="40" fill="none" stroke="url(#${id}-metal)" stroke-width="5" transform="rotate(${f(t * 110)} ${f(x)} ${f(y)})"/>`;
    }
  } else {
    for (let i = 0; i < 9; i++) {
      const x = 500 + Math.cos(i * 2.4) * (80 + i * 15), y = 350 + Math.sin(i * 2.4) * (60 + i * 12);
      shapes += `<rect x="${f(x - 58)}" y="${f(y - 58)}" width="116" height="116" rx="${i % 2 ? 55 : 18}" fill="url(#${id}-metal)" transform="rotate(${i * 24} ${f(x)} ${f(y)})" stroke="${stroke}" stroke-opacity=".2"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} class="concept-art"><defs><radialGradient id="${id}-bg"><stop stop-color="${accent}" stop-opacity="${light ? '.12' : '.16'}"/><stop offset="1" stop-color="${ink}"/></radialGradient><radialGradient id="${id}-sphere" cx="30%" cy="22%"><stop stop-color="${accent}" stop-opacity=".5"/><stop offset=".45" stop-color="${ink}"/><stop offset="1" stop-color="#040911"/></radialGradient><linearGradient id="${id}-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${stroke}"/><stop offset=".28" stop-color="${accent}"/><stop offset=".55" stop-color="${light ? '#5d4b80' : '#273048'}"/><stop offset=".72" stop-color="${accent}"/><stop offset="1" stop-color="${stroke}"/></linearGradient><pattern id="${id}-grid" width="55" height="55" patternUnits="userSpaceOnUse"><path d="M55 0H0V55" stroke="${accent}" stroke-opacity=".045" fill="none"/></pattern></defs><rect width="1000" height="700" fill="${ink}"/><rect width="1000" height="700" fill="url(#${id}-bg)"/><rect width="1000" height="700" fill="url(#${id}-grid)"/>${shapes}</svg>`;
}
