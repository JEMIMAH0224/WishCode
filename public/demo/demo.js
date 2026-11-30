const MOODS = {
  bureau: 'Bureau sans cravate',
  flemme: 'Dimanche flemme',
  rencard: 'Premier rencard',
  mariage: 'Mariage de cousin',
  pluie: 'Pluie de Paris',
};

const GARMENTS = [
  {
    name: 'La veste tordue',
    mood: 'bureau',
    color: '#C8442A',
    shoulders: 46,
    sleeves: 61,
    length: 68,
    ratio: 0.39,
    looseness: 0,
    prices: [18, 48, 11, 63],
    story: 'Cousue à Roubaix par Nadia dans un lot de mérinos de fin de série. '
        + 'Le col est asymétrique exprès.',
  },
  {
    name: 'Le manteau du dimanche',
    mood: 'flemme',
    color: '#6F7F4E',
    shoulders: 50,
    sleeves: 63,
    length: 104,
    ratio: 0.6,
    looseness: 5,
    prices: [30, 30, 6, 30],
    story: 'Seconde main, réparé deux fois. Coupe ample, '
        + 'pensé pour ne rien faire en bonne compagnie.',
  },
  {
    name: 'La chemise du cousin',
    mood: 'mariage',
    color: '#A9B8E0',
    shoulders: 44,
    sleeves: 62,
    length: 74,
    ratio: 0.43,
    looseness: 0,
    prices: [32, 88, 10, 80],
    story: 'Popeline brodée à la main, 38 heures d’atelier. Elle survit à la piste de danse.',
  },
  {
    name: 'Le pull nuage',
    mood: 'flemme',
    color: '#F0C060',
    shoulders: 48,
    sleeves: 60,
    length: 66,
    ratio: 0.38,
    looseness: 4,
    prices: [20, 36, 8, 24],
    story: 'Laine de 14 moutons, tricotée à Roubaix. '
        + 'Le plus doux du portant, on ne s’en excuse pas.',
  },
  {
    name: 'Le blouson du rencard',
    mood: 'rencard',
    color: '#2A4A5A',
    shoulders: 45,
    sleeves: 60,
    length: 60,
    ratio: 0.35,
    looseness: 1,
    prices: [26, 44, 9, 46],
    story: 'Coton huilé et poches vraiment profondes. '
        + 'Pour avoir quelque chose à faire de ses mains.',
  },
  {
    name: 'Le trench de traverse',
    mood: 'pluie',
    color: '#B58A4A',
    shoulders: 47,
    sleeves: 63,
    length: 95,
    ratio: 0.55,
    looseness: 2,
    prices: [40, 60, 12, 53],
    story: 'Imperméabilisé sans plastique, capuche amovible. '
        + 'Testé pendant un vrai mois de novembre.',
  },
];

const SIZES = {
  S: [-2.5, -1.5, -2.5],
  M: [0, 0, 0],
  L: [2.5, 1.5, 2.5],
};

const PROFILES = [
  { name: 'Inès', height: 158, width: 38 },
  { name: 'Malik', height: 184, width: 50 },
  { name: 'Rose', height: 168, width: 46 },
];

const PRICE_LABELS = ['matière', 'atelier', 'transport', 'marque'];
const PRICE_MODIFIERS = ['material', 'workshop', 'transport', 'brand'];

const formatNumber = (value) => (Math.round(value * 10) / 10).toFixed(1).replace('.', ',');

const withModifier = (base, isActive, modifier) => (isActive ? `${base} ${base}--${modifier}` : base);

const chipMarkup = (label, dataName, dataValue, isActive) => {
  const className = withModifier('bd-chips__chip', isActive, 'active');
  return `<button type="button" class="${className}" data-${dataName}="${dataValue}">${label}</button>`;
};

const hangerMarkup = (garment) => {
  const scale = 1.15;
  const halfWidth = (garment.shoulders * scale) / 2;
  const left = 60 - halfWidth;
  const right = 60 + halfWidth;
  const bodyHeight = garment.length * scale;
  const sleeveHeight = garment.sleeves * scale * 0.85;
  const stroke = 'rgba(0,0,0,.25)';
  return `<svg class="bd-hanger" viewBox="0 0 120 165" aria-hidden="true" focusable="false">
    <path d="M60 26v-8a5 5 0 1 0-5-5" fill="none" stroke="#5C5C5C" stroke-width="2.5"/>
    <path d="M60 26L18 42h84z" fill="none" stroke="#5C5C5C" stroke-width="2.5"/>
    <rect x="${left - 12}" y="34" width="13" height="${sleeveHeight}" rx="5"
      fill="${garment.color}" stroke="${stroke}" transform="rotate(4 ${left} 34)"/>
    <rect x="${right - 1}" y="34" width="13" height="${sleeveHeight}" rx="5"
      fill="${garment.color}" stroke="${stroke}" transform="rotate(-4 ${right} 34)"/>
    <rect x="${left}" y="34" width="${right - left}" height="${bodyHeight}" rx="6"
      fill="${garment.color}" stroke="${stroke}"/>
    <path d="M50 34l10 14 10-14z" fill="${stroke}"/>
    <path d="M60 48V${34 + bodyHeight - 4}" stroke="${stroke}" stroke-dasharray="3 4"/>
  </svg>`;
};

