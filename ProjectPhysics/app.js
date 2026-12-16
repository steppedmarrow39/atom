const elements = {
  H: { name: 'водород', color: '#91c9ef', short: 'H' },
  He: { name: 'гелий', color: '#cda7ed', short: 'He' },
  Li: { name: 'литий', color: '#bd8bdf', short: 'Li' },
  Be: { name: 'бериллий', color: '#8ecb9d', short: 'Be' },
  B: { name: 'бор', color: '#e5b16b', short: 'B' },
  C: { name: 'углерод', color: '#59616a', short: 'C' },
  N: { name: 'азот', color: '#668ce0', short: 'N' },
  O: { name: 'кислород', color: '#e87369', short: 'O' },
  F: { name: 'фтор', color: '#79c96c', short: 'F' },
  Ne: { name: 'неон', color: '#e89a70', short: 'Ne' },
  Na: { name: 'натрий', color: '#b986d5', short: 'Na' },
  Mg: { name: 'магний', color: '#68ba92', short: 'Mg' },
  Al: { name: 'алюминий', color: '#a5b1b8', short: 'Al' },
  Si: { name: 'кремний', color: '#d3a66d', short: 'Si' },
  P: { name: 'фосфор', color: '#e08d50', short: 'P' },
  S: { name: 'сера', color: '#e9c94e', short: 'S' },
  Cl: { name: 'хлор', color: '#82c75a', short: 'Cl' },
  Ar: { name: 'аргон', color: '#82b5d8', short: 'Ar' },
  K: { name: 'калий', color: '#c685d0', short: 'K' },
  Ca: { name: 'кальций', color: '#9e7bc6', short: 'Ca' },
  Fe: { name: 'железо', color: '#c47c55', short: 'Fe' },
  Cu: { name: 'медь', color: '#c77c52', short: 'Cu' },
  Zn: { name: 'цинк', color: '#91a4ad', short: 'Zn' },
  Ag: { name: 'серебро', color: '#b9c3c6', short: 'Ag' },
  Au: { name: 'золото', color: '#ddb843', short: 'Au' },
  Hg: { name: 'ртуть', color: '#9ba6b7', short: 'Hg' },
  Pb: { name: 'свинец', color: '#7f8794', short: 'Pb' },
  Br: { name: 'бром', color: '#ae765e', short: 'Br' },
  I: { name: 'йод', color: '#8d71b9', short: 'I' },
};

// Remaining element names use a neutral default color.
const remainingElements = [
  'Tc технеций', 'Ru рутений', 'Rh родий', 'Pd палладий', 'Cd кадмий',
  'In индий', 'Sn олово', 'Sb сурьма', 'Te теллур', 'Xe ксенон',
  'Cs цезий', 'Ba барий', 'La лантан', 'Ce церий', 'Pr празеодим',
  'Nd неодим', 'Pm прометий', 'Sm самарий', 'Eu европий', 'Gd гадолиний',
  'Tb тербий', 'Dy диспрозий', 'Ho гольмий', 'Er эрбий', 'Tm тулий',
  'Yb иттербий', 'Lu лютеций', 'Hf гафний', 'Ta тантал', 'W вольфрам',
  'Re рений', 'Os осмий', 'Ir иридий', 'Pt платина', 'Tl таллий',
  'Bi висмут', 'Po полоний', 'At астат', 'Rn радон', 'Fr франций',
  'Ra радий', 'Ac актиний', 'Th торий', 'Pa протактиний', 'U уран',
  'Np нептуний', 'Pu плутоний', 'Am америций', 'Cm кюрий', 'Bk берклий',
  'Cf калифорний', 'Es эйнштейний', 'Fm фермий', 'Md менделевий', 'No нобелий',
  'Lr лоуренсий', 'Rf резерфордий', 'Db дубний', 'Sg сиборгий', 'Bh борий',
  'Hs хассий', 'Mt мейтнерий', 'Ds дармштадтий', 'Rg рентгений',
  'Cn коперниций', 'Nh нихоний', 'Fl флеровий', 'Mc московий',
  'Lv ливерморий', 'Ts теннессин', 'Og оганесон', 'Sc скандий',
  'Ti титан', 'V ванадий', 'Cr хром', 'Mn марганец', 'Co кобальт',
  'Ni никель', 'Ga галлий', 'Ge германий', 'As мышьяк', 'Se селен',
  'Kr криптон', 'Rb рубидий', 'Sr стронций', 'Y иттрий', 'Zr цирконий',
  'Nb ниобий', 'Mo молибден',
];

