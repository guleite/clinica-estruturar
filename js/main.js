/* Clínica Estruturar — interações */
(() => {
  'use strict';

  // >>> Troque pelo número oficial da clínica (DDI + DDD + número, só dígitos)
  const WHATSAPP = '5500000000000';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

  /* ---------------- header + menu ---------------- */
  const top = $('.top');
  const burger = $('.burger');
  const drawer = $('.drawer');
  const toggleDrawer = (open) => {
    burger.setAttribute('aria-expanded', open);
    drawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleDrawer(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a, button', drawer).forEach(el => el.addEventListener('click', () => toggleDrawer(false)));

  /* ======================================================
     HERO — coluna que se alinha
     ====================================================== */
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs = {}) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };
  const vGroup = $('#vertebrae');
  const notes = $('#spineNotes');
  const CX = 210;
  const spec = [];
  for (let i = 1; i <= 7; i++) spec.push({ n: 'C' + i, w: 32 + i * 2, h: 13 });
  for (let i = 1; i <= 12; i++) spec.push({ n: 'T' + i, w: 46 + i * 1.3, h: 16.5 });
  for (let i = 1; i <= 5; i++) spec.push({ n: 'L' + i, w: 66 + i * 3, h: 22 });

  let y = 34;
  const GAP = 4.2;
  const groups = [];
  spec.forEach((v, i) => {
    const g = svgEl('g', { class: 'vert-g' });
    g.style.transformBox = 'fill-box';
    g.style.transformOrigin = 'center';
    const t = svgEl('title'); t.textContent = 'Vértebra ' + v.n; g.appendChild(t);
    const x = CX - v.w / 2;
    const wing = v.w * 0.32;
    // processos transversos
    g.appendChild(svgEl('path', {
      class: 'vert',
      d: `M${x + 2} ${y + v.h * .3} L${x - wing} ${y + v.h * .18} L${x - wing - 2} ${y + v.h * .62} L${x + 2} ${y + v.h * .72} Z
          M${x + v.w - 2} ${y + v.h * .3} L${x + v.w + wing} ${y + v.h * .18} L${x + v.w + wing + 2} ${y + v.h * .62} L${x + v.w - 2} ${y + v.h * .72} Z`
    }));
    // corpo vertebral
    g.appendChild(svgEl('rect', { class: 'vert', x, y, width: v.w, height: v.h, rx: Math.min(6, v.h / 2.4) }));
    // processo espinhoso
    g.appendChild(svgEl('ellipse', { class: 'vert', cx: CX, cy: y + v.h / 2, rx: 3.2, ry: v.h * .28 }));
    vGroup.appendChild(g);
    groups.push({ g, y: y + v.h / 2, i });
    v.top = y; v.bottom = y + v.h;
    // disco
    if (i < spec.length - 1) {
      vGroup.appendChild(svgEl('line', { class: 'disc', x1: CX - v.w * .4, x2: CX + v.w * .4, y1: y + v.h + GAP / 2, y2: y + v.h + GAP / 2 }));
    }
    y += v.h + GAP;
  });
  // sacro
  const sTop = y + 2;
  const sac = svgEl('g', { class: 'vert-g' });
  sac.style.transformBox = 'fill-box'; sac.style.transformOrigin = 'center top';
  sac.appendChild(svgEl('path', { class: 'vert', d: `M${CX - 50} ${sTop} L${CX + 50} ${sTop} Q${CX + 40} ${sTop + 40} ${CX + 6} ${sTop + 66} L${CX - 6} ${sTop + 66} Q${CX - 40} ${sTop + 40} ${CX - 50} ${sTop} Z` }));
  for (let k = 1; k <= 3; k++) {
    sac.appendChild(svgEl('line', { class: 'disc', x1: CX - 40 + k * 7, x2: CX + 40 - k * 7, y1: sTop + k * 15, y2: sTop + k * 15 }));
  }
  vGroup.appendChild(sac);
  groups.push({ g: sac, i: spec.length });

  // anotações técnicas
  const regions = [
    { a: 0, b: 6, t: 'Cervical', s: 'C1 a C7' },
    { a: 7, b: 18, t: 'Torácica', s: 'T1 a T12' },
    { a: 19, b: 23, t: 'Lombar', s: 'L1 a L5' }
  ];
  const NX = 318;
  regions.forEach(r => {
    const y1 = spec[r.a].top, y2 = spec[r.b].bottom;
    const mid = (y1 + y2) / 2;
    const p = svgEl('path', { class: 'note-line', d: `M${NX - 8} ${y1} H${NX} V${y2} H${NX - 8} M${NX} ${mid} H${NX + 10}` });
    notes.appendChild(p);
    const t1 = svgEl('text', { class: 'note-txt', x: NX + 16, y: mid - 2 }); t1.textContent = r.t;
    const t2 = svgEl('text', { class: 'note-sub', x: NX + 16, y: mid + 13 }); t2.textContent = r.s;
    notes.append(t1, t2);
  });
  {
    const t1 = svgEl('text', { class: 'note-txt', x: NX + 16, y: sTop + 30 }); t1.textContent = 'Sacro';
    notes.appendChild(svgEl('path', { class: 'note-line', d: `M${CX + 46} ${sTop + 26} H${NX + 10}` }));
    notes.appendChild(t1);
    // cota do prumo
    notes.appendChild(svgEl('path', { class: 'note-line', d: `M72 34 V${sTop + 66} M66 34 H78 M66 ${sTop + 66} H78` }));
    const t3 = svgEl('text', { class: 'note-sub', x: 60, y: (34 + sTop + 66) / 2, transform: `rotate(-90 60 ${(34 + sTop + 66) / 2})`, 'text-anchor': 'middle' });
    t3.textContent = 'Eixo de referência';
    notes.appendChild(t3);
  }

  // desenho das linhas
  $$('.note-line, .plumb', $('#spine')).forEach((el, k) => {
    const len = Math.ceil(el.getTotalLength ? el.getTotalLength() : 600);
    el.style.setProperty('--len', len);
    el.style.animationDelay = (k * 0.08) + 's';
    el.classList.add('draw');
  });

  // estado desalinhado x alinhado
  const MAXDEG = 14;
  // curva em "S" (escoliose): deslocamento lateral e rotação seguindo a tangente
  const Y0 = 34, Y1 = sTop + 30, AMP = 26;
  const curve = (yc, amt) => {
    const t = (yc - Y0) / (Y1 - Y0);
    const env = Math.sin(Math.PI * Math.min(1, Math.max(0, t))); // zero no topo e na base
    const w = 2 * Math.PI * t;
    const dx = AMP * Math.sin(w) * env * amt;
    const slope = AMP * (2 * Math.PI * Math.cos(w) * env + Math.sin(w) * Math.PI * Math.cos(Math.PI * t)) / (Y1 - Y0);
    const rot = -Math.atan(slope * amt) * 180 / Math.PI;
    return { dx, rot };
  };
  groups[groups.length - 1].y = Y1;
  const setSpine = (amt) => {
    groups.forEach(({ g, y }) => {
      const { dx, rot } = curve(y, amt);
      g.style.transform = `translateX(${dx.toFixed(2)}px) rotate(${rot.toFixed(2)}deg)`;
    });
  };
  const angleEl = $('#angle');
  let angleNow = MAXDEG, angleRaf;
  const countAngle = (to) => {
    cancelAnimationFrame(angleRaf);
    const from = angleNow, start = performance.now(), dur = reduce ? 1 : 2300;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      angleNow = from + (to - from) * e;
      angleEl.textContent = Math.round(angleNow);
      if (p < 1) angleRaf = requestAnimationFrame(tick);
    };
    angleRaf = requestAnimationFrame(tick);
  };
  const toggleBtns = $$('.toggle button');
  const setState = (state) => {
    toggleBtns.forEach(b => b.classList.toggle('is-on', b.dataset.state === state));
    toggleBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.state === state));
    setSpine(state === 'before' ? 1 : 0);
    countAngle(state === 'before' ? MAXDEG : 0);
  };
  toggleBtns.forEach(b => b.addEventListener('click', () => setState(b.dataset.state)));

  // sequência de entrada: aparece torta, depois alinha
  groups.forEach(({ g }) => { g.style.transition = 'none'; });
  setSpine(1);
  angleEl.textContent = MAXDEG;
  toggleBtns.forEach(b => b.classList.toggle('is-on', b.dataset.state === 'before'));
  setTimeout(() => {
    groups.forEach(({ g, i }) => {
      g.style.transition = '';
      g.style.transitionDelay = reduce ? '0s' : (i * 0.035) + 's';
    });
    setTimeout(() => {
      setState('after');
      setTimeout(() => groups.forEach(({ g }) => (g.style.transitionDelay = '0s')), 2600);
    }, reduce ? 0 : 1500);
  }, 60);

  /* ---------------- fita / header / botão flutuante ---------------- */
  const waFloat = $('.wa-float');
  const onScrollUI = () => {
    const s = scrollY;
    top.classList.toggle('is-scrolled', s > 10);
    waFloat.classList.toggle('is-in', s > 380);
  };

  /* ======================================================
     ONDE DÓI — fatias da cabeça aos pés
     ====================================================== */
  const AREAS = [
    { name: 'Cabeça e mandíbula', short: 'a cabeça e a mandíbula', img: '1588776814546-1ffcf47267a5', alt: 'Profissional analisando radiografia da mandíbula',
      cause: 'Dor de cabeça tensional e travamento da mandíbula costumam vir de tensão acumulada no pescoço e na articulação temporomandibular, muitas vezes ligada ao estresse e a apertar os dentes.',
      tags: ['Osteopatia', 'Massoterapia', 'RPG'] },
    { name: 'Pescoço', short: 'o pescoço', img: '1519824145371-296894a0daa9', alt: 'Mãos de terapeuta massageando o pescoço e o trapézio',
      cause: 'Horas olhando para baixo, para o celular ou o notebook, levam a cabeça para a frente da coluna. A musculatura cervical passa o dia segurando um peso maior do que deveria.',
      tags: ['RPG', 'Fisioterapia', 'Pilates clínico'] },
    { name: 'Ombros', short: 'os ombros', img: '1645005512968-0c1fe99f0093', alt: 'Fisioterapeuta avaliando o movimento do ombro de um paciente',
      cause: 'Ombros projetados para a frente, tendinites e bursites aparecem quando a escápula perde estabilidade. Movimentos repetitivos e treino sem orientação agravam o quadro.',
      tags: ['Fisioterapia', 'Pilates clínico', 'Osteopatia'] },
    { name: 'Meio das costas', short: 'o meio das costas', img: '1616012480717-fd9867059ca0', alt: 'Radiografia do tórax mostrando a coluna torácica',
      cause: 'A região entre as escápulas sofre com a postura curvada de quem trabalha sentado. A respiração fica curta, a coluna torácica perde mobilidade e a dor aparece no fim do dia.',
      tags: ['RPG', 'Pilates clínico', 'Massoterapia'] },
    { name: 'Lombar', short: 'a lombar', img: '1544161515-4ab6ce6db874', alt: 'Terapeuta aplicando óleo na região lombar de uma paciente',
      cause: 'É a queixa mais comum na clínica. Fraqueza do abdômen profundo, encurtamento da cadeia posterior e longos períodos sentado sobrecarregam os discos e as articulações.',
      tags: ['Pilates clínico', 'RPG', 'Osteopatia', 'Fisioterapia'] },
    { name: 'Quadril', short: 'o quadril', img: '1540205895360-4ad4cffb3aa8', alt: 'Fisioterapeuta orientando um alongamento de quadril',
      cause: 'Dor no quadril e no glúteo pode vir da própria articulação, do nervo ciático ou da pelve desalinhada. Avaliar a marcha e a força do glúteo médio ajuda a separar uma causa da outra.',
      tags: ['Osteopatia', 'Fisioterapia', 'Pilates clínico'] },
    { name: 'Joelhos', short: 'os joelhos', img: '1596357395217-80de13130e92', alt: 'Pessoa fazendo agachamento com barra na academia',
      cause: 'Condromalácia, lesões de menisco e a dor de quem treina ou corre sem preparo. Na maioria dos casos, o joelho paga a conta de um quadril fraco ou de um pé que desaba.',
      tags: ['Fisioterapia', 'Pilates clínico'] },
    { name: 'Tornozelos e pés', short: 'os tornozelos e os pés', img: '1611072172377-0cabc3addb30', alt: 'Terapeuta tratando o pé de um paciente',
      cause: 'Entorses mal reabilitadas, fascite plantar e pisada instável mudam o apoio do corpo inteiro. O tratamento começa pela base para que o resto da estrutura não compense.',
      tags: ['Fisioterapia', 'Massoterapia'] }
  ];
  const track = $('.zones__track');
  AREAS.forEach((a, i) => {
    const z = document.createElement('div');
    z.className = 'zone';
    z.innerHTML = `
      <img class="zone__img" src="${IMG(a.img, 1100)}" alt="${a.alt}" loading="lazy">
      <button class="zone__tab" type="button" role="tab" id="zt${i}" aria-controls="zp${i}" aria-selected="false"><span>${a.name}</span></button>
      <div class="zone__panel" id="zp${i}" role="tabpanel" aria-labelledby="zt${i}">
        <div class="zone__body">
          <h3>${a.name}</h3>
          <p>${a.cause}</p>
          <ul class="tags">${a.tags.map(t => `<li>${t}</li>`).join('')}</ul>
          <button class="btn btn--light" type="button">Quero tratar ${a.short}</button>
        </div>
      </div>`;
    $('.zone__tab', z).addEventListener('click', () => openZone(i, true));
    $('.zone__body .btn', z).addEventListener('click', () => openForm({ regiao: a.name, motivo: 'Dor ou desconforto' }));
    track.appendChild(z);
  });
  const zones = $$('.zone', track);
  const openZone = (i, focus) => {
    zones.forEach((z, k) => {
      const on = k === i;
      z.classList.toggle('is-open', on);
      $('.zone__tab', z).setAttribute('aria-selected', on);
      $('.zone__tab', z).tabIndex = on ? -1 : 0;
      $('.zone__panel', z).hidden = false;
      $('.zone__panel', z).setAttribute('aria-hidden', !on);
      $$('.zone__body .btn', z).forEach(b => (b.tabIndex = on ? 0 : -1));
    });
    if (focus && matchMedia('(max-width:760px)').matches) {
      setTimeout(() => {
        const r = zones[i].getBoundingClientRect();
        if (r.top < 70 || r.top > innerHeight * .5) scrollTo({ top: scrollY + r.top - 90, behavior: reduce ? 'auto' : 'smooth' });
      }, 420);
    }
  };
  openZone(4);
  track.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const cur = zones.findIndex(z => z.classList.contains('is-open'));
    const n = (cur + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + zones.length) % zones.length;
    e.preventDefault(); openZone(n); $('.zone__body .btn', zones[n]).focus({ preventScroll: true });
  });

  /* ======================================================
     PESO DA CABEÇA — transferidor
     ====================================================== */
  const KG = [[0, 5], [15, 12.2], [30, 18.1], [45, 22.2], [60, 27.2]];
  const EQ = [[8, 'um saco de arroz de 5 kg'], [23, 'uma criança de 2 anos no colo'], [38, 'uma criança de 4 anos'], [53, 'um garrafão de água de 20 litros'], [61, 'uma criança de 8 anos']];
  const kgAt = (d) => {
    for (let k = 1; k < KG.length; k++) {
      if (d <= KG[k][0]) {
        const [a0, b0] = KG[k - 1], [a1, b1] = KG[k];
        return b0 + (b1 - b0) * (d - a0) / (a1 - a0);
      }
    }
    return 27.2;
  };
  const dialWrap = $('.dial'), dialSvg = $('#dial');
  const P = { x: 200, y: 430 }, R = 320, MAXK = 30;
  const pt = (deg, r = R) => {
    const a = deg * Math.PI / 180;
    return { x: P.x + r * Math.sin(a), y: P.y - r * Math.cos(a) };
  };
  const arcPath = (d0, d1, r = R) => {
    const a = pt(d0, r), b = pt(d1, r);
    return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}A${r} ${r} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  };
  // régua do transferidor
  const ticksG = $('#dialTicks');
  for (let d = 0; d <= 60; d += 5) {
    const major = d % 15 === 0;
    const a = pt(d, R - (major ? 22 : 11)), b = pt(d, R);
    ticksG.appendChild(svgEl('line', { class: 'dial__tick' + (major ? ' dial__tick--major' : ''), x1: a.x, y1: a.y, x2: b.x, y2: b.y }));
    if (major) {
      const c = pt(d, R + 30);
      const t = svgEl('text', { class: 'dial__num', x: c.x, y: c.y + 5, 'text-anchor': 'middle' });
      t.textContent = d + '°'; ticksG.appendChild(t);
    }
  }
  $('#dialTrack').setAttribute('d', arcPath(0, 60));
  $('#dialHit').setAttribute('d', arcPath(0, 60));
  const top0 = pt(0, R + 6);
  const plumb = $('#dialPlumb');
  plumb.setAttribute('x1', P.x); plumb.setAttribute('y1', P.y); plumb.setAttribute('x2', top0.x); plumb.setAttribute('y2', top0.y);
  // marcas do medidor
  const gm = $('#gaugeMarks');
  KG.forEach(([d, k]) => {
    const s = document.createElement('span');
    s.style.left = (k / MAXK * 100) + '%'; s.textContent = d + '°';
    gm.appendChild(s);
  });

  const deg = $('#deg'), kgEl = $('#kg'), eqEl = $('#eq');
  const head = $('#dialHead'), knob = $('#dialKnob'), axis = $('#dialAxis'), phone = $('#dialPhone');
  // pescoço flexível: liga a base fixa (tronco) ao crânio que gira
  const NB = { b: { x: 156, y: 434 }, f: { x: 240, y: 434 } };      // base do pescoço
  const NT = { b: { x: 154, y: 318 }, f: { x: 242, y: 360 } };      // topo (nuca e queixo)
  const rotP = (p, d) => {
    const a = d * Math.PI / 180, dx = p.x - P.x, dy = p.y - P.y;
    return { x: P.x + dx * Math.cos(a) - dy * Math.sin(a), y: P.y + dx * Math.sin(a) + dy * Math.cos(a) };
  };
  const f1 = (p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  const drawNeck = (d) => {
    const tb = rotP(NT.b, d), tf = rotP(NT.f, d);
    const cb = { x: NB.b.x + (tb.x - NB.b.x) * 0.15, y: NB.b.y - 52 }, cf = { x: NB.f.x + (tf.x - NB.f.x) * 0.2, y: NB.f.y - 36 };
    $('#neckBack').setAttribute('d', `M${f1(NB.b)}Q${f1(cb)} ${f1(tb)}`);
    $('#neckFront').setAttribute('d', `M${f1(NB.f)}Q${f1(cf)} ${f1(tf)}`);
    $('#neckFill').setAttribute('d', `M${f1(NB.b)}Q${f1(cb)} ${f1(tb)}L${f1(rotP({ x: 200, y: 330 }, d))}L${f1(tf)}Q${f1(cf)} ${f1(NB.f)}Z`);
  };
  let degNow = 0, eqNow = '';
  knob.setAttribute('tabindex', '0');
  knob.setAttribute('role', 'slider');
  knob.setAttribute('aria-label', 'Inclinação do pescoço');
  knob.setAttribute('aria-valuemin', '0');
  knob.setAttribute('aria-valuemax', '60');
  const setDeg = (d) => {
    d = Math.max(0, Math.min(60, d));
    degNow = d;
    const kg = kgAt(d);
    head.setAttribute('transform', `rotate(${d.toFixed(2)} ${P.x} ${P.y})`);
    const k = pt(d), ax = pt(d, R - 2);
    knob.setAttribute('transform', `translate(${k.x.toFixed(1)} ${k.y.toFixed(1)})`);
    axis.setAttribute('x1', P.x); axis.setAttribute('y1', P.y); axis.setAttribute('x2', ax.x); axis.setAttribute('y2', ax.y);
    drawNeck(d);
    $('#degTxt').textContent = Math.round(d) + '°';
    $('#dialArc').setAttribute('d', d > 0.2 ? arcPath(0, d) : '');
    const w0 = pt(0), w1 = pt(d);
    $('#dialWedge').setAttribute('d', d > 0.2 ? `M${P.x} ${P.y}L${w0.x} ${w0.y}A${R} ${R} 0 0 1 ${w1.x.toFixed(1)} ${w1.y.toFixed(1)}Z` : '');
    phone.style.opacity = (0.25 + d / 60 * 0.75).toFixed(2);
    kgEl.textContent = kg.toFixed(kg < 10 ? 1 : 0).replace('.', ',');
    $('#gaugeFill').style.width = (kg / MAXK * 100) + '%';
    const eq = EQ.find(([lim]) => d < lim)[1];
    if (eq !== eqNow) {
      eqNow = eq; eqEl.textContent = eq;
      eqEl.classList.remove('swap'); void eqEl.offsetWidth; eqEl.classList.add('swap');
    }
    deg.value = Math.round(d);
    knob.setAttribute('aria-valuenow', Math.round(d));
    knob.setAttribute('aria-valuetext', `${Math.round(d)} graus, ${kgEl.textContent} quilos`);
    $$('.presets button').forEach(b => b.classList.toggle('is-on', +b.dataset.deg === Math.round(d)));
  };
  let tween;
  const animateTo = (to, dur = 900) => {
    cancelAnimationFrame(tween);
    if (reduce) return setDeg(to);
    const from = degNow, t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      setDeg(from + (to - from) * e);
      if (p < 1) tween = requestAnimationFrame(step);
    };
    tween = requestAnimationFrame(step);
  };
  const degFromEvent = (e) => {
    const m = dialSvg.getScreenCTM().inverse();
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return Math.atan2(p.x - P.x, P.y - p.y) * 180 / Math.PI;
  };
  let dialDrag = false, touched = false;
  const startDrag = (e) => {
    touched = true; dialDrag = true; cancelAnimationFrame(tween);
    dialWrap.classList.add('is-drag');
    e.target.setPointerCapture && e.target.setPointerCapture(e.pointerId);
    setDeg(degFromEvent(e));
    e.preventDefault();
  };
  [knob, $('#dialHit')].forEach(el => el.addEventListener('pointerdown', startDrag));
  dialSvg.addEventListener('pointermove', (e) => { if (dialDrag) setDeg(degFromEvent(e)); });
  addEventListener('pointerup', () => { dialDrag = false; dialWrap.classList.remove('is-drag'); });
  knob.addEventListener('keydown', (e) => {
    const map = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 };
    if (e.key in map) { e.preventDefault(); touched = true; setDeg(Math.round(degNow) + map[e.key]); }
    if (e.key === 'Home') { e.preventDefault(); setDeg(0); }
    if (e.key === 'End') { e.preventDefault(); setDeg(60); }
  });
  deg.addEventListener('input', () => { touched = true; setDeg(+deg.value); });
  $$('.presets button').forEach(b => b.addEventListener('click', () => { touched = true; animateTo(+b.dataset.deg); }));
  setDeg(0);
  // demonstração automática, uma vez, quando o transferidor aparece
  new IntersectionObserver((ent, obs) => {
    if (ent[0].isIntersecting) {
      obs.disconnect();
      setTimeout(() => { if (!touched) animateTo(45, 2200); }, 600);
    }
  }, { threshold: 0.5 }).observe(dialWrap);

  /* ======================================================
     PRANCHAS (serviços)
     ====================================================== */
  const PLATES = [
    { t: 'Pilates clínico', img: '1651786039465-d0580bb22ab7', alt: 'Paciente em exercício de alongamento sobre o colchonete',
      p: 'Exercícios em aparelhos e no solo, conduzidos por fisioterapeuta, para fortalecer o centro do corpo e devolver controle ao movimento. Serve tanto para tratar dor como para quem quer prevenir.',
      s: [['Indicado para', 'Dor lombar e cervical, postura, gestantes, condicionamento'], ['Sessão', '50 minutos em turmas de até 3 alunos'], ['Frequência', '2 a 3 vezes por semana'], ['Combina com', 'RPG e fisioterapia']],
      cta: 'Quero começar no Pilates' },
    { t: 'Fisioterapia', img: '1649751361457-01d3a696c7e6', alt: 'Fisioterapeuta avaliando o joelho de um paciente deitado na maca',
      p: 'Tratamento de lesões ortopédicas e esportivas e reabilitação após cirurgias. Terapia manual, exercícios terapêuticos e recursos de analgesia em atendimento individual.',
      s: [['Indicado para', 'Entorses, tendinites, pós-operatório, artrose'], ['Sessão', '50 minutos individuais'], ['Frequência', 'Definida na avaliação, de 2 a 5 vezes por semana'], ['Combina com', 'Pilates clínico na fase de fortalecimento']],
      cta: 'Quero agendar fisioterapia' },
    { t: 'RPG', img: '1652555857144-778d8ff93836', alt: 'Terapeuta posicionando a cabeça e o pescoço de um paciente',
      p: 'A Reeducação Postural Global trabalha o corpo como um conjunto de cadeias musculares. Posturas mantidas e respiração alongam o que encurtou e corrigem a origem do desalinhamento.',
      s: [['Indicado para', 'Escoliose, hiperlordose, cifose, hérnia de disco'], ['Sessão', '50 minutos individuais'], ['Frequência', '1 vez por semana'], ['Combina com', 'Pilates clínico para manter os ganhos']],
      cta: 'Quero fazer RPG' },
    { t: 'Osteopatia', img: '1706353399656-210cca727a33', alt: 'Osteopata mobilizando o ombro de uma paciente deitada de lado',
      p: 'Técnicas manuais que avaliam e tratam a mobilidade de articulações, músculos e vísceras. Atua nas restrições que mantêm a dor ativa mesmo depois do repouso.',
      s: [['Indicado para', 'Dor aguda na coluna, ciático, cefaleia, ATM'], ['Sessão', '40 a 60 minutos individuais'], ['Frequência', 'A cada 7 a 15 dias'], ['Combina com', 'Fisioterapia e massoterapia']],
      cta: 'Quero agendar osteopatia' },
    { t: 'Massoterapia', img: '1519823551278-64ac92734fb1', alt: 'Mãos de terapeuta massageando as costas de um paciente',
      p: 'Massagem terapêutica e liberação miofascial para soltar pontos de tensão, melhorar a circulação e acelerar a recuperação entre treinos ou após períodos de sobrecarga.',
      s: [['Indicado para', 'Tensão muscular, estresse, recuperação esportiva'], ['Sessão', '50 minutos'], ['Frequência', 'Semanal ou quinzenal'], ['Combina com', 'Qualquer plano da clínica']],
      cta: 'Quero agendar massoterapia' }
  ];
  PLATES.forEach(pl => { const im = new Image(); im.src = IMG(pl.img, 1000); }); // pré-carrega
  const plateImgBox = $('.plate__img'), plateImg = $('#plateImg'), plateEl = $('.plate__body');
  let currentPlate = 0;
  const renderPlate = (i, first) => {
    currentPlate = i;
    const pl = PLATES[i];
    $$('.plates__index button').forEach(b => b.setAttribute('aria-selected', b.dataset.plate == i));
    $('#plateTitle').textContent = pl.t;
    $('#plateText').textContent = pl.p;
    $('#plateSpec').innerHTML = pl.s.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    $('#plateCta').textContent = pl.cta;
    $('#plateNo').textContent = i + 1;
    if (!first) {
      plateEl.classList.remove('swap'); void plateEl.offsetWidth; plateEl.classList.add('swap');
      plateImgBox.classList.remove('is-developed');
      const src = IMG(pl.img, 1000);
      const im = new Image();
      im.onload = () => {
        plateImg.src = src; plateImg.alt = pl.alt;
        setTimeout(() => plateImgBox.classList.add('is-developed'), 60);
      };
      im.src = src;
    }
  };
  plateImg.src = IMG(PLATES[0].img, 1000);
  plateImg.alt = PLATES[0].alt;
  renderPlate(0, true);
  $$('.plates__index button').forEach(b => b.addEventListener('click', () => renderPlate(+b.dataset.plate)));
  new IntersectionObserver((ent, obs) => {
    if (ent[0].isIntersecting) { setTimeout(() => plateImgBox.classList.add('is-developed'), 300); obs.disconnect(); }
  }, { threshold: 0.4 }).observe(plateImgBox);
  $('#plateCta').addEventListener('click', () => openForm({ servico: PLATES[currentPlate].t }), true);

  /* ======================================================
     RÉGUA DA VIDA
     ====================================================== */
  const LIFE = [
    { age: 15, label: 'Adolescentes', range: '12 a 17 anos', img: '1571260899304-425eee4c7efc', alt: 'Estudantes em sala de aula',
      title: 'Postura que se forma na escola', text: 'Mochila pesada, horas na carteira e crescimento rápido. É a fase em que escolioses e desvios aparecem, e também a fase em que respondem melhor ao RPG e ao Pilates.' },
    { age: 32, label: 'Trabalho sentado', range: '25 a 45 anos', img: '1648737966762-1c8921f9b976', alt: 'Mulher trabalhando no notebook',
      title: 'Oito horas de cadeira por dia', text: 'Pescoço projetado, lombar travada e ombros tensos no fim do expediente. Montamos um plano que cabe antes ou depois do trabalho e ensina pausas que funcionam na mesa.' },
    { age: 42, label: 'Atletas amadores', range: '30 a 55 anos', img: '1607962837359-5e7e89f86776', alt: 'Grupo de pessoas correndo ao ar livre',
      title: 'Corrida, beach tennis, musculação', text: 'Tratamos a lesão e investigamos por que ela aconteceu. Fortalecimento específico e mobilidade para voltar ao esporte com menos risco de recaída.' },
    { age: 54, label: 'Pós-cirúrgico', range: 'Qualquer idade', img: '1597764690523-15bea4c581c9', alt: 'Profissional ajustando uma órtese no punho de um paciente',
      title: 'Recuperação depois da cirurgia', text: 'Do primeiro movimento à alta. Seguimos o protocolo do seu cirurgião e conversamos com ele sobre cada etapa da reabilitação.' },
    { age: 70, label: '60+', range: 'A partir de 60 anos', img: '1739932905525-e2cb4ff57b73', alt: 'Senhora sorrindo ao ar livre',
      title: 'Firmeza para viver com autonomia', text: 'Equilíbrio, força e mobilidade para subir escadas, carregar netos e reduzir o risco de quedas. Aulas com ritmo próprio e acompanhamento de perto.' }
  ];
  const ruler = $('.ruler'), marks = $('.ruler__marks'), cursor = $('.ruler__cursor'), ticks = $('.ruler__ticks');
  for (let d = 0; d <= 90; d += 10) {
    const s = document.createElement('span');
    s.className = 'rnum'; s.textContent = d; s.style.left = (d / 90 * 100) + '%';
    ticks.appendChild(s);
  }
  LIFE.forEach((l, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'rmark'; b.setAttribute('role', 'tab'); b.dataset.i = i;
    b.style.left = (l.age / 90 * 100) + '%';
    b.innerHTML = `${l.label}<small>${l.range}</small>`;
    b.addEventListener('click', () => selectLife(i));
    marks.appendChild(b);
  });
  const lifeCard = $('.life__card');
  LIFE.forEach(l => { const im = new Image(); im.src = IMG(l.img, 900); });
  const selectLife = (i, silent) => {
    const l = LIFE[i];
    $$('.rmark').forEach(b => b.setAttribute('aria-selected', b.dataset.i == i));
    cursor.style.left = (l.age / 90 * 100) + '%';
    $('#lifeImg').src = IMG(l.img, 900);
    $('#lifeImg').alt = l.alt;
    $('#lifeAge').textContent = l.label + ', ' + l.range.toLowerCase();
    $('#lifeTitle').textContent = l.title;
    $('#lifeText').textContent = l.text;
    if (!silent) { lifeCard.classList.remove('swap'); void lifeCard.offsetWidth; lifeCard.classList.add('swap'); }
  };
  selectLife(1, true);
  // arrastar o cursor pela régua
  let dragging = false;
  const nearest = (clientX) => {
    const r = ruler.getBoundingClientRect();
    const age = (clientX - r.left) / r.width * 90;
    let best = 0;
    LIFE.forEach((l, i) => { if (Math.abs(l.age - age) < Math.abs(LIFE[best].age - age)) best = i; });
    return best;
  };
  ticks.addEventListener('pointerdown', e => { dragging = true; selectLife(nearest(e.clientX)); });
  addEventListener('pointermove', e => { if (dragging) { const n = nearest(e.clientX); if ($('.rmark[aria-selected="true"]').dataset.i != n) selectLife(n); } });
  addEventListener('pointerup', () => (dragging = false));

  /* ======================================================
     MÉTODO — linha que preenche + faixa com parallax
     ====================================================== */
  const steps = $('.steps'), stepItems = $$('.steps li');
  const band = $('.band'), bandImg = $('.band__img');
  const onScrollFx = () => {
    const vh = innerHeight;
    const r = steps.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
    steps.style.setProperty('--fill', (p * 100) + '%');
    stepItems.forEach(li => li.classList.toggle('is-reached', li.getBoundingClientRect().top < vh * 0.6));
    if (!reduce) {
      const br = band.getBoundingClientRect();
      if (br.bottom > 0 && br.top < vh) {
        const k = (br.top + br.height / 2 - vh / 2) / vh;
        bandImg.style.transform = `translateY(${(k * -8).toFixed(2)}%)`;
      }
    }
  };
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScrollUI(); onScrollFx(); ticking = false; });
  }, { passive: true });
  onScrollUI(); onScrollFx();

  /* ======================================================
     ANIMAÇÕES AO ROLAR
     ====================================================== */
  const RV = [
    ['.hero__title', 'rv-mask', false, 0.1], ['.hero__lead, .hero__cta', 'rv', true, 0.35], ['.sheet--hero', 'rv', false, 0.2],
    ['.sec-head h2, .method__text h2, .meter h2, .final h2', 'rv-mask'],
    ['.sec-head p, .method__text > p, .meter__lead, .final__inner > p', 'rv', false, 0.12], ['.final .btn', 'rv', false, 0.22],
    ['.zones__rail', 'rv-line'], ['.zone', 'rv', true],
    ['.dial', 'rv', false, 0.1], ['.meter__kg, .gauge, .meter__eq, .presets, .load__note', 'rv', true, 0.15], ['.load__close', 'rv'],
    ['.plates__index li', 'rv', true], ['.plate', 'rv', false, 0.1],
    ['.method__photo', 'rv-img'], ['.steps li', 'rv'],
    ['.ruler', 'rv'], ['.life__card', 'rv', false, 0.1],
    ['.band__quote', 'rv'],
    ['.faq details', 'rv', true], ['.final__info li', 'rv', true, 0.2], ['.foot', 'rv']
  ];
  if (document.documentElement.classList.contains('js')) {
    // elementos com máscara ficam 100% recortados: observamos o pai deles
    const watch = new Map();
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      (watch.get(e.target) || []).forEach(el => el.classList.add('is-in'));
      io.unobserve(e.target); watch.delete(e.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    RV.forEach(([sel, cls, stagger, base = 0]) => $$(sel).forEach((el, i) => {
      el.classList.add(cls);
      el.style.setProperty('--d', (base + (stagger ? Math.min(i, 8) * 0.08 : 0)).toFixed(2) + 's');
      let target = cls === 'rv-mask' ? el.parentElement : el;
      while (getComputedStyle(target).display === 'contents') target = target.parentElement;
      if (!watch.has(target)) { watch.set(target, []); io.observe(target); }
      watch.get(target).push(el);
    }));
  }


  /* ======================================================
     FORMULÁRIO → WHATSAPP
     ====================================================== */
  const modal = $('#modal'), form = $('#leadForm'), done = $('#done');
  const stepsF = $$('.step', form), prev = $('#prevBtn'), next = $('#nextBtn');
  const err = $('#formError'), bar = $('#progressBar'), label = $('#stepLabel');
  let stepNow = 1, lastFocus = null, waLink = '#';
  const TOTAL = stepsF.length;

  const showStep = (n) => {
    stepNow = n;
    stepsF.forEach(s => s.classList.toggle('is-active', +s.dataset.step === n));
    bar.style.width = (n / TOTAL * 100) + '%';
    label.textContent = `Etapa ${n} de ${TOTAL}`;
    prev.classList.toggle('is-visible', n > 1);
    next.textContent = n === TOTAL ? 'Enviar e abrir o WhatsApp' : 'Continuar';
    err.textContent = '';
    const first = $('.step.is-active input:checked, .step.is-active input', form);
    if (first && modal.hidden === false) setTimeout(() => first.focus({ preventScroll: true }), 50);
  };

  const radio = (name) => (form.querySelector(`input[name="${name}"]:checked`) || {}).value;
  const validate = (n) => {
    if (n === 1 && !radio('servico')) return 'Escolha uma opção para continuar.';
    if (n === 2 && !radio('motivo')) return 'Escolha o que te traz até aqui.';
    if (n === 3 && !radio('tempo')) return 'Diga há quanto tempo isso acontece.';
    if (n === 3 && !radio('periodo')) return 'Escolha o melhor período para as sessões.';
    if (n === 4) {
      if ($('#nome').value.trim().length < 2) return 'Digite o seu nome.';
      if ($('#fone').value.replace(/\D/g, '').length < 10) return 'Digite o WhatsApp com DDD, por exemplo (11) 98765-4321.';
    }
    return '';
  };

  const buildMessage = () => {
    const nome = $('#nome').value.trim();
    const regiao = $('#regiao').value.trim();
    const linhas = [
      `Olá! Sou ${nome} e vim pelo site da Clínica Estruturar.`,
      ``,
      `• Procuro: ${radio('servico')}`,
      `• Motivo: ${radio('motivo')}`,
      regiao ? `• Região: ${regiao}` : null,
      `• Há quanto tempo: ${radio('tempo')}`,
      `• Melhor período: ${radio('periodo')}`,
      `• Meu WhatsApp: ${$('#fone').value}`,
      ``,
      `Gostaria de agendar uma avaliação.`
    ].filter(l => l !== null);
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}`;
  };

  next.addEventListener('click', () => {
    const e = validate(stepNow);
    if (e) { err.textContent = e; return; }
    if (stepNow < TOTAL) { showStep(stepNow + 1); return; }
    waLink = buildMessage();
    $('#waAgain').href = waLink;
    $('#doneTitle').textContent = `Pronto, ${$('#nome').value.trim().split(' ')[0]}. Recebemos suas respostas`;
    form.hidden = true; done.hidden = false;
    // reinicia a animação do check
    const chk = $('.done__check'); chk.replaceWith(chk.cloneNode(true));
    window.open(waLink, '_blank', 'noopener');
    $('#waAgain').focus();
  });
  prev.addEventListener('click', () => stepNow > 1 && showStep(stepNow - 1));
  // avança sozinho ao escolher em etapas de uma pergunta só
  form.addEventListener('change', (e) => {
    if (e.target.type !== 'radio') return;
    err.textContent = '';
    if ((stepNow === 1 && e.target.name === 'servico') || (stepNow === 3 && radio('tempo') && radio('periodo'))) {
      setTimeout(() => showStep(stepNow + 1), 260);
    }
  });
  form.addEventListener('submit', (e) => { e.preventDefault(); next.click(); });
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); next.click(); }
  });

  // máscara de telefone
  $('#fone').addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, v.length - 4)}-${v.slice(-4)}`;
    else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    else if (v.length) v = `(${v}`;
    e.target.value = v;
  });

  const resetForm = () => {
    form.reset();
    form.hidden = false; done.hidden = true;
    showStep(1);
  };
  $('#restart').addEventListener('click', resetForm);

  function openForm(prefill = {}) {
    lastFocus = document.activeElement;
    if (!done.hidden) resetForm();
    if (prefill.servico) {
      const r = form.querySelector(`input[name="servico"][value="${prefill.servico}"]`);
      if (r) r.checked = true;
    }
    if (prefill.motivo) {
      const r = form.querySelector(`input[name="motivo"][value="${prefill.motivo}"]`);
      if (r) r.checked = true;
    }
    if (prefill.regiao) $('#regiao').value = prefill.regiao;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    showStep(prefill.servico || prefill.regiao ? (prefill.servico ? 2 : 1) : 1);
  }
  const closeForm = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  $$('.js-open-form').forEach(b => b.addEventListener('click', (e) => {
    if (e.defaultPrevented) return;
    if (b.id === 'plateCta') return; // tratado acima com pré-preenchimento
    openForm();
  }));
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeForm));
  addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeForm();
    if (e.key === 'Tab') { // mantém o foco dentro do modal
      const f = $$('button, a[href], input', $('.modal__box')).filter(el => el.offsetParent !== null && !el.disabled && getComputedStyle(el).visibility !== 'hidden');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  showStep(1);
})();