const getFits = (garment, size, height, width) => {
  const [dShoulders, dSleeves, dLength] = SIZES[size];
  return [
    {
      label: 'Épaules',
      value: garment.shoulders + dShoulders - width,
      low: -1,
      high: 3.5 + garment.looseness,
      under: 'trop juste',
      over: 'trop ample',
    },
    {
      label: 'Manches',
      value: garment.sleeves + dSleeves - (0.42 * height),
      low: -1.5,
      high: 1.5,
      under: 'trop courtes',
      over: 'trop longues',
    },
    {
      label: 'Longueur',
      value: garment.length + dLength - (garment.ratio * height),
      low: -3.5,
      high: 3.5,
      under: 'trop courte',
      over: 'trop longue',
    },
  ];
};

const evaluateFit = (fit) => {
  if (fit.value < fit.low) {
    return { isOk: false, text: fit.under, gap: fit.low - fit.value };
  }
  if (fit.value > fit.high) {
    return { isOk: false, text: fit.over, gap: fit.value - fit.high };
  }
  return { isOk: true, text: 'bien', gap: 0 };
};

const getMisfit = (garment, size, height, width) => getFits(garment, size, height, width)
  .reduce((total, fit) => total + evaluateFit(fit).gap, 0);

const getBestSize = (garment, height, width) => {
  let best = 'M';
  let bestMisfit = getMisfit(garment, 'M', height, width);
  ['S', 'L'].forEach((size) => {
    const misfit = getMisfit(garment, size, height, width);
    if (misfit < bestMisfit - 0.01) {
      best = size;
      bestMisfit = misfit;
    }
  });
  return best;
};

const getVerdict = (problems, size, best) => {
  if (problems.length === 0) {
    return `Franchement : elle est faite pour toi en ${size}.`;
  }
  if (best !== size) {
    return `${problems.join(' ')} On te conseille plutôt le ${best}.`;
  }
  return `${problems.join(' ')} Aucune taille ne corrige tout : `
      + 'franchement, ce n’est pas la pièce pour toi.';
};

const bodyMarkup = (garment, size, height, width) => {
  const [dShoulders, dSleeves, dLength] = SIZES[size];
  const scale = 1.5;
  const ground = 328;
  const centerX = 120;
  const top = ground - (height * scale);
  const shoulderY = top + 30;
  const torsoHeight = 0.3 * height * scale;
  const torsoWidth = width * scale;
  const armLength = 0.42 * height * scale;
  const coatWidth = (garment.shoulders + dShoulders) * scale;
  const coatSleeve = (garment.sleeves + dSleeves) * scale;
  const coatLength = (garment.length + dLength) * scale;
  const legTop = shoulderY + torsoHeight;
  const legHeight = ground - legTop;
  const legWidth = (torsoWidth / 2) - 3;
  const skin = '#B7A898';
  const stroke = 'rgba(0,0,0,.3)';
  return `<ellipse cx="${centerX}" cy="${ground}" rx="70" ry="5" fill="#000" opacity=".12"/>
    <circle cx="${centerX}" cy="${top + 12}" r="12" fill="${skin}"/>
    <rect x="${centerX - (torsoWidth / 2)}" y="${shoulderY}" width="${torsoWidth}"
      height="${torsoHeight}" rx="8" fill="${skin}"/>
    <rect x="${centerX - (torsoWidth / 2) - 11}" y="${shoulderY}" width="11"
      height="${armLength}" rx="5" fill="${skin}"/>
    <rect x="${centerX + (torsoWidth / 2)}" y="${shoulderY}" width="11"
      height="${armLength}" rx="5" fill="${skin}"/>
    <rect x="${centerX - (torsoWidth / 2) + 2}" y="${legTop}" width="${legWidth}"
      height="${legHeight}" fill="#8A7D6E"/>
    <rect x="${centerX + 1}" y="${legTop}" width="${legWidth}"
      height="${legHeight}" fill="#8A7D6E"/>
    <rect x="${centerX - (coatWidth / 2) - 13}" y="${shoulderY - 2}" width="14"
      height="${coatSleeve}" rx="6" fill="${garment.color}" stroke="${stroke}"/>
    <rect x="${centerX + (coatWidth / 2) - 1}" y="${shoulderY - 2}" width="14"
      height="${coatSleeve}" rx="6" fill="${garment.color}" stroke="${stroke}"/>
    <rect x="${centerX - (coatWidth / 2)}" y="${shoulderY - 2}" width="${coatWidth}"
      height="${coatLength}" rx="6" fill="${garment.color}" stroke="${stroke}"/>
    <path d="M${centerX - 9} ${shoulderY - 2}l9 13 9-13z" fill="${stroke}"/>`;
};