remainingElements.forEach((entry) => {
  const [symbol, name] = entry.split(' ');

  if (!elements[symbol]) {
    elements[symbol] = { name, color: '#91a4ad', short: symbol };
  }
});

// Friendly names for common substances.
const known = {
  H2O: 'Вода',
  CO2: 'Углекислый газ',
  O2: 'Кислород',
  N2: 'Азот',
  H2: 'Водород',
  NH3: 'Аммиак',
  CH4: 'Метан',
  NaCl: 'Поваренная соль',
  C6H12O6: 'Глюкоза',
  CaCO3: 'Карбонат кальция',
  'Ca(OH)2': 'Гидроксид кальция',
  HCl: 'Хлороводород',
};

const atomicNumbers = [
  'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne',
  'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca',
  'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn',
  'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr',
  'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn',
  'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd',
  'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb',
  'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg',
  'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th',
  'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm',
  'Md', 'No', 'Lr', 'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds',
  'Rg', 'Cn', 'Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og',
];

const subscripts = '₀₁₂₃₄₅₆₇₈₉';

// Page elements
const form = document.querySelector('#formula-form');
const input = document.querySelector('#formula-input');
const error = document.querySelector('#error');

/* Formula parsing and display helpers */
function parseFormula(raw) {
  const formula = raw
    .replace(/[₀-₉]/g, (character) => String(subscripts.indexOf(character)))
    .replace(/\s/g, '');

  if (!formula || formula.length > 50) {
    throw new Error('Введи формулу длиной до 50 символов.');
  }

  let index = 0;

  function readNumber() {
    const match = formula.slice(index).match(/^\d+/);

    if (!match) {
      return 1;
    }

    index += match[0].length;
    const value = Number(match[0]);

    if (value < 1 || value > 99) {
      throw new Error('Индекс должен быть от 1 до 99.');
    }

    return value;
  }

  function parseGroup(nested = false) {
    const counts = {};
    let foundElement = false;

    while (index < formula.length && formula[index] !== ')') {
      if (formula[index] === '(') {
        index += 1;
        const innerCounts = parseGroup(true);

        if (formula[index] !== ')') {
          throw new Error('Проверь скобки в формуле.');
        }

        index += 1;
        const multiplier = readNumber();

        Object.entries(innerCounts).forEach(([element, count]) => {
          counts[element] = (counts[element] || 0) + count * multiplier;
        });

        foundElement = true;
        continue;
      }

      const match = formula.slice(index).match(/^([A-Z][a-z]?)/);

      if (!match) {
        throw new Error(`Не удалось разобрать символ «${formula[index]}».`);
      }

      const element = match[1];

      if (!elements[element]) {
        throw new Error(`Не знаю элемент «${element}». Проверь заглавные и строчные буквы.`);
      }

      index += element.length;
      counts[element] = (counts[element] || 0) + readNumber();
      foundElement = true;
    }

    if (nested && !foundElement) {
      throw new Error('В скобках должна быть формула.');
    }

    return counts;
  }

  const counts = parseGroup();

  if (index !== formula.length) {
    throw new Error('Проверь порядок символов и скобки.');
  }

  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  if (total > 24) {
    throw new Error('Пока можно показать формулы, содержащие до 24 атомов.');
  }

  return { formula, counts, total };
}

function prettyFormula(formula) {
  return formula.replace(/(\d+)/g, (number) =>
    [...number].map((digit) => subscripts[Number(digit)]).join(''),
  );
}

function plural(count, forms) {
  const lastTwoDigits = count % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return forms[2];
  }

  const lastDigit = count % 10;

  if (lastDigit === 1) {
    return forms[0];
  }

  return lastDigit >= 2 && lastDigit <= 4 ? forms[1] : forms[2];
}

