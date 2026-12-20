/* ------------------------------------------------------------------
   NUESTRO ÁRBOL DE RECUERDOS
   Todo lo que normalmente querrás tocar está en las dos primeras
   secciones: CONFIGURACIÓN y MENSAJES. El resto es la escena.
------------------------------------------------------------------- */

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* =================================================================
   1. CONFIGURACIÓN
================================================================= */
const CONFIG = {
  firma: 'Con cariño',          // aparece al pie de cada tarjeta (deja '' para quitarla)
  volumen: 0.55,                // 0 a 1
  giroAutomatico: true,         // giro suave cuando nadie toca el árbol
  velocidadGiro: 0.16,          // radianes por segundo
  velocidadArmado: 1,           // 1 = normal, 2 = el doble de rápido
  imagenesExternas: false,      // pon true cuando subas tus fotos a la carpeta img/ (ver IMAGENES)
};

/* =================================================================
   1b. MÚSICA
   Pon los .mp3 en la carpeta musica/ y agrega una línea por canción.
   Puedes poner 20, 50 o las que quieras. Si no hay artista, se oculta.
   Consejo: nombres de archivo sin espacios ni tildes (01-nombre.mp3);
   GitHub Pages distingue mayúsculas de minúsculas.
================================================================= */
const CANCIONES = [
  { titulo: 'Canción 1', artista: 'Artista', archivo: 'musica/01.mp3' },
  { titulo: 'Canción 2', artista: 'Artista', archivo: 'musica/02.mp3' },
  { titulo: 'Canción 3', artista: 'Artista', archivo: 'musica/03.mp3' },
];

/* Imágenes opcionales para más realismo (solo se usan si imagenesExternas es true).
   Si alguna no existe, se usa la textura generada por código. */
const IMAGENES = {
  portada: 'img/portada.jpg',                       // fondo de la portada
  corteza: 'img/corteza.jpg',                       // tronco
  falda: 'img/tela-roja.jpg',                       // falda del árbol
  papeles: ['img/papel-1.jpg', 'img/papel-2.jpg', 'img/papel-3.jpg'], // papel de regalo
};

/* =================================================================
   2. MENSAJES
   Agrega, borra o cambia entradas. El número de regalos del árbol
   es igual al número de elementos de REGALOS (mínimo recomendado: 30).
   Se permiten saltos de línea con \n.
================================================================= */
const REGALOS = [
  { titulo: 'Empiezo por lo sencillo',     texto: 'Gracias por quedarte. Hay días en los que no hace falta nada más grande que eso.' },
  { titulo: 'Tu risa',                     texto: 'Cuando te ríes de verdad me olvido de lo que estaba diciendo. Pasa seguido y no pienso arreglarlo.' },
  { titulo: 'Un lunes cualquiera',         texto: 'No necesito una fecha especial para decirte que me alegra que existas. Hoy es un día más y me alegra igual.' },
  { titulo: 'Para cuando el día pese',     texto: 'Respira un momento. Lo que hoy parece enorme mañana va a caber en una anécdota, y yo la quiero escuchar.' },
  { titulo: 'Una promesa chica',           texto: 'Prometo escucharte hasta el final, incluso cuando ya me sepa cómo termina la historia.' },
  { titulo: 'Lo que más me gusta',         texto: 'Lo que más me gusta de nosotros es que no hay que actuar. Las cosas salen solas.' },
  { titulo: 'Abrir cuando me extrañes',    texto: 'Mira el cielo. Es el mismo que estoy mirando yo. Es un truco viejo, pero funciona.' },
  { titulo: 'La primera vez',              texto: 'Todavía me acuerdo de lo nervioso que estaba y de lo mal que lo disimulé.' },
  { titulo: 'Tu manera de decir mi nombre', texto: 'Suena distinto cuando lo dices tú. No sé explicarlo mejor, solo sé que lo noto.' },
  { titulo: 'Planes',                      texto: 'Quiero un viaje largo contigo, de esos en los que nos perdemos un rato y nos da exactamente igual.' },
  { titulo: 'Una mañana lenta',            texto: 'Algún día vamos a tener una mañana sin prisa, con café y sin nada urgente. Ya la estoy esperando.' },
  { titulo: 'Perdón por adelantado',       texto: 'Voy a olvidar cosas, a llegar tarde alguna vez, a decir algo torpe. Perdón por adelantado y gracias por la paciencia.' },
  { titulo: 'Lo que aprendí contigo',      texto: 'Aprendí que cuidar a alguien casi nunca hace ruido. Es estar, y contigo aprendí a estar.' },
  { titulo: 'Mensaje de medianoche',       texto: 'Si estás leyendo esto de noche, que sepas que pensé en ti antes de dormir. Casi siempre lo hago.' },
  { titulo: 'Un deseo',                    texto: 'Que este diciembre te encuentre tranquilidad en el pecho y ganas de lo que viene.' },
  { titulo: 'Fotos que no tomé',           texto: 'Hay momentos contigo que no fotografié y siguen ahí, más nítidos que cualquier imagen.' },
  { titulo: 'Lo cotidiano',                texto: 'Hasta las partes aburridas me gustan contigo: esperar, caminar sin rumbo, quedarnos callados.' },
  { titulo: 'Para el día difícil',         texto: 'No tienes que poder con todo. Yo cargo lo que me toque de esto.' },
  { titulo: 'Tu mano',                     texto: 'Me gusta cuando caminamos y tu mano busca la mía sin avisar.' },
  { titulo: 'Aquella canción',             texto: 'Hay una canción que ya no puedo oír sin acordarme de ti. Sospecho que lo hiciste a propósito.' },
  { titulo: 'Un secreto',                  texto: 'Me da un poco de vergüenza admitirlo, pero a veces ensayo lo que te voy a contar para que me salga bien.' },
  { titulo: 'Lo que no digo',              texto: 'Digo menos de lo que siento. Estos regalos son mi intento de compensarlo.' },
  { titulo: 'Frío',                        texto: 'Diciembre me gusta más desde que lo comparto contigo. Antes era solamente frío.' },
  { titulo: 'Si te preguntas',             texto: 'Si alguna vez te preguntas si vale la pena, la respuesta es sí. La doy sin pensarlo dos veces.' },
  { titulo: 'Pequeñas victorias',          texto: 'Estoy orgulloso de cómo sigues avanzando, incluso en los días en que tú no lo notas.' },
  { titulo: 'Abrir cuando dudes',          texto: 'Eres más capaz de lo que crees. No te lo digo para consolarte, lo digo porque lo he visto.' },
  { titulo: 'Lo que guardo',               texto: 'Guardo tus mensajes más tontos. Los releo más de lo que voy a admitir.' },
  { titulo: 'Nuestro idioma',              texto: 'Tenemos chistes que nadie más entiende. Eso también es una forma de tener casa.' },
  { titulo: 'La estrella',                 texto: 'La estrella de arriba es para ti. Si algún día te sientes perdido o perdida, guíate por esa.' },
  { titulo: 'Mi deseo de año nuevo',       texto: 'El año que viene quiero más de lo mismo: tú, tiempo juntos y menos prisa.' },
  { titulo: 'Una pregunta',                texto: '¿Qué te gustaría que hiciéramos el próximo mes? Yo tengo dos ideas, pero primero quiero oír la tuya.' },
  { titulo: 'El último regalo',            texto: 'No quedan más cajas, pero queda lo que sigue. Gracias por este año.' },
];

// Adornos colgantes dentro del árbol (también se pueden tocar).
// Cámbialos por recuerdos reales cuando quieras.
const ADORNOS = [
  { titulo: 'Un día cualquiera',       texto: 'Hay un día que recuerdo entero y no tenía nada de especial. Eso lo hizo especial.' },
  { titulo: 'La risa que no paraba',   texto: 'Nos reímos tanto que ya ni sabíamos de qué. Me gustaría volver a ese rato.' },
  { titulo: 'Un abrazo largo',         texto: 'De esos que duran más de lo normal y nadie quiere ser el primero en soltar.' },
  { titulo: 'Tarde de lluvia',         texto: 'Nos quedamos adentro mientras llovía. Es de mis recuerdos favoritos y casi no pasó nada.' },
  { titulo: 'El mensaje que dudé',     texto: 'Escribí y borré varias veces antes de mandarlo. Me alegra haberlo mandado.' },
  { titulo: 'Lo que dijimos callados', texto: 'A veces nos entendemos sin hablar. No me acostumbro, y espero no acostumbrarme.' },
  { titulo: 'Una caminata',            texto: 'Caminamos sin destino y llegamos a todas partes. Repetiría ese trayecto sin dudar.' },
  { titulo: 'La foto borrosa',         texto: 'Salió movida y es mi favorita. Se nota que ninguno de los dos estaba posando.' },
];

/* =================================================================
   3. UTILIDADES
================================================================= */
const $ = (sel) => document.querySelector(sel);
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const fase = (t, ini, dur) => clamp((t - ini) / dur, 0, 1);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOutBack = (t) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const rango = (rng, a, b) => a + (b - a) * rng();

function crearRng(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const esMovil = window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) < 600;
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Densidades. Bájalas si en algún móvil se traba.
const CAL = {
  follaje: esMovil ? 0.7 : 1,
  separacionBulbos: esMovil ? 0.26 : 0.19,
  segmentosCable: esMovil ? 1 : 2,
  pixelRatio: Math.min(window.devicePixelRatio || 1, esMovil ? 1.5 : 2),
};