const gaugeMarkup = (fit) => {
  const { isOk, text } = evaluateFit(fit);
  const position = Math.min(1, Math.max(0, (fit.value + 8) / 16)) * 100;
  const zoneLeft = ((fit.low + 8) / 16) * 100;
  const zoneWidth = ((fit.high - fit.low) / 16) * 100;
  const statusModifier = isOk ? 'ok' : 'warn';
  return `<div class="bd-gauge">
    <div class="bd-gauge__top">
      <span class="bd-gauge__name">${fit.label}</span>
      <b class="bd-gauge__status bd-gauge__status--${statusModifier}">${text}</b>
    </div>
    <div class="bd-gauge__track">
      <div class="bd-gauge__zone" style="left: ${zoneLeft}%; width: ${zoneWidth}%"></div>
      <div class="bd-gauge__marker" style="left: ${position}%"></div>
    </div>
    <div class="bd-gauge__ends"><span>${fit.under}</span><span>${fit.over}</span></div>
  </div>`;
};

const initDemo = (root) => {
  const find = (role) => root.querySelector(`[data-role="${role}"]`);
  const view1 = find('view-1');
  const view2 = find('view-2');
  const step1 = find('step-1');
  const step2 = find('step-2');
  const moodsEl = find('moods');
  const railEl = find('rail');
  const panelEl = find('panel');
  const profilesEl = find('profiles');
  const sizesEl = find('sizes');
  const gaugesEl = find('gauges');
  const figureEl = find('figure');
  const heightInput = find('height');
  const widthInput = find('width');
  const state = { garmentIndex: 0, size: 'M' };

  const markProfile = (name) => {
    Array.from(profilesEl.children).forEach((chip) => {
      chip.classList.toggle('bd-chips__chip--active', chip.dataset.profile === name);
    });
  };

  const paintCabin = (shouldRecommend) => {
    const garment = GARMENTS[state.garmentIndex];
    const height = Number(heightInput.value);
    const width = Number(widthInput.value);
    const best = getBestSize(garment, height, width);
    if (shouldRecommend) {
      state.size = best;
    }
    find('height-value').textContent = height;
    find('width-value').textContent = width;

    sizesEl.innerHTML = Object.keys(SIZES).map((size) => {
      const className = withModifier('bd-sizes__item', size === state.size, 'active');
      const badge = size === best ? '<span class="bd-sizes__badge">conseillée</span>' : '';
      return `<button type="button" class="${className}" data-size="${size}"
        aria-pressed="${size === state.size}">${size}${badge}</button>`;
    }).join('');

    figureEl.innerHTML = bodyMarkup(garment, state.size, height, width);

    const fits = getFits(garment, state.size, height, width);
    gaugesEl.innerHTML = fits.map(gaugeMarkup).join('');
    const problems = fits
      .map((fit) => ({ fit, result: evaluateFit(fit) }))
      .filter(({ result }) => !result.isOk)
      .map(({ fit, result }) => `${fit.label} ${result.text} de ${formatNumber(result.gap)} cm.`);
    find('verdict').textContent = getVerdict(problems, state.size, best);
    find('cart').textContent = 'Ajouter au panier';
    find('note').textContent = 'Elle ne va pas ? On la reprend et on la revend en seconde main.';
  };

  const showView = (number) => {
    view1.hidden = number !== 1;
    view2.hidden = number !== 2;
    step1.classList.toggle('bd-steps__button--active', number === 1);
    step2.classList.toggle('bd-steps__button--active', number === 2);
    step1.setAttribute('aria-current', number === 1 ? 'step' : 'false');
    step2.setAttribute('aria-current', number === 2 ? 'step' : 'false');
  };

  const openCabin = () => {
    const { name } = GARMENTS[state.garmentIndex];
    find('cabin-lead').textContent = `Tu essaies ${name.toLowerCase()}. `
        + 'Règle ton profil : elle te dit comment elle tombe, sans détour.';
    showView(2);
    paintCabin(true);
  };

  const selectGarment = (index) => {
    state.garmentIndex = index;
    Array.from(railEl.children).forEach((item, itemIndex) => {
      item.querySelector('.bd-rail__tag')
        .classList.toggle('bd-rail__tag--selected', itemIndex === index);
    });
    const garment = GARMENTS[index];
    const total = garment.prices.reduce((sum, price) => sum + price, 0);
    const caption = garment.prices
      .map((price, i) => `${PRICE_LABELS[i]} ${price} €`)
      .join(', ');
    const segments = garment.prices.map((price, i) => `<div
      class="bd-pricebar__segment bd-pricebar__segment--${PRICE_MODIFIERS[i]}"
      style="width: ${(price / total) * 100}%">${price}</div>`).join('');
    panelEl.hidden = false;
    panelEl.innerHTML = `<div class="bd-panel__art">${hangerMarkup(garment)}</div>
      <div class="bd-panel__body">
        <h3 class="bd-panel__title">${garment.name}</h3>
        <p class="bd-panel__spec">Taille M · épaules ${garment.shoulders} cm
          · manches ${garment.sleeves} cm · longueur ${garment.length} cm</p>
        <p class="bd-panel__story">${garment.story}</p>
        <span class="bd-panel__price">${total} €</span>
        <div class="bd-pricebar" role="img" aria-label="Prix décomposé : ${caption}">${segments}</div>
        <p class="bd-panel__legend">${PRICE_LABELS.join(' · ')}</p>
        <button type="button" class="bd-button" data-role="try">L’essayer en cabine</button>
      </div>`;
  };

  moodsEl.innerHTML = [
    chipMarkup('Tout', 'mood', 'all', true),
    ...Object.keys(MOODS).map((key) => chipMarkup(MOODS[key], 'mood', key, false)),
  ].join('');

  railEl.innerHTML = GARMENTS.map((garment, index) => `<button type="button"
    class="bd-rail__garment" data-index="${index}"
    aria-label="${garment.name}, ${MOODS[garment.mood]}">
    ${hangerMarkup(garment)}
    <span class="bd-rail__tag">${MOODS[garment.mood]}</span>
  </button>`).join('');

  profilesEl.innerHTML = [
    ...PROFILES.map(({ name }) => chipMarkup(name, 'profile', name, false)),
    chipMarkup('Sur mesure', 'profile', '', true),
  ].join('');

  moodsEl.addEventListener('click', (event) => {
    const chip = event.target.closest('.bd-chips__chip');
    if (!chip) {
      return;
    }
    const { mood } = chip.dataset;
    Array.from(moodsEl.children).forEach((item) => {
      item.classList.toggle('bd-chips__chip--active', item === chip);
    });
    Array.from(railEl.children).forEach((item, index) => {
      const isAway = mood !== 'all' && GARMENTS[index].mood !== mood;
      item.classList.toggle('bd-rail__garment--away', isAway);
    });
  });

  railEl.addEventListener('click', (event) => {
    const garmentButton = event.target.closest('.bd-rail__garment');
    if (garmentButton) {
      selectGarment(Number(garmentButton.dataset.index));
    }
  });

  panelEl.addEventListener('click', (event) => {
    if (event.target.closest('[data-role="try"]')) {
      openCabin();
    }
  });

  profilesEl.addEventListener('click', (event) => {
    const chip = event.target.closest('.bd-chips__chip');
    if (!chip) {
      return;
    }
    const { profile } = chip.dataset;
    const found = PROFILES.find(({ name }) => name === profile);
    if (found) {
      heightInput.value = found.height;
      widthInput.value = found.width;
    }
    markProfile(profile);
    paintCabin(true);
  });

  [heightInput, widthInput].forEach((input) => {
    input.addEventListener('input', () => {
      markProfile('');
      paintCabin(true);
    });
  });

  sizesEl.addEventListener('click', (event) => {
    const sizeButton = event.target.closest('.bd-sizes__item');
    if (sizeButton) {
      state.size = sizeButton.dataset.size;
      paintCabin(false);
    }
  });

  find('cart').addEventListener('click', () => {
    find('cart').textContent = `Ajoutée en ${state.size}`;
    find('note').textContent = 'Prise en cabine, taille vérifiée. Livraison en 3 jours.';
  });

  find('back').addEventListener('click', () => showView(1));
  step1.addEventListener('click', () => showView(1));
  step2.addEventListener('click', openCabin);

  selectGarment(0);
  showView(1);
};

document.querySelectorAll('.bd-demo').forEach(initDemo);