/* Visualization and composition details */
function render(raw) {
  try {
    const { formula, counts, total } = parseFormula(raw);

    error.textContent = '';
    document.querySelector('#formula-display').textContent = prettyFormula(formula);
    document.querySelector('#substance-name').textContent = known[formula] || 'Состав вещества';

    const visual = document.querySelector('#visual');
    visual.replaceChildren();

    const atoms = Object.entries(counts).flatMap(([symbol, count]) =>
      Array(count).fill(symbol),
    );

    // Place atoms in a loose cluster; the diagram is not to scale.
    const positions = atoms.length === 1
      ? [[0, 0]]
      : atoms.map((_, atomIndex) => {
        const angle = (2 * Math.PI * atomIndex / atoms.length) - Math.PI / 2;
        const radius = atoms.length <= 3 ? 55 : Math.min(93, 42 + atoms.length * 3);

        return [Math.cos(angle) * radius, Math.sin(angle) * radius * 0.72];
      });

    atoms.forEach((symbol, atomIndex) => {
      const element = elements[symbol];
      const sphere = document.createElement('span');
      const size = atoms.length > 12 ? 43 : atoms.length > 7 ? 51 : 61;

      sphere.className = 'particle';
      sphere.textContent = element.short;
      sphere.style.cssText = `width:${size}px;height:${size}px;background:${element.color};transform:translate(${positions[atomIndex][0]}px,${positions[atomIndex][1]}px);z-index:${atomIndex + 1};font-size:${size > 55 ? 14 : 12}px`;
      visual.appendChild(sphere);
    });

    renderLegend(counts);
    renderStats(counts, total);
    renderCompositionRows(counts, total);
    renderSummary(counts, total);

    visual.setAttribute('aria-label', `Схема состава ${prettyFormula(formula)}`);
    input.value = prettyFormula(formula);
  } catch (caughtError) {
    error.textContent = caughtError.message;
  }
}

function renderLegend(counts) {
  const legend = document.querySelector('#legend');
  legend.replaceChildren();

  Object.entries(counts).forEach(([symbol, count]) => {
    const item = document.createElement('span');
    const swatch = document.createElement('i');

    item.className = 'legend-item';
    swatch.className = 'swatch';
    swatch.style.background = elements[symbol].color;
    item.append(swatch, document.createTextNode(`${elements[symbol].name} · ${count}`));
    legend.appendChild(item);
  });
}

function renderStats(counts, total) {
  const stats = document.querySelector('#stats');
  const elementCount = Object.keys(counts).length;
  const atomRatio = elementCount > 1 ? Object.values(counts).join(' : ') : '1';

  stats.replaceChildren();

  [
    [total, 'всего атомов'],
    [elementCount, 'разных элементов'],
    [atomRatio, 'соотношение атомов'],
  ].forEach(([value, label]) => {
    const card = document.createElement('div');
    const strong = document.createElement('strong');
    const caption = document.createElement('span');

    card.className = 'stat-card';
    strong.textContent = value;
    caption.textContent = label;
    card.append(strong, caption);
    stats.appendChild(card);
  });
}

function renderCompositionRows(counts, total) {
  const rows = document.querySelector('#composition-rows');
  rows.replaceChildren();

  Object.entries(counts).forEach(([symbol, count]) => {
    const row = document.createElement('tr');
    const element = document.createElement('td');
    const amount = document.createElement('td');
    const share = document.createElement('td');

    element.innerHTML = `<span class="table-symbol" style="--atom-color:${elements[symbol].color}">${symbol}</span> ${elements[symbol].name} <small>№ ${atomicNumbers.indexOf(symbol) + 1}</small>`;
    amount.textContent = count;
    share.textContent = `${Math.round(count / total * 100)}%`;
    row.append(element, amount, share);
    rows.appendChild(row);
  });
}

function renderSummary(counts, total) {
  const description = Object.entries(counts).map(([symbol, count]) => {
    const atomForms = [
      `атом ${elements[symbol].name}`,
      `атома ${elements[symbol].name}`,
      `атомов ${elements[symbol].name}`,
    ];

    return `${count} ${plural(count, atomForms)}`;
  });
  const totalForms = ['атом', 'атома', 'атомов'];

  document.querySelector('#summary-text').textContent =
    `В одной частице этой формулы — ${description.join(', ')}. Всего ${total} ${plural(total, totalForms)}.`;
}

/* Form, random formula, and example buttons */
form.addEventListener('submit', (event) => {
  event.preventDefault();
  render(input.value);
});

const randomFormulas = [
  'H2O', 'CO2', 'O2', 'N2', 'H2', 'NH3', 'CH4', 'NaCl',
  'C6H12O6', 'CaCO3', 'Ca(OH)2', 'HCl', 'H2SO4', 'NaOH',
  'MgO', 'Fe2O3', 'KNO3', 'C2H5OH', 'H3PO4', 'NH4NO3',
];

document.querySelector('#random-formula').addEventListener('click', () => {
  const currentFormula = input.value
    .replace(/[₀-₉]/g, (character) => String(subscripts.indexOf(character)))
    .replace(/\s/g, '');
  const choices = randomFormulas.filter((formula) => formula !== currentFormula);
  const randomIndex = Math.floor(Math.random() * choices.length);

  input.value = choices[randomIndex];
  render(input.value);
});

document.querySelectorAll('[data-formula]').forEach((button) => {
  button.addEventListener('click', () => {
    input.value = button.dataset.formula;
    render(input.value);
  });
});

render('H2O');