const cargadorTex = new THREE.TextureLoader();
function cargarImagen(url) {
  return new Promise((resolve) => {
    cargadorTex.load(url, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      resolve(t);
    }, undefined, () => resolve(null));
  });
}

/* =================================================================
   4. CIELO (canvas 2D): estrellas, constelaciones y estrellas fugaces
================================================================= */
function crearCielo() {
  const canvas = $('#cielo');
  const ctx = canvas.getContext('2d');
  const rng = crearRng(7);
  let w = 0, h = 0;

  const estrellas = Array.from({ length: esMovil ? 150 : 260 }, () => ({
    x: rng(),
    y: Math.pow(rng(), 1.15) * 0.93,
    r: rango(rng, 0.3, 1.2) * (rng() < 0.08 ? 1.7 : 1),
    a: rango(rng, 0.35, 0.95),
    v: rango(rng, 0.6, 2.4),
    f: rng() * TAU,
    c: rng() < 0.18 ? '255,236,200' : rng() < 0.3 ? '200,220,255' : '255,255,255',
  }));

  // Coordenadas normalizadas (0 a 1). Cada entrada: puntos y pares de índices que se unen.
  const constelaciones = [
    { color: '190,210,255', p: [[0.22, 0.17], [0.255, 0.195], [0.29, 0.2], [0.32, 0.235], [0.385, 0.225], [0.39, 0.285], [0.33, 0.295]],
      l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
    { color: '190,210,255', p: [[0.64, 0.17], [0.67, 0.22], [0.71, 0.18], [0.75, 0.23], [0.78, 0.19]],
      l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
    { color: '190,210,255', p: [[0.04, 0.4], [0.14, 0.41], [0.065, 0.5], [0.09, 0.51], [0.115, 0.52], [0.035, 0.62], [0.15, 0.61]],
      l: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1]] },
  ];

  function puntosCorazon() {
    const cx = 0.85 * w, cy = 0.33 * h, s = Math.min(w, h) * 0.0052, pts = [];
    for (let i = 0; i < 9; i++) {
      const t = (i / 9) * TAU;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      pts.push([cx + x * s, cy + y * s]);
    }
    return pts;
  }

  function medir() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  medir();
  window.addEventListener('resize', () => {
    // En móvil la barra del navegador cambia la altura al hacer scroll; lo ignoramos.
    if (Math.abs(window.innerWidth - w) > 1 || Math.abs(window.innerHeight - h) > 150) medir();
  });

  const fugaces = [];
  let proxima = 1.2;

  // Corazones fugaces: rojo intenso y morado intenso
  const corazonesFugaces = [];
  let proxCorazon = 2;
  let siguienteRojo = true;
  const COLOR_ROJO = '255,20,60', COLOR_MORADO = '178,32,255';

  function nuevoCorazonFugaz(rojo) {
    const desdeIzq = Math.random() < 0.55;
    const ang = desdeIzq ? rango(Math.random, 0.2, 0.65) : Math.PI - rango(Math.random, 0.2, 0.65);
    const vel = rango(Math.random, 230, 420);
    corazonesFugaces.push({
      x: desdeIzq ? rango(Math.random, -0.05, 0.55) * w : rango(Math.random, 0.45, 1.05) * w,
      y: rango(Math.random, -0.04, 0.35) * h,
      vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel,
      largo: rango(Math.random, 120, 210),
      vida: rango(Math.random, 2.4, 3.6),
      t: 0,
      tam: esMovil ? rango(Math.random, 6, 9) : rango(Math.random, 8, 12),
      color: rojo ? COLOR_ROJO : COLOR_MORADO,
    });
  }

  function nuevaFugaz() {
    const desdeIzq = Math.random() < 0.65;
    const ang = desdeIzq ? rango(Math.random, 0.15, 0.8) : Math.PI - rango(Math.random, 0.15, 0.8);
    const vel = rango(Math.random, 550, 1300);
    fugaces.push({
      x: desdeIzq ? rango(Math.random, -0.05, 0.7) * w : rango(Math.random, 0.3, 1.05) * w,
      y: rango(Math.random, -0.05, 0.45) * h,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel,
      largo: rango(Math.random, 90, 240),
      vida: rango(Math.random, 0.55, 1.2),
      t: 0,
      grosor: rango(Math.random, 1, 2.2),
      tono: Math.random() < 0.7 ? '255,255,255' : '190,215,255',
    });
  }

  function dibujarConstelacion(pts, lineas, color, t, semilla) {
    const pulso = 0.5 + 0.5 * Math.sin(t * 0.5 + semilla);
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = `rgba(${color},${0.1 + 0.07 * pulso})`;
    ctx.beginPath();
    for (const [a, b] of lineas) {
      ctx.moveTo(pts[a][0], pts[a][1]);
      ctx.lineTo(pts[b][0], pts[b][1]);
    }
    ctx.stroke();
    pts.forEach((p, i) => {
      const tw = 0.7 + 0.3 * Math.sin(t * 1.4 + i * 1.7 + semilla);
      ctx.fillStyle = `rgba(${color},${0.12 * tw})`;
      ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, TAU); ctx.fill();
      ctx.fillStyle = `rgba(255,255,255,${0.85 * tw})`;
      ctx.beginPath(); ctx.arc(p[0], p[1], 1.5, 0, TAU); ctx.fill();
    });
  }

  function dibujar(dt, t) {
    ctx.clearRect(0, 0, w, h);

    for (const e of estrellas) {
      const tw = 0.6 + 0.4 * Math.sin(t * e.v + e.f);
      ctx.fillStyle = `rgba(${e.c},${e.a * tw})`;
      if (e.r < 0.9) ctx.fillRect(e.x * w, e.y * h, e.r * 1.6, e.r * 1.6);
      else { ctx.beginPath(); ctx.arc(e.x * w, e.y * h, e.r, 0, TAU); ctx.fill(); }
    }

    constelaciones.forEach((c, i) => {
      const pts = c.p.map(([x, y]) => [x * w, y * h]);
      dibujarConstelacion(pts, c.l, c.color, t, i * 2.1);
    });
    const corazon = puntosCorazon();
    const lineasCorazon = corazon.map((_, i) => [i, (i + 1) % corazon.length]);
    dibujarConstelacion(corazon, lineasCorazon, '255,190,210', t, 5);

    proxima -= dt;
    if (proxima <= 0) {
      nuevaFugaz();
      if (Math.random() < 0.25) nuevaFugaz();
      proxima = reducirMovimiento ? rango(Math.random, 4, 9) : rango(Math.random, 1.1, 3.6);
    }
    for (let i = fugaces.length - 1; i >= 0; i--) {
      const f = fugaces[i];
      f.t += dt; f.x += f.vx * dt; f.y += f.vy * dt;
      const p = f.t / f.vida;
      if (p >= 1 || f.x < -320 || f.x > w + 320 || f.y > h + 320) { fugaces.splice(i, 1); continue; }
      const alfa = Math.sin(Math.PI * p);
      const mag = Math.hypot(f.vx, f.vy);
      const ux = f.vx / mag, uy = f.vy / mag;
      const L = f.largo * (0.4 + 0.6 * Math.min(1, p * 3));
      const tx = f.x - ux * L, ty = f.y - uy * L;
      const g = ctx.createLinearGradient(f.x, f.y, tx, ty);
      g.addColorStop(0, `rgba(${f.tono},${alfa})`);
      g.addColorStop(1, `rgba(${f.tono},0)`);
      ctx.strokeStyle = g; ctx.lineWidth = f.grosor; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${alfa})`;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.grosor * 0.9, 0, TAU); ctx.fill();
    }

    // Corazones fugaces
    proxCorazon -= dt;
    if (proxCorazon <= 0) {
      nuevoCorazonFugaz(siguienteRojo);
      if (Math.random() < 0.3) nuevoCorazonFugaz(!siguienteRojo);
      siguienteRojo = !siguienteRojo;
      proxCorazon = reducirMovimiento ? rango(Math.random, 6, 11) : rango(Math.random, 2.2, 5.5);
    }
    for (let i = corazonesFugaces.length - 1; i >= 0; i--) {
      const c = corazonesFugaces[i];
      c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt;
      const p = c.t / c.vida;
      if (p >= 1 || c.x < -200 || c.x > w + 200 || c.y > h + 200) { corazonesFugaces.splice(i, 1); continue; }
      const alfa = Math.min(1, p * 6, (1 - p) * 3);
      const mag = Math.hypot(c.vx, c.vy), ux = c.vx / mag, uy = c.vy / mag;
      const tx = c.x - ux * c.largo, ty = c.y - uy * c.largo;
      const g = ctx.createLinearGradient(c.x, c.y, tx, ty);
      g.addColorStop(0, `rgba(${c.color},${0.85 * alfa})`);
      g.addColorStop(1, `rgba(${c.color},0)`);
      ctx.strokeStyle = g; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(tx, ty); ctx.stroke();
      for (let k = 1; k <= 4; k++) { // corazoncitos en la estela
        const q = k / 5;
        ctx.fillStyle = `rgba(${c.color},${0.55 * alfa * (1 - q)})`;
        trazoCorazon(ctx, c.x - ux * c.largo * q, c.y - uy * c.largo * q, c.tam * 0.42 * (1 - q * 0.5));
        ctx.fill();
      }
      ctx.save();
      ctx.shadowColor = `rgba(${c.color},1)`; ctx.shadowBlur = esMovil ? 10 : 18;
      ctx.fillStyle = `rgba(${c.color},${alfa})`;
      trazoCorazon(ctx, c.x, c.y, c.tam); ctx.fill();
      ctx.restore();
      ctx.fillStyle = `rgba(255,255,255,${0.35 * alfa})`;
      ctx.beginPath(); ctx.arc(c.x - c.tam * 0.35, c.y - c.tam * 0.3, c.tam * 0.18, 0, TAU); ctx.fill();
    }
  }

  return { dibujar };
}

/* =================================================================
   5. TEXTURAS GENERADAS (sin archivos externos)
================================================================= */
function lienzoTextura(ancho, alto) {
  const c = document.createElement('canvas');
  c.width = ancho; c.height = alto;
  return [c, c.getContext('2d')];
}
function aTextura(canvas, srgb = true) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function texturaRadial(tam, paradas) {
  const [c, g] = lienzoTextura(tam, tam);
  const gr = g.createRadialGradient(tam / 2, tam / 2, 0, tam / 2, tam / 2, tam / 2);
  paradas.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr; g.fillRect(0, 0, tam, tam);
  return aTextura(c);
}
function trazoCorazon(g, cx, cy, s) {
  g.beginPath();
  g.moveTo(cx, cy + 0.9 * s);
  g.bezierCurveTo(cx - 1.05 * s, cy + 0.2 * s, cx - 0.95 * s, cy - 0.8 * s, cx - 0.4 * s, cy - 0.8 * s);
  g.bezierCurveTo(cx - 0.15 * s, cy - 0.8 * s, cx, cy - 0.62 * s, cx, cy - 0.45 * s);
  g.bezierCurveTo(cx, cy - 0.62 * s, cx + 0.15 * s, cy - 0.8 * s, cx + 0.4 * s, cy - 0.8 * s);
  g.bezierCurveTo(cx + 0.95 * s, cy - 0.8 * s, cx + 1.05 * s, cy + 0.2 * s, cx, cy + 0.9 * s);
  g.closePath();
}
function texturaCorazon() {
  const [c, g] = lienzoTextura(64, 64);
  g.shadowColor = 'rgba(255,130,170,0.95)'; g.shadowBlur = 8;
  g.fillStyle = '#ff8fb0';
  trazoCorazon(g, 32, 32, 22); g.fill();
  return aTextura(c);
}
function texturaCorteza() {
  const rng = crearRng(31);
  const [c, g] = lienzoTextura(128, 256);
  g.fillStyle = '#4b3623'; g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 280; i++) {
    g.fillStyle = rng() < 0.55 ? `rgba(20,12,6,${rango(rng, 0.15, 0.4)})` : `rgba(160,122,84,${rango(rng, 0.08, 0.2)})`;
    g.fillRect(rng() * 128, rng() * 256, rango(rng, 1, 3.5), rango(rng, 20, 90));
  }
  const t = aTextura(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 4);
  return t;
}
// Patrones en escala de grises: se multiplican por el color del papel.
function texturaPapel(tipo) {
  const rng = crearRng(tipo.length * 97);
  const [c, g] = lienzoTextura(256, 256);
  g.fillStyle = tipo === 'liso' ? '#f0f0f0' : '#dcdcdc';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#ffffff';
  if (tipo === 'liso') {
    for (let i = 0; i < 900; i++) {
      g.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.07)';
      g.fillRect(rng() * 256, rng() * 256, 2, 2);
    }
  } else if (tipo === 'puntos') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      g.beginPath(); g.arc(32 + x * 64 + (y % 2 ? 32 : 0), 32 + y * 64, 7, 0, TAU); g.fill();
    }
  } else if (tipo === 'rayas') {
    g.lineWidth = 14;
    for (let k = -256; k < 512; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 256, 256); g.stroke(); }
  } else if (tipo === 'copos') {
    g.lineWidth = 3; g.lineCap = 'round';
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const cx = 32 + x * 64, cy = 32 + y * 64;
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI) / 3;
        g.beginPath(); g.moveTo(cx - Math.cos(a) * 13, cy - Math.sin(a) * 13); g.lineTo(cx + Math.cos(a) * 13, cy + Math.sin(a) * 13); g.stroke();
      }
    }
  } else if (tipo === 'corazones') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      trazoCorazon(g, 32 + x * 64 + (y % 2 ? 20 : 0), 34 + y * 64, 10); g.fill();
    }
  }
  return aTextura(c);
}

/* =================================================================
   6. ESCENA BASE (renderer, cámara, luces)
================================================================= */
const lienzo = $('#lienzo');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  $('#ayuda').textContent = 'Tu navegador no pudo iniciar el modo 3D. Prueba con otro navegador.';
  $('#ayuda').classList.add('visible');
  crearCielo();
  throw e;
}
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.setPixelRatio(CAL.pixelRatio);
lienzo.appendChild(renderer.domElement);
const canvas3D = renderer.domElement;

const escena = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
escena.environmentIntensity = 0.35;

const camara = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
const OBJETIVO = new THREE.Vector3(0, 3.6, 0);
let distancia = 14;
let elevacion = 0.26;
let radioEscena = 3.9; // se actualiza al colocar los regalos

// Luz de luna y relleno frío (fíjalos aquí si quieres más o menos brillo)
escena.add(new THREE.HemisphereLight(0x86a2dc, 0x1a2236, 2.2));
const luna = new THREE.DirectionalLight(0xbcd0ff, 3.4);
luna.position.set(-6, 9, 5);
escena.add(luna);
const relleno = new THREE.DirectionalLight(0x7090e0, 1.3);
relleno.position.set(5, 3, -6);
escena.add(relleno);

// Luces cálidas que salen de adentro del árbol
const lucesCalidas = [
  { luz: new THREE.PointLight(0xffb56e, 18, 7, 2), y: 0.9, base: 18 },
  { luz: new THREE.PointLight(0xffb56e, 20, 6, 2), y: 2.3, base: 20 },
  { luz: new THREE.PointLight(0xffc27d, 16, 5, 2), y: 3.8, base: 16 },
  { luz: new THREE.PointLight(0xffc27d, 9, 4, 2),  y: 5.2, base: 9 },
];
lucesCalidas.forEach((l) => { l.luz.position.set(0, l.y, 0); l.luz.intensity = 0; escena.add(l.luz); });

const arbol = new THREE.Group(); // todo lo que gira
escena.add(arbol);

/* =================================================================
   7. ÁRBOL: base, tronco, follaje, adornos
================================================================= */
const Y0 = 1.0;          // altura del primer nivel de ramas
const Y1 = 5.55;         // altura del último nivel
const RMAX = 2.25;       // radio de las ramas más bajas
const NIVELES = 15;
const ALTO_TRONCO = 6.0;
const Y_ESTRELLA = 6.32;
const UP = new THREE.Vector3(0, 1, 0);

const radioEnvolvente = (y) => {
  const t = clamp((y - Y0) / (Y1 - Y0), 0, 1);
  return RMAX * Math.pow(1 - t, 0.92) + 0.16;
};

const texBrillo = texturaRadial(64, [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]);

function construirBase() {
  const nieve = new THREE.Mesh(
    new THREE.CircleGeometry(9, 48),
    new THREE.MeshBasicMaterial({
      map: texturaRadial(256, [[0, 'rgba(214,226,248,0.95)'], [0.5, 'rgba(160,182,222,0.6)'], [1, 'rgba(120,150,205,0)']]),
      color: 0x8c9cc0, transparent: true, depthWrite: false,
    })
  );
  nieve.rotation.x = -Math.PI / 2; nieve.position.y = -0.01;
  arbol.add(nieve);

  const falda = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 3.95, 0.05, 72), new THREE.MeshStandardMaterial({ color: 0x7a1f2b, roughness: 0.95 }));
  falda.position.y = 0.025;
  const borde = new THREE.Mesh(new THREE.TorusGeometry(3.92, 0.028, 6, 96), new THREE.MeshStandardMaterial({ color: 0xd9b45a, metalness: 0.8, roughness: 0.35 }));
  borde.rotation.x = Math.PI / 2; borde.position.y = 0.045;
  const soporte = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.68, 0.22, 24), new THREE.MeshStandardMaterial({ color: 0x5a1a1f, metalness: 0.5, roughness: 0.45 }));
  soporte.position.y = 0.15;
  arbol.add(falda, borde, soporte);

  // Para aparecer, estos materiales suben desde negro hasta su color
  const apar = [falda, borde, soporte].map((m) => ({ mat: m.material, color: m.material.color.clone() }));

  const tronco = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.27, ALTO_TRONCO, 16, 8).translate(0, ALTO_TRONCO / 2, 0),
    new THREE.MeshStandardMaterial({ map: texturaCorteza(), bumpMap: texturaCorteza(), bumpScale: 2, roughness: 1 })
  );
  tronco.scale.y = 0.0001;
  arbol.add(tronco);

  return { tronco, apar, soporte };
}

function crearGeometriaTufo() {
  // Un manojo de agujas: tres conos finos abiertos en abanico
  const base = () => new THREE.CylinderGeometry(0, 0.16, 1, 4, 1, true).translate(0, 0.5, 0);
  const a = base();
  const b = base().scale(1, 0.85, 1).rotateZ(0.55);
  const c = base().scale(1, 0.92, 1).rotateX(-0.55);
  [a, b, c].forEach((g) => {
    const pos = g.attributes.position, col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const y = clamp(pos.getY(i), 0, 1.2), s = 0.55 + 0.45 * y;
      col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = s;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  });
  return mergeGeometries([a, b, c]);
}

function construirFollaje() {
  const rng = crearRng(99);
  const geoTufo = crearGeometriaTufo();
  const geoRama = new THREE.CylinderGeometry(0.55, 1, 1, 5, 1).translate(0, 0.5, 0);
  const geoBola = new THREE.SphereGeometry(1, 14, 10);
  const matTufo = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0 });
  const matRama = new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 1 });
  const matBola = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9, roughness: 0.2 });
  const paleta = [0xe0b050, 0xa4182a, 0xe9d7b0, 0xf2efe8, 0x26356b, 0xd98aa0, 0xbfc7d1, 0x1f6b4f].map((h) => new THREE.Color(h));
  const colorAdorno = [0xc8203a, 0xe6b84f, 0xe58aa6, 0x3e63c9, 0xf0ece0, 0x2d9a73, 0xb04ad0, 0xd9772e];

  const puntoRama = (r, s, out) => out.set(Math.cos(r.a) * r.len * s, r.len * (r.upk * s - 0.26 * s * s) + r.dy * s, Math.sin(r.a) * r.len * s);
  const tangenteRama = (r, s, out) => out.set(Math.cos(r.a) * r.len, r.len * (r.upk - 0.52 * s) + r.dy, Math.sin(r.a) * r.len).normalize();

  // Reparte los adornos clicables entre niveles
  const adornosPorNivel = {};
  ADORNOS.forEach((_, k) => {
    const nivel = Math.round(lerp(1, NIVELES - 3, (k + 0.5) / ADORNOS.length));
    (adornosPorNivel[nivel] = adornosPorNivel[nivel] || []).push(k);
  });

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), P2 = new THREE.Vector3();
  const T = new THREE.Vector3(), S = new THREE.Vector3(), D = new THREE.Vector3(), SC = new THREE.Vector3(), C = new THREE.Color();

  const niveles = [];
  const adornosClic = []; // { idx, mesh, hit, pos }

  for (let i = 0; i < NIVELES; i++) {
    const t = i / (NIVELES - 1);
    const yN = lerp(Y0, Y1, t);
    const R = RMAX * Math.pow(1 - t, 0.92) + 0.16;
    const n = Math.round(lerp(15, 6, t));
    const upk = 0.1 + 0.42 * t;

    const grupo = new THREE.Group();
    grupo.position.y = yN;
    grupo.scale.setScalar(0.0001);
    arbol.add(grupo);

    const ramas = [], matRamas = [], matTufos = [], colTufos = [];

    for (let k = 0; k < n; k++) {
      const r = {
        a: (k / n) * TAU + i * 0.83 + rango(rng, -0.22, 0.22),
        len: R * rango(rng, 0.9, 1.06),
        upk,
        dy: rango(rng, -0.06, 0.06),
      };
      ramas.push(r);

      for (let j = 0; j < 3; j++) {
        const s0 = j / 3, s1 = (j + 1) / 3;
        puntoRama(r, s0, P); puntoRama(r, s1, P2);
        D.copy(P2).sub(P);
        const largo = D.length();
        Q.setFromUnitVectors(UP, D.normalize());
        const rad = lerp(0.06 * (1.25 - 0.5 * t), 0.012, s0);
        matRamas.push(new THREE.Matrix4().compose(P.clone(), Q.clone(), new THREE.Vector3(rad, largo, rad)));
      }

      const m = Math.max(4, Math.ceil(r.len * 11 * CAL.follaje));
      for (let j = 0; j < m; j++) {
        const s = lerp(0.28, 1, (j + rng() * 0.9) / m);
        puntoRama(r, s, P);
        tangenteRama(r, s, T);
        S.set(-Math.sin(r.a), 0, Math.cos(r.a));
        for (let q = 0; q < 3; q++) {
          D.copy(T).multiplyScalar(0.7).addScaledVector(S, (rng() * 2 - 1) * 0.95);
          D.y += rango(rng, -0.55, 0.6);
          D.normalize();
          Q.setFromUnitVectors(UP, D);
          const sc = lerp(0.62, 0.4, s) * rango(rng, 0.85, 1.18) * (0.92 + 0.3 * (1 - t));
          P2.set(P.x + rango(rng, -0.05, 0.05), P.y + rango(rng, -0.05, 0.05), P.z + rango(rng, -0.05, 0.05));
          matTufos.push(new THREE.Matrix4().compose(P2.clone(), Q.clone(), SC.set(sc, sc, sc).clone()));
          if (D.y > 0.3 && rng() < 0.07) C.setRGB(0.6, 0.67, 0.76, THREE.SRGBColorSpace); // escarcha
          else C.setHSL(rango(rng, 0.36, 0.42), rango(rng, 0.45, 0.65), rango(rng, 0.12, 0.23) * (0.5 + 0.5 * s), THREE.SRGBColorSpace);
          colTufos.push(C.clone());
        }
      }
    }

    // El último nivel remata con la guía vertical
    if (i === NIVELES - 1) {
      for (let k = 0; k < Math.round(26 * CAL.follaje); k++) {
        const y = rng() * 0.55;
        D.set(rango(rng, -0.35, 0.35), 1, rango(rng, -0.35, 0.35)).normalize();
        Q.setFromUnitVectors(UP, D);
        const sc = rango(rng, 0.3, 0.5) * (1 - y * 0.5);
        matTufos.push(new THREE.Matrix4().compose(new THREE.Vector3(rango(rng, -0.06, 0.06), y, rango(rng, -0.06, 0.06)), Q.clone(), new THREE.Vector3(sc, sc, sc)));
        colTufos.push(new THREE.Color().setHSL(rango(rng, 0.37, 0.41), 0.55, rango(rng, 0.16, 0.25), THREE.SRGBColorSpace));
      }
    }

    const imRamas = new THREE.InstancedMesh(geoRama, matRama, matRamas.length);
    matRamas.forEach((mm, k) => imRamas.setMatrixAt(k, mm));
    const imTufos = new THREE.InstancedMesh(geoTufo, matTufo, matTufos.length);
    matTufos.forEach((mm, k) => { imTufos.setMatrixAt(k, mm); imTufos.setColorAt(k, colTufos[k]); });
    grupo.add(imRamas, imTufos);

    // Bolas decorativas colgando de las puntas
    const nb = Math.max(2, Math.round(lerp(7, 2, t)));
    const imBolas = new THREE.InstancedMesh(geoBola, matBola, nb);
    for (let k = 0; k < nb; k++) {
      const r = ramas[Math.floor(rng() * ramas.length)];
      puntoRama(r, rango(rng, 0.55, 0.95), P);
      const rad = rango(rng, 0.075, 0.12) * (1.1 - 0.3 * t);
      M.compose(P2.set(P.x, P.y - 0.1, P.z).clone(), Q.identity(), SC.set(rad, rad, rad).clone());
      imBolas.setMatrixAt(k, M);
      imBolas.setColorAt(k, paleta[Math.floor(rng() * paleta.length)]);
    }
    grupo.add(imBolas);

    // Adornos clicables de este nivel
    (adornosPorNivel[i] || []).forEach((idx) => {
      const r = ramas[(idx * 3) % ramas.length];
      puntoRama(r, 0.84, P);
      const radio = 0.15;
      const bola = new THREE.Mesh(
        new THREE.SphereGeometry(radio, 20, 14),
        new THREE.MeshStandardMaterial({ color: colorAdorno[idx % colorAdorno.length], metalness: 0.85, roughness: 0.12 })
      );
      const tapa = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.05, 0.06, 10),
        new THREE.MeshStandardMaterial({ color: 0xd9b45a, metalness: 0.9, roughness: 0.3 })
      );
      tapa.position.y = radio + 0.02;
      const hilo = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.006, 0.2, 4).translate(0, 0.1, 0),
        new THREE.MeshBasicMaterial({ color: 0xd9b45a })
      );
      hilo.position.y = radio + 0.05;
      const ancla = new THREE.Group();
      ancla.position.set(P.x, P.y - 0.2, P.z);
      const hit = new THREE.Mesh(new THREE.SphereGeometry(radio * 2.1, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
      ancla.add(bola, tapa, hilo, hit);
      grupo.add(ancla);
      adornosClic.push({ idx, hit, pos: new THREE.Vector3(P.x, yN + P.y - 0.2 + 0.36, P.z) });
    });

    niveles.push(grupo);
  }
  return { niveles, adornosClic };
}

/* =================================================================
   8. LUCES: guirnaldas con bombillos que parpadean
================================================================= */
const COLORES_BULBO = [
  [0.45, 0xffe0a0], [0.75, 0xffc15e], [0.87, 0xff9d4a], [0.95, 0xffb3c0], [1, 0xff7e6b],
];

function construirGuirnaldas() {
  const rng = crearRng(555);
  const defs = [
    { vueltas: 7.2, fase: 0,   y0: 1.05, y1: 5.5, r: 0.93 },
    { vueltas: 5.4, fase: 2.2, y0: 1.3,  y1: 5.3, r: 0.9 },
  ];
  const matCable = new THREE.MeshStandardMaterial({ color: 0x0b1c12, roughness: 0.7 });
  const cables = [];
  const bulbos = [];

  for (const d of defs) {
    const N = Math.round(d.vueltas * 80);
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const ang = d.fase + u * d.vueltas * TAU;
      const y = lerp(d.y0, d.y1, u) - 0.12 * Math.abs(Math.sin(ang * 1.5));
      const r = radioEnvolvente(y) * d.r + 0.04;
      pts.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
    }
    let acum = 0;
    for (let i = 1; i < pts.length; i++) {
      acum += pts[i].distanceTo(pts[i - 1]);
      if (acum >= CAL.separacionBulbos) {
        acum = 0;
        const x = rng();
        const hex = COLORES_BULBO.find(([p]) => x <= p)[1];
        bulbos.push({ pos: pts[i].clone(), y: pts[i].y, color: new THREE.Color(hex) });
      }
    }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N * CAL.segmentosCable, 0.012, 3, false);
    const malla = new THREE.Mesh(geo, matCable);
    malla.userData.indices = geo.index.count;
    arbol.add(malla);
    cables.push(malla);
  }

  bulbos.sort((a, b) => a.y - b.y); // así se encienden de abajo hacia arriba

  const G = 5;
  const velocidades = [1.3, 2.1, 0.9, 1.7, 2.6];
  const geoBulbo = new THREE.SphereGeometry(0.03, 8, 6);
  const grupos = [];
  for (let g = 0; g < G; g++) {
    const items = bulbos.filter((_, k) => k % G === g);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const im = new THREE.InstancedMesh(geoBulbo, mat, items.length);
    const pos = new Float32Array(items.length * 3), col = new Float32Array(items.length * 3);
    const M = new THREE.Matrix4();
    items.forEach((it, k) => {
      M.makeTranslation(it.pos.x, it.pos.y, it.pos.z);
      im.setMatrixAt(k, M);
      im.setColorAt(k, it.color);
      pos.set([it.pos.x, it.pos.y, it.pos.z], k * 3);
      col.set([it.color.r, it.color.g, it.color.b], k * 3);
    });
    const geoP = new THREE.BufferGeometry();
    geoP.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geoP.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const puntos = new THREE.Points(geoP, new THREE.PointsMaterial({
      size: 0.3, map: texBrillo, vertexColors: true, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, sizeAttenuation: true,
    }));
    im.frustumCulled = false; puntos.frustumCulled = false;
    im.count = 0; geoP.setDrawRange(0, 0);
    arbol.add(im, puntos);
    grupos.push({ im, puntos, mat, total: items.length, vel: velocidades[g], fase: g * 1.3 });
  }

  function mostrar(frac) {
    for (const g of grupos) {
      const n = Math.floor(frac * g.total);
      g.im.count = n;
      g.puntos.geometry.setDrawRange(0, n);
    }
    for (const c of cables) {
      c.geometry.setDrawRange(0, Math.floor((frac * c.userData.indices) / 3) * 3);
    }
  }
  function parpadear(t) {
    for (const g of grupos) {
      const b = 0.5 + 0.5 * Math.sin(t * g.vel + g.fase);
      const v = 0.35 + 0.65 * Math.pow(b, 1.4);
      g.mat.color.setScalar(0.45 + 0.7 * v);
      g.puntos.material.opacity = (0.25 + 0.75 * v) * 0.85;
    }
  }
  mostrar(0);
  return { mostrar, parpadear };
}

/* =================================================================
   9. ESTRELLA
================================================================= */
function construirEstrella() {
  const forma = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 0.36 : 0.15;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) forma.moveTo(x, y); else forma.lineTo(x, y);
  }
  forma.closePath();
  const geo = new THREE.ExtrudeGeometry(forma, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2 });
  geo.center();
  const malla = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xffcc55, metalness: 0.85, roughness: 0.28, emissive: 0xff9c1f, emissiveIntensity: 0.55 }));

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBrillo, color: 0xffc766, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  halo.scale.setScalar(1.9);

  const luz = new THREE.PointLight(0xffc873, 0, 5, 2);

  // Destellos que salen al aparecer
  const N = 48;
  const pos = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  const rng = crearRng(2);
  for (let i = 0; i < N; i++) {
    const a = rng() * TAU, b = Math.acos(2 * rng() - 1), v = rango(rng, 1.2, 2.6);
    vel.set([Math.sin(b) * Math.cos(a) * v, Math.sin(b) * Math.sin(a) * v, Math.cos(b) * v], i * 3);
  }
  const geoD = new THREE.BufferGeometry();
  geoD.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const destellos = new THREE.Points(geoD, new THREE.PointsMaterial({
    size: 0.14, map: texBrillo, color: 0xffd98a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  destellos.frustumCulled = false;

  const grupo = new THREE.Group();
  grupo.position.y = Y_ESTRELLA;
  grupo.scale.setScalar(0.0001);
  grupo.add(malla, halo, luz, destellos);
  arbol.add(grupo);

  let t0 = -1;
  return {
    grupo, luz, halo,
    iniciar(tb) { if (t0 < 0) t0 = tb; },
    reiniciar() { t0 = -1; destellos.material.opacity = 0; },
    actualizar(tb) {
      if (t0 < 0) return;
      const e = tb - t0;
      if (e > 1.6) { destellos.material.opacity = 0; return; }
      for (let i = 0; i < N; i++) {
        const k = e * (1 - 0.3 * e);
        pos[i * 3] = vel[i * 3] * k; pos[i * 3 + 1] = vel[i * 3 + 1] * k; pos[i * 3 + 2] = vel[i * 3 + 2] * k;
      }
      geoD.attributes.position.needsUpdate = true;
      destellos.material.opacity = 1 - e / 1.6;
    },
  };
}

/* =================================================================
   10. REGALOS
================================================================= */
const COMBOS_REGALO = [
  [0xa3192a, 0xd9b45a], [0x1e5a3c, 0xb0202e], [0xf3ecdf, 0xb0202e], [0x203a6e, 0xc9ced6], [0x7b1e3b, 0xd9b45a],
  [0xe7b5c2, 0xffffff], [0x14604f, 0xd9b45a], [0xb98a5a, 0x7a1f2b], [0xd9b45a, 0xf5efe2], [0xc7d2e8, 0x203a6e],
];

function disponerRegalos(n, rng) {
  const medidas = [];
  for (let i = 0; i < n; i++) {
    const grande = rng() < 0.22;
    medidas.push({
      w: grande ? rango(rng, 0.58, 0.74) : rango(rng, 0.34, 0.56),
      d: grande ? rango(rng, 0.54, 0.72) : rango(rng, 0.34, 0.56),
      h: grande ? rango(rng, 0.42, 0.62) : rango(rng, 0.28, 0.5),
    });
  }
  medidas.sort((a, b) => b.w * b.d - a.w * a.d);
  const rMin = 1.6, rMax = 3.05 + Math.max(0, n - 32) * 0.04;
  const puestos = [];
  for (const m of medidas) {
    let ok = false, intentos = 0, escala = 1, x = 0, z = 0, rad = 0;
    while (!ok && intentos < 600) {
      intentos++;
      if (intentos % 150 === 0) escala *= 0.9;
      const r = Math.sqrt(rango(rng, rMin * rMin, rMax * rMax));
      const a = rng() * TAU;
      x = Math.cos(a) * r; z = Math.sin(a) * r;
      rad = 0.5 * Math.hypot(m.w, m.d) * escala;
      ok = puestos.every((p) => Math.hypot(p.x - x, p.z - z) > p.rad + rad + 0.04);
    }
    if (!ok) { const a = rng() * TAU; x = Math.cos(a) * (rMax + 0.35); z = Math.sin(a) * (rMax + 0.35); }
    puestos.push({ x, z, rad, w: m.w * escala, d: m.d * escala, h: m.h * escala, giro: rng() * TAU });
  }
  for (let i = puestos.length - 1; i > 0; i--) { // mezcla para que el tamaño no siga el orden de los mensajes
    const j = Math.floor(rng() * (i + 1));
    [puestos[i], puestos[j]] = [puestos[j], puestos[i]];
  }
  return puestos;
}

function crearGeometriaCinta(w, h, d) {
  const rw = Math.max(0.045, Math.min(w, d) * 0.17), e = 0.012;
  const partes = [
    new THREE.BoxGeometry(w + e, h + e, rw).translate(0, h / 2, 0),
    new THREE.BoxGeometry(rw, h + e * 1.8, d + e * 1.8).translate(0, h / 2, 0),
  ];
  const bs = Math.min(w, d) * 0.3, rl = bs * 0.55;
  for (let k = 0; k < 4; k++) {
    const lazo = new THREE.TorusGeometry(rl, bs * 0.15, 6, 14);
    lazo.translate(rl * 0.9, rl * 0.8, 0);
    lazo.rotateY((k * Math.PI) / 2 + 0.4);
    lazo.translate(0, h, 0);
    partes.push(lazo);
  }
  partes.push(new THREE.SphereGeometry(bs * 0.28, 8, 6).translate(0, h + bs * 0.12, 0));
  return { geo: mergeGeometries(partes), bs };
}

function construirRegalos(n) {
  const rng = crearRng(1234);
  const puestos = disponerRegalos(n, rng);
  const tipos = ['liso', 'puntos', 'rayas', 'copos', 'corazones'];
  const patrones = tipos.map(texturaPapel);
  const texSombra = texturaRadial(64, [[0, 'rgba(0,0,0,0.75)'], [0.6, 'rgba(0,0,0,0.35)'], [1, 'rgba(0,0,0,0)']]);

  const grupos = [], hits = [], indicadores = [], sombras = [], matsPapel = [];
  let radioMax = 0;

  puestos.forEach((p, i) => {
    const [cPapel, cCinta] = COMBOS_REGALO[Math.floor(rng() * COMBOS_REGALO.length)];
    const matPapel = new THREE.MeshStandardMaterial({ color: cPapel, map: patrones[Math.floor(rng() * patrones.length)], roughness: 0.55 });
    matsPapel.push(matPapel);
    const papel = new THREE.Mesh(
      new RoundedBoxGeometry(p.w, p.h, p.d, 2, Math.min(0.03, Math.min(p.w, p.h, p.d) * 0.12)).translate(0, p.h / 2, 0),
      matPapel
    );
    const { geo, bs } = crearGeometriaCinta(p.w, p.h, p.d);
    const dorada = cCinta === 0xd9b45a;
    const cinta = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      color: cCinta, roughness: dorada ? 0.3 : 0.38, metalness: dorada ? 0.7 : 0.15,
    }));
    const alto = p.h + Math.min(p.w, p.d) * 0.5 + 0.25;
    const hit = new THREE.Mesh(new THREE.BoxGeometry(p.w + 0.16, alto, p.d + 0.16).translate(0, alto / 2, 0), new THREE.MeshBasicMaterial({ visible: false }));

    const g = new THREE.Group();
    g.position.set(p.x, 0.05, p.z);
    g.rotation.y = p.giro;
    g.scale.setScalar(0.0001);
    g.add(papel, cinta, hit);
    arbol.add(g);

    grupos.push({ g, y: 0.05 });
    hits.push(hit);
    indicadores.push(new THREE.Vector3(p.x, 0.05 + p.h + bs * 1.6 + 0.3, p.z));
    radioMax = Math.max(radioMax, Math.hypot(p.x, p.z) + p.rad);

    const sombra = new THREE.PlaneGeometry(p.w * 1.7 + 0.15, p.d * 1.7 + 0.15).rotateX(-Math.PI / 2).rotateY(p.giro).translate(p.x, 0.056, p.z);
    sombras.push(sombra);
  });

  const mallaSombras = new THREE.Mesh(
    mergeGeometries(sombras),
    new THREE.MeshBasicMaterial({ map: texSombra, transparent: true, depthWrite: false, opacity: 0 })
  );
  mallaSombras.renderOrder = 2;
  arbol.add(mallaSombras);

  return { grupos, hits, indicadores, radioMax, mallaSombras, matsPapel };
}

/* =================================================================
   11. ARMADO DE TODO
================================================================= */
const base = construirBase();
const follaje = construirFollaje();
const guirnaldas = construirGuirnaldas();
const estrella = construirEstrella();
const regalos = construirRegalos(REGALOS.length);
radioEscena = Math.max(regalos.radioMax, 3.2) + 0.65;

if (CONFIG.imagenesExternas) {
  cargarImagen(IMAGENES.corteza).then((t) => {
    if (!t) return;
    t.repeat.set(2, 3);
    base.tronco.material.map = t; base.tronco.material.bumpMap = t; base.tronco.material.needsUpdate = true;
  });
  cargarImagen(IMAGENES.falda).then((t) => {
    if (!t) return;
    t.repeat.set(3, 3);
    base.apar[0].mat.map = t; base.apar[0].color.setHex(0xffffff); base.apar[0].mat.needsUpdate = true;
  });
  Promise.all(IMAGENES.papeles.map(cargarImagen)).then((lista) => {
    const ok = lista.filter(Boolean);
    if (!ok.length) return;
    regalos.matsPapel.forEach((m, k) => {
      if (k % 3 === 2) return; // deja un tercio con el papel generado
      m.map = ok[k % ok.length]; m.color.setHex(0xffffff); m.needsUpdate = true;
    });
  });
  $('#portada').style.setProperty('--img-portada', `url("${IMAGENES.portada}")`);
}

/* Elementos que se pueden abrir: regalos primero, adornos después */
const CLAVE = 'arbol-recuerdos-abiertos-v1';
const elementos = [];
REGALOS.forEach((m, i) => elementos.push({
  tipo: 'regalo', idx: i, titulo: m.titulo, texto: m.texto, pos: regalos.indicadores[i], abierto: false,
  grupo: regalos.grupos[i], hit: regalos.hits[i],
}));
follaje.adornosClic.forEach((a) => elementos.push({
  tipo: 'adorno', idx: a.idx, titulo: ADORNOS[a.idx].titulo, texto: ADORNOS[a.idx].texto, pos: a.pos, abierto: false,
  grupo: null, hit: a.hit,
}));
elementos.forEach((el, k) => { el.k = k; el.hit.userData.el = el; });
const clicables = elementos.map((el) => el.hit);

function cargarEstado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || '[]');
    elementos.forEach((el) => { el.abierto = guardado.includes(`${el.tipo[0]}${el.idx}`); });
  } catch (e) { /* sin almacenamiento: no pasa nada */ }
}
function guardarEstado() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(elementos.filter((el) => el.abierto).map((el) => `${el.tipo[0]}${el.idx}`)));
  } catch (e) { /* idem */ }
}
cargarEstado();

/* Indicadores sobre cada regalo: destello si está cerrado, corazón si ya se abrió */
const N_EL = elementos.length;
const attrChispa = new THREE.BufferAttribute(new Float32Array(N_EL * 3), 3);
const attrCorazon = new THREE.BufferAttribute(new Float32Array(N_EL * 3), 3);
attrChispa.setUsage(THREE.DynamicDrawUsage);
attrCorazon.setUsage(THREE.DynamicDrawUsage);
const geoChispa = new THREE.BufferGeometry().setAttribute('position', attrChispa);
const geoCorazon = new THREE.BufferGeometry().setAttribute('position', attrCorazon);
const matChispa = new THREE.PointsMaterial({ size: 0.34, map: texBrillo, color: 0xffe6b0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
const matCorazon = new THREE.PointsMaterial({ size: 0.3, map: texturaCorazon(), transparent: true, depthWrite: false, opacity: 0 });
const chispas = new THREE.Points(geoChispa, matChispa);
const corazones = new THREE.Points(geoCorazon, matCorazon);
chispas.frustumCulled = false; corazones.frustumCulled = false;
arbol.add(chispas, corazones);

function refrescarIndicadores() {
  elementos.forEach((el, k) => {
    const oculto = [0, -100, 0];
    const p = [el.pos.x, el.pos.y, el.pos.z];
    attrChispa.setXYZ(k, ...(el.abierto ? oculto : p));
    attrCorazon.setXYZ(k, ...(el.abierto ? p : oculto));
  });
  attrChispa.needsUpdate = true; attrCorazon.needsUpdate = true;
}
refrescarIndicadores();

/* =================================================================
   12. LÍNEA DE TIEMPO DEL ARMADO
   tronco -> ramas de abajo hacia arriba -> regalos -> luces -> estrella
================================================================= */
const TL = { tronco: 0.1, niveles: 0.9, pasoNivel: 0.22, regalos: 3.4, pasoRegalo: 0.055, luces: 4.6, estrella: 7.2, fin: 8.6 };
let tBuild = 0;
let construido = false;
let fInd = 0;

function actualizarArmado(t) {
  // Base y tronco
  const fb = fase(t, 0, 1);
  base.apar.forEach(({ mat, color }) => mat.color.copy(color).multiplyScalar(fb));
  base.soporte.scale.setScalar(Math.max(0.0001, easeOutCubic(fb)));
  base.tronco.scale.y = Math.max(0.0001, easeOutCubic(fase(t, TL.tronco, 1.3)));

  // Ramas
  follaje.niveles.forEach((g, i) => {
    const p = fase(t, TL.niveles + i * TL.pasoNivel, 0.85);
    g.scale.setScalar(Math.max(0.0001, easeOutBack(p)));
  });

  // Regalos
  regalos.mallaSombras.material.opacity = 0.6 * fase(t, TL.regalos, 1.5);
  regalos.grupos.forEach((r, k) => {
    const p = fase(t, TL.regalos + k * TL.pasoRegalo, 0.6);
    r.g.scale.setScalar(Math.max(0.0001, easeOutBack(p)));
    r.g.position.y = r.y + (1 - easeOutCubic(p)) * 0.6;
  });

  // Luces
  const fl = easeInOut(fase(t, TL.luces, 2.6));
  guirnaldas.mostrar(fl);
  lucesCalidas.forEach((l) => { l.luz.intensity = l.base * fl; });

  // Estrella
  const pe = fase(t, TL.estrella, 1.1);
  estrella.grupo.scale.setScalar(Math.max(0.0001, easeOutBack(pe)));
  estrella.luz.intensity = 6 * pe;
  if (pe > 0) estrella.iniciar(t);
  estrella.actualizar(t);

  fInd = fase(t, 6.2, 1);
}

/* =================================================================
   13. CÁMARA, TAMAÑO E INTERACCIÓN
================================================================= */
function ajustarTamano() {
  const w = lienzo.clientWidth, h = lienzo.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camara.aspect = w / h;
  const tanV = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
  const distV = 5.0 / tanV;                        // todo el árbol entra a lo alto
  const distH = radioEscena / (tanV * camara.aspect); // y los regalos a lo ancho
  distancia = Math.max(distV, distH);
  camara.updateProjectionMatrix();
}
new ResizeObserver(ajustarTamano).observe(lienzo);
ajustarTamano();

let rotY = 0.5;
let velRot = 0;
let giroObjetivo = null;
let arrastrando = false;
let pausaAuto = 0;
let autoFactor = 0;
let auto = CONFIG.giroAutomatico && !reducirMovimiento;
let modalAbierto = false;

const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function elementoEn(clientX, clientY) {
  const r = canvas3D.getBoundingClientRect();
  ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camara);
  const hit = raycaster.intersectObjects(clicables, false)[0];
  return hit ? hit.object.userData.el : null;
}

let ini = null, ultX = 0, ultY = 0, ultT = 0, movido = 0, ultHover = 0;
canvas3D.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  arrastrando = true;
  ini = { x: e.clientX, y: e.clientY, t: performance.now() };
  ultX = e.clientX; ultY = e.clientY; ultT = e.timeStamp;
  movido = 0; velRot = 0; giroObjetivo = null; autoFactor = 0;
  canvas3D.setPointerCapture(e.pointerId);
  canvas3D.classList.add('agarrando');
});
canvas3D.addEventListener('pointermove', (e) => {
  if (arrastrando) {
    const dx = e.clientX - ultX, dy = e.clientY - ultY;
    const dt = Math.max(0.008, (e.timeStamp - ultT) / 1000);
    movido += Math.abs(dx) + Math.abs(dy);
    rotY += dx * 0.0085;
    velRot = clamp(lerp(velRot, (dx * 0.0085) / dt, 0.5), -7, 7);
    if (e.pointerType === 'mouse') elevacion = clamp(elevacion + dy * 0.004, 0.08, 0.62);
    ultX = e.clientX; ultY = e.clientY; ultT = e.timeStamp;
    pausaAuto = performance.now() + 3000;
  } else if (e.pointerType === 'mouse' && construido && e.timeStamp - ultHover > 60) {
    ultHover = e.timeStamp;
    canvas3D.classList.toggle('sobre-regalo', !!elementoEn(e.clientX, e.clientY));
  }
});
function soltar(e, cancelado) {
  if (!arrastrando) return;
  arrastrando = false;
  canvas3D.classList.remove('agarrando');
  if (!cancelado && ini && movido < 8 && performance.now() - ini.t < 500 && construido && !modalAbierto) {
    const el = elementoEn(e.clientX, e.clientY);
    if (el) abrirElemento(el);
  }
  if (movido < 8) velRot = 0;
  pausaAuto = performance.now() + 3000;
}
canvas3D.addEventListener('pointerup', (e) => soltar(e, false));
canvas3D.addEventListener('pointercancel', (e) => soltar(e, true));

lienzo.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { rotY -= 0.15; e.preventDefault(); }
  if (e.key === 'ArrowRight') { rotY += 0.15; e.preventDefault(); }
});

function enfocar(el) {
  // Gira el árbol hasta dejar el elemento de frente a la cámara
  const x = el.pos.x, z = el.pos.z;
  const objetivo = Math.atan2(z, x) - Math.PI / 2;
  let delta = ((objetivo - rotY + Math.PI) % TAU + TAU) % TAU - Math.PI;
  giroObjetivo = rotY + delta;
  velRot = 0;
  pausaAuto = performance.now() + 3500;
  if (el.grupo) el.rebote = performance.now();
}

/* =================================================================
   14. TARJETA, PANEL Y CONTADORES
================================================================= */
const modal = $('#modal');
let focoPrevio = null;

function actualizarProgreso() {
  const abiertos = elementos.filter((e) => e.abierto).length;
  $('#progreso-texto').textContent = `${abiertos} de ${elementos.length}`;
  elementos.forEach((el) => el.punto && el.punto.classList.toggle('abierto', el.abierto));
}

function abrirElemento(el) {
  modalAbierto = true;
  focoPrevio = document.activeElement;
  const total = el.tipo === 'regalo' ? REGALOS.length : ADORNOS.length;
  $('#modal-sello').textContent = `${el.tipo === 'regalo' ? 'Regalo' : 'Adorno'} ${el.idx + 1} de ${total}`;
  $('#modal-titulo').textContent = el.titulo;
  $('#modal-texto').textContent = el.texto;
  $('#modal-firma').textContent = CONFIG.firma;
  modal.hidden = false;
  document.body.classList.add('sin-scroll');
  modal.querySelector('.btn-cerrar').focus();
  if (!el.abierto) {
    el.abierto = true;
    guardarEstado();
    refrescarIndicadores();
    actualizarProgreso();
  }
  $('#ayuda').classList.remove('visible');
}
function cerrarModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  modalAbierto = false;
  document.body.classList.remove('sin-scroll');
  if (focoPrevio && focoPrevio.focus) focoPrevio.focus({ preventScroll: true });
}
modal.addEventListener('click', (e) => { if (e.target.closest('[data-cerrar]')) cerrarModal(); });
window.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') cerrarModal();
  if (e.key === 'Tab') { // mantiene el foco dentro de la tarjeta
    const f = [...modal.querySelectorAll('button')];
    const primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { ultimo.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { primero.focus(); e.preventDefault(); }
  }
});

function crearPanel() {
  const contenedor = { regalo: $('#lista-regalos'), adorno: $('#lista-adornos') };
  elementos.forEach((el) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `punto ${el.tipo}`;
    b.textContent = el.tipo === 'regalo' ? String(el.idx + 1) : '';
    b.setAttribute('aria-label', `${el.tipo === 'regalo' ? 'Regalo' : 'Adorno'} ${el.idx + 1}`);
    b.addEventListener('click', () => { if (construido) enfocar(el); });
    el.punto = b;
    contenedor[el.tipo].appendChild(b);
  });
  if (!follaje.adornosClic.length) contenedor.adorno.previousElementSibling.hidden = true;

  const btn = $('#btn-progreso'), panel = $('#panel');
  btn.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    btn.setAttribute('aria-expanded', String(!panel.hidden));
  });
  $('#btn-reiniciar-abiertos').addEventListener('click', () => {
    elementos.forEach((el) => { el.abierto = false; });
    guardarEstado(); refrescarIndicadores(); actualizarProgreso();
  });
}
crearPanel();
actualizarProgreso();

/* =================================================================
   15. BOTONES Y MÚSICA
================================================================= */
const btnGiro = $('#btn-giro');
btnGiro.setAttribute('aria-pressed', String(auto));
btnGiro.addEventListener('click', () => {
  auto = !auto;
  autoFactor = 0;
  btnGiro.setAttribute('aria-pressed', String(auto));
});

function rearmar() {
  cerrarModal();
  tBuild = 0;
  construido = false;
  estrella.reiniciar();
  $('#ayuda').classList.remove('visible');
  actualizarArmado(0);
}
$('#btn-armar').addEventListener('click', rearmar);

let iniciado = false;

function iniciarReproductor() {
  const audio = $('#musica'), cont = $('#reproductor');
  if (!CANCIONES.length) { cont.hidden = true; return { reproducir() {} }; }

  const $t = $('#rep-titulo'), $a = $('#rep-artista'), $seek = $('#rep-seek'), $t1 = $('#rep-t1'), $t2 = $('#rep-t2');
  const $lista = $('#rep-lista'), $items = $('#rep-items'), $aviso = $('#rep-aviso');
  const btnAleatorio = $('#rep-aleatorio'), btnRepetir = $('#rep-repetir'), btnAbrir = $('#rep-abrir');
  let actual = 0, aleatorio = false, repetirUna = false, moviendoSeek = false, fallos = 0;
  const historial = [];
  audio.volume = CONFIG.volumen;
  $('#rep-volumen').value = CONFIG.volumen;

  const fmt = (x) => (isFinite(x) ? `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}` : '0:00');

  const botones = CANCIONES.map((c, i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'rep-item';
    const num = document.createElement('span'); num.className = 'num'; num.textContent = String(i + 1);
    const txt = document.createElement('span'); txt.className = 'txt';
    const t = document.createElement('span'); t.className = 't'; t.textContent = c.titulo;
    const a = document.createElement('span'); a.className = 'a'; a.textContent = c.artista || '';
    txt.append(t, a); b.append(num, txt); li.appendChild(b); $items.appendChild(li);
    b.addEventListener('click', () => { historial.push(actual); cargar(i, true); });
    return b;
  });

  function cargar(i, sonar) {
    actual = i;
    const c = CANCIONES[i];
    audio.src = c.archivo;
    $t.textContent = c.titulo;
    $a.textContent = c.artista || '';
    $seek.value = 0; $t1.textContent = '0:00'; $t2.textContent = '0:00';
    botones.forEach((b, k) => b.classList.toggle('activo', k === i));
    if (!$lista.hidden) botones[i].scrollIntoView({ block: 'nearest' });
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: c.titulo, artist: c.artista || '', album: 'Nuestro árbol de recuerdos' });
    }
    if (sonar) audio.play().catch(() => {});
  }

  function siguiente(desdeFin) {
    if (desdeFin && repetirUna) { audio.currentTime = 0; audio.play().catch(() => {}); return; }
    historial.push(actual);
    let i = (actual + 1) % CANCIONES.length;
    if (aleatorio && CANCIONES.length > 1) { do { i = Math.floor(Math.random() * CANCIONES.length); } while (i === actual); }
    cargar(i, true);
  }
  function anterior() {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    cargar(historial.length ? historial.pop() : (actual - 1 + CANCIONES.length) % CANCIONES.length, true);
  }

  $('#rep-play').addEventListener('click', () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });
  $('#rep-next').addEventListener('click', () => siguiente(false));
  $('#rep-prev').addEventListener('click', anterior);
  btnAbrir.addEventListener('click', () => {
    $lista.hidden = !$lista.hidden;
    btnAbrir.setAttribute('aria-expanded', String(!$lista.hidden));
    if (!$lista.hidden) botones[actual].scrollIntoView({ block: 'nearest' });
  });
  btnAleatorio.addEventListener('click', () => { aleatorio = !aleatorio; btnAleatorio.setAttribute('aria-pressed', String(aleatorio)); });
  btnRepetir.addEventListener('click', () => { repetirUna = !repetirUna; btnRepetir.setAttribute('aria-pressed', String(repetirUna)); });
  $('#rep-volumen').addEventListener('input', (e) => { audio.volume = Number(e.target.value); });

  $seek.addEventListener('input', () => { moviendoSeek = true; $t1.textContent = fmt((audio.duration || 0) * $seek.value / 1000); });
  $seek.addEventListener('change', () => {
    if (isFinite(audio.duration)) audio.currentTime = (audio.duration * $seek.value) / 1000;
    moviendoSeek = false;
  });

  audio.addEventListener('timeupdate', () => {
    if (moviendoSeek || !isFinite(audio.duration) || !audio.duration) return;
    $seek.value = (audio.currentTime / audio.duration) * 1000;
    $t1.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener('loadedmetadata', () => { $t2.textContent = fmt(audio.duration); });
  audio.addEventListener('ended', () => siguiente(true));
  const estado = () => {
    const suena = !audio.paused;
    cont.classList.toggle('suena', suena);
    $('#rep-disco').classList.toggle('girando', suena);
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = suena ? 'playing' : 'paused';
  };
  audio.addEventListener('play', estado);
  audio.addEventListener('pause', estado);
  audio.addEventListener('playing', () => { fallos = 0; $aviso.hidden = true; });
  audio.addEventListener('error', () => {
    botones[actual].classList.add('falta');
    fallos++;
    if (fallos >= CANCIONES.length) {
      $aviso.textContent = 'No encontré los archivos. Revisa que estén en la carpeta musica/ y que los nombres coincidan con CANCIONES en script.js.';
      $aviso.hidden = false; $lista.hidden = false;
      return;
    }
    siguiente(false);
  });

  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('play', () => audio.play());
    navigator.mediaSession.setActionHandler('pause', () => audio.pause());
    navigator.mediaSession.setActionHandler('previoustrack', anterior);
    navigator.mediaSession.setActionHandler('nexttrack', () => siguiente(false));
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$lista.hidden && modal.hidden) btnAbrir.click();
  });

  cargar(0, false);
  return { reproducir() { audio.play().catch(() => {}); } };
}
const reproductor = iniciarReproductor();

/* Portada: el primer toque inicia la música y el armado del árbol */
function iniciarPortada() {
  const portada = $('#portada'), boton = $('#portada-abrir');
  document.body.classList.add('sin-scroll');
  boton.focus({ preventScroll: true });

  portada.addEventListener('pointermove', (e) => {
    const r = boton.getBoundingClientRect();
    const x = clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2), -1, 1);
    const y = clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2), -1, 1);
    boton.style.setProperty('--px', x.toFixed(3));
    boton.style.setProperty('--py', y.toFixed(3));
  });

  function explosion() {
    const r = boton.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 18; i++) {
      const c = document.createElement('span');
      c.className = `corazoncito ${i % 2 ? 'rojo' : 'morado'}`;
      const ang = Math.random() * TAU, dist = rango(Math.random, 90, 260);
      c.style.left = `${cx}px`; c.style.top = `${cy}px`;
      c.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
      c.style.setProperty('--dy', `${Math.sin(ang) * dist - 40}px`);
      c.style.setProperty('--rot', `${rango(Math.random, -40, 40)}deg`);
      c.style.width = c.style.height = `${rango(Math.random, 12, 26)}px`;
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 1200);
    }
  }

  function entrar(conMusica) {
    if (iniciado) return;
    iniciado = true;
    if (conMusica) { explosion(); reproductor.reproducir(); }
    tBuild = 0;
    portada.classList.add('saliendo');
    document.body.classList.remove('sin-scroll');
    setTimeout(() => { portada.hidden = true; }, 1100);
  }
  boton.addEventListener('click', () => entrar(true));
  $('#portada-sin-musica').addEventListener('click', () => entrar(false));
}
iniciarPortada();

/* =================================================================
   16. BUCLE PRINCIPAL
================================================================= */
const cielo = crearCielo();
let escenaVisible = true;
new IntersectionObserver(([e]) => { escenaVisible = e.isIntersecting; }, { threshold: 0 }).observe($('#escenario'));

actualizarArmado(0);

const reloj = new THREE.Clock();
let tAbs = 0;
let ratioActual = CAL.pixelRatio;
let acumDt = 0, cuadros = 0, calentamiento = 90;

function bucle() {
  requestAnimationFrame(bucle);
  const dt = Math.min(0.05, reloj.getDelta());
  tAbs += dt;
  cielo.dibujar(dt, tAbs);
  if (!escenaVisible) return;

  // Armado
  if (iniciado && !construido) {
    tBuild += dt * CONFIG.velocidadArmado;
    actualizarArmado(tBuild);
    if (tBuild >= TL.fin) {
      construido = true;
      actualizarArmado(TL.fin + 1);
      $('#ayuda').classList.add('visible');
      setTimeout(() => $('#ayuda').classList.remove('visible'), 9000);
    }
  }

  // Giro
  const ahora = performance.now();
  if (giroObjetivo !== null && !arrastrando) {
    rotY += (giroObjetivo - rotY) * Math.min(1, dt * 5);
    if (Math.abs(giroObjetivo - rotY) < 0.002) giroObjetivo = null;
  } else if (!arrastrando) {
    rotY += velRot * dt;
    velRot *= Math.exp(-dt * 3.2);
    if (Math.abs(velRot) < 0.01) velRot = 0;
    if (auto && !modalAbierto && ahora > pausaAuto) {
      autoFactor = Math.min(1, autoFactor + dt * 0.6);
      rotY += CONFIG.velocidadGiro * autoFactor * dt;
    } else autoFactor = 0;
  }
  arbol.rotation.y = rotY;

  // Rebote al enfocar un regalo
  for (const el of elementos) {
    if (el.rebote && el.grupo && construido) {
      const p = (ahora - el.rebote) / 700;
      if (p >= 1) { el.rebote = 0; el.grupo.g.scale.setScalar(1); }
      else el.grupo.g.scale.setScalar(1 + 0.16 * Math.sin(Math.PI * p));
    }
  }

  // Luces vivas
  if (tBuild > TL.luces) {
    guirnaldas.parpadear(tAbs);
    const fl = easeInOut(fase(tBuild, TL.luces, 2.6));
    lucesCalidas.forEach((l, k) => { l.luz.intensity = l.base * fl * (0.92 + 0.08 * Math.sin(tAbs * 3.1 + k * 1.7)); });
  }
  if (tBuild > TL.estrella) {
    const pulso = 0.8 + 0.2 * Math.sin(tAbs * 2.2);
    estrella.halo.material.opacity = pulso;
    estrella.grupo.rotation.y = Math.sin(tAbs * 0.6) * 0.6;
  }
  matChispa.opacity = fInd * (0.5 + 0.4 * Math.sin(tAbs * 2.6));
  matCorazon.opacity = fInd;

  // Cámara
  camara.position.set(0, OBJETIVO.y + distancia * Math.sin(elevacion), distancia * Math.cos(elevacion));
  camara.lookAt(OBJETIVO);

  renderer.render(escena, camara);

  // Si el equipo va justo, baja un poco la resolución
  if (calentamiento > 0) { calentamiento--; return; }
  acumDt += dt; cuadros++;
  if (cuadros >= 100) {
    if (acumDt / cuadros > 0.026 && ratioActual > 1) {
      ratioActual = Math.max(1, ratioActual - 0.25);
      renderer.setPixelRatio(ratioActual);
      ajustarTamano();
    }
    acumDt = 0; cuadros = 0;
  }
}
bucle();
