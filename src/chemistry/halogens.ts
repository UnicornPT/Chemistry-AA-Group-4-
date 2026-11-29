export type TestableHalogenId = 'Cl2' | 'Br2' | 'I2';
export type AllHalogenId = 'F2' | TestableHalogenId | 'At2';
export type HalideId = 'KCl' | 'KBr' | 'KI';
export type MatterState = 'Solid' | 'Liquid' | 'Gas';

export const RTP_CELSIUS = 20;

export interface HalogenElement {
  id: AllHalogenId;
  name: string;
  symbol: string;
  formula: string;
  atomicNumber: number;
  relativeMolecularMass: number;
  shells: number[];
  covalentRadiusPm: number;
  ionName: string;
  ionFormula: string;
  ionShells: number[];
  pullStrengthLabel: string;
  pullDurationMs: number;
  reactivityWhy: string;
  meltingPointC: number;
  boilingPointC: number;
  densityGCm3: number;
  stateAtRtp: MatterState;
  colourAtRtp: string;
  vapourColour: string;
  reactivityRank: number; // 1 = most reactive (F2), 5 = least reactive (At2)
  specimenColors: {
    solid: string;
    solidHighlight: string;
    liquid: string;
    gas: string;
    gasOpacity: number;
  };
  whyAtRtp: string;
  diatomicNote: string;
}

export const HALOGENS: Record<AllHalogenId, HalogenElement> = {
  F2: {
    id: 'F2',
    name: 'Fluorine',
    symbol: 'F',
    formula: 'F₂',
    atomicNumber: 9,
    relativeMolecularMass: 38,
    shells: [2, 7],
    covalentRadiusPm: 64,
    ionName: 'Fluoride Ion',
    ionFormula: 'F⁻',
    ionShells: [2, 8],
    pullStrengthLabel: 'Very strong nuclear pull',
    pullDurationMs: 400,
    reactivityWhy:
      'Fluorine has only 2 electron shells, so the incoming 8th outer electron feels a very strong attraction from the +9 nucleus with minimal shielding.',
    meltingPointC: -220,
    boilingPointC: -188,
    densityGCm3: 0.0017,
    stateAtRtp: 'Gas',
    colourAtRtp: 'Pale yellow gas',
    vapourColour: 'Pale yellow gas',
    reactivityRank: 1,
    specimenColors: {
      solid: '#FEF08A',
      solidHighlight: '#FEF9C3',
      liquid: '#FDE047',
      gas: '#FEF08A',
      gasOpacity: 0.35,
    },
    whyAtRtp:
      'Fluorine has tiny F₂ molecules with the weakest intermolecular forces in Group VII, so it boils at −188 °C and is a pale yellow gas at r.t.p.',
    diatomicNote: 'Two F atoms share 1 pair of electrons (F–F) to reach a full outer shell of 8.',
  },
  Cl2: {
    id: 'Cl2',
    name: 'Chlorine',
    symbol: 'Cl',
    formula: 'Cl₂',
    atomicNumber: 17,
    relativeMolecularMass: 71,
    shells: [2, 8, 7],
    covalentRadiusPm: 99,
    ionName: 'Chloride Ion',
    ionFormula: 'Cl⁻',
    ionShells: [2, 8, 8],
    pullStrengthLabel: 'Strongest pull (Cl, Br, I)',
    pullDurationMs: 550,
    reactivityWhy:
      'Chlorine has only 3 electron shells (99 pm radius). The outer shell is relatively close to the +17 nucleus with less shielding, so it pulls in an 8th electron strongly and quickly.',
    meltingPointC: -101,
    boilingPointC: -34,
    densityGCm3: 0.0032,
    stateAtRtp: 'Gas',
    colourAtRtp: 'Pale yellow-green gas',
    vapourColour: 'Pale yellow-green gas',
    reactivityRank: 2,
    specimenColors: {
      solid: '#BEF264',
      solidHighlight: '#ECFCCB',
      liquid: '#A3E635',
      gas: '#D9F99D',
      gasOpacity: 0.45,
    },
    whyAtRtp:
      'Chlorine exists as small diatomic Cl₂ molecules held together by weak intermolecular forces. Very little energy is needed to separate them, so its boiling point is −34 °C and it is a pale yellow-green gas at 20 °C.',
    diatomicNote:
      'Each Cl atom (2,8,7) shares one pair of outer electrons with another Cl atom to form a covalent Cl₂ molecule.',
  },
  Br2: {
    id: 'Br2',
    name: 'Bromine',
    symbol: 'Br',
    formula: 'Br₂',
    atomicNumber: 35,
    relativeMolecularMass: 160,
    shells: [2, 8, 18, 7],
    covalentRadiusPm: 114,
    ionName: 'Bromide Ion',
    ionFormula: 'Br⁻',
    ionShells: [2, 8, 18, 8],
    pullStrengthLabel: 'Moderate pull',
    pullDurationMs: 1150,
    reactivityWhy:
      'Bromine has 4 electron shells (114 pm radius). The extra inner shell increases shielding and distance from the +35 nucleus, so it attracts an incoming electron more weakly than chlorine.',
    meltingPointC: -7,
    boilingPointC: 59,
    densityGCm3: 3.12,
    stateAtRtp: 'Liquid',
    colourAtRtp: 'Red-brown liquid',
    vapourColour: 'Orange-brown / red-brown vapour',
    reactivityRank: 3,
    specimenColors: {
      solid: '#7C2D12',
      solidHighlight: '#9A3412',
      liquid: '#9A3412',
      gas: '#EA580C',
      gasOpacity: 0.5,
    },
    whyAtRtp:
      'Bromine has larger Br₂ molecules with more electrons than chlorine, so the intermolecular forces are stronger. At r.t.p. (20 °C), it is above its melting point (−7 °C) but below its boiling point (59 °C), making it a volatile red-brown liquid.',
    diatomicNote:
      'Each Br atom (2,8,18,7) shares one pair of outer electrons to form a diatomic Br₂ molecule.',
  },
  I2: {
    id: 'I2',
    name: 'Iodine',
    symbol: 'I',
    formula: 'I₂',
    atomicNumber: 53,
    relativeMolecularMass: 254,
    shells: [2, 8, 18, 18, 7],
    covalentRadiusPm: 133,
    ionName: 'Iodide Ion',
    ionFormula: 'I⁻',
    ionShells: [2, 8, 18, 18, 8],
    pullStrengthLabel: 'Weakest pull',
    pullDurationMs: 1950,
    reactivityWhy:
      'Iodine has 5 electron shells (133 pm radius). With 4 inner shielding shells and a large distance from the +53 nucleus, the outer shell feels the weakest pull on an incoming electron.',
    meltingPointC: 114,
    boilingPointC: 184,
    densityGCm3: 4.93,
    stateAtRtp: 'Solid',
    colourAtRtp: 'Grey-black solid',
    vapourColour: 'Purple vapour',
    reactivityRank: 4,
    specimenColors: {
      solid: '#27272A',
      solidHighlight: '#52525B',
      liquid: '#3F1D38',
      gas: '#7E22CE',
      gasOpacity: 0.58,
    },
    whyAtRtp:
      'Iodine consists of large, heavy I₂ molecules with the strongest intermolecular forces of the three. Much more thermal energy is needed to separate them, so iodine is a grey-black solid at 20 °C and forms a purple vapour when heated.',
    diatomicNote:
      'Each I atom (2,8,18,18,7) shares one pair of outer electrons to form a diatomic I₂ molecule.',
  },
  At2: {
    id: 'At2',
    name: 'Astatine',
    symbol: 'At',
    formula: 'At₂',
    atomicNumber: 85,
    relativeMolecularMass: 420,
    shells: [2, 8, 18, 32, 18, 7],
    covalentRadiusPm: 150,
    ionName: 'Astatide Ion',
    ionFormula: 'At⁻',
    ionShells: [2, 8, 18, 32, 18, 8],
    pullStrengthLabel: 'Extremely weak pull',
    pullDurationMs: 2400,
    reactivityWhy:
      'Astatine has 6 electron shells, placing its outer shell furthest from the nucleus with maximum shielding.',
    meltingPointC: 302,
    boilingPointC: 337,
    densityGCm3: 6.35,
    stateAtRtp: 'Solid',
    colourAtRtp: 'Black solid',
    vapourColour: 'Dark vapour',
    reactivityRank: 5,
    specimenColors: {
      solid: '#09090B',
      solidHighlight: '#27272A',
      liquid: '#18181B',
      gas: '#3B0764',
      gasOpacity: 0.65,
    },
    whyAtRtp:
      'Astatine sits below iodine in Group VII, so its At₂ molecules are the largest and heaviest with the strongest intermolecular forces. It is predicted to be a black solid at r.t.p.',
    diatomicNote: 'Like all Group VII halogens, it has 7 outer electrons and forms diatomic At₂ molecules.',
  },
};

export const TESTABLE_HALOGEN_IDS: TestableHalogenId[] = ['Cl2', 'Br2', 'I2'];
export const ATOM_COMPARISON_IDS: ('F2' | TestableHalogenId)[] = ['F2', 'Cl2', 'Br2', 'I2'];
export const GROUP_VII_ORDER: AllHalogenId[] = ['F2', 'Cl2', 'Br2', 'I2', 'At2'];

export type TrendVariable = 'reactivity' | 'boilingPoint' | 'meltingPoint' | 'density';

export interface TrendVariableSummary {
  leftLabel: string;
  leftValue: string;
  rightLabel: string;
  rightValue: string;
  elementWhyTitle: string;
  elementWhyText: string;
  trendRuleTitle: string;
  trendRuleText: string;
  bars: {
    id: 'F2' | TestableHalogenId;
    label: string;
    valueText: string;
    fillPercent: number;
  }[];
}

export function getTrendVariableSummary(
  atomId: 'F2' | TestableHalogenId,
  variable: TrendVariable
): TrendVariableSummary {
  const el = HALOGENS[atomId];

  if (variable === 'reactivity') {
    const whyMap: Record<'F2' | TestableHalogenId, string> = {
      F2: 'Fluorine has only 2 electron shells (2,7). Because its outer shell is extremely close to the +9 nucleus with minimal shielding, it strongly attracts 1 extra electron to form an F⁻ ion.',
      Cl2: 'Chlorine has 3 electron shells (2,8,7). Because its outer shell is relatively close to the nucleus, the positive nuclear charge strongly attracts 1 extra electron to form a Cl⁻ ion.',
      Br2: 'Bromine has 4 electron shells (2,8,18,7). The extra inner shell increases radius and shielding from the +35 nucleus, so it attracts 1 extra electron more weakly than chlorine.',
      I2: 'Iodine has 5 electron shells (2,8,18,18,7). With 4 inner shielding shells and a large radius, the +53 nucleus attracts an incoming electron most weakly among these four.',
    };
    const scoreMap: Record<'F2' | TestableHalogenId, number> = {
      F2: 100,
      Cl2: 78,
      Br2: 54,
      I2: 32,
    };
    return {
      leftLabel: 'Electron Shells',
      leftValue: `${el.shells.length} shells (${el.shells.join(',')})`,
      rightLabel: 'Reactivity Rank',
      rightValue: `#${el.reactivityRank} in Group VII`,
      elementWhyTitle: `Why ${el.name} has this reactivity`,
      elementWhyText: whyMap[atomId],
      trendRuleTitle: 'Trend Rule: Ease of Gaining 1 Electron (Reactivity)',
      trendRuleText:
        'Decreases down Group VII: more electron shells mean a larger radius and greater shielding, so the nucleus attracts incoming electrons more weakly.',
      bars: ATOM_COMPARISON_IDS.map((id) => ({
        id,
        label: HALOGENS[id].symbol,
        valueText: `#${HALOGENS[id].reactivityRank}`,
        fillPercent: scoreMap[id],
      })),
    };
  }

  if (variable === 'boilingPoint') {
    const minBp = -220;
    const maxBp = 220;
    return {
      leftLabel: 'Boiling Point',
      leftValue: `${el.boilingPointC} °C`,
      rightLabel: 'State at r.t.p. (20 °C)',
      rightValue: el.stateAtRtp,
      elementWhyTitle: `Why ${el.name} has this boiling point`,
      elementWhyText: `${el.name} (${el.formula}) has a relative molecular mass of ${el.relativeMolecularMass}. ${
        atomId === 'F2' || atomId === 'Cl2'
          ? 'Its small molecules have weak intermolecular forces, so it boils well below 20 °C and is a gas at r.t.p.'
          : atomId === 'Br2'
          ? 'Its larger molecules have stronger intermolecular forces than chlorine, raising its boiling point to 59 °C (above r.t.p.).'
          : 'Its heavy I₂ molecules have the strongest intermolecular forces of the four, requiring 184 °C to boil.'
      }`,
      trendRuleTitle: 'Trend Rule: Boiling Point',
      trendRuleText:
        'Increases down Group VII: molecules become larger with more electrons, creating stronger intermolecular forces of attraction that need more energy to overcome.',
      bars: ATOM_COMPARISON_IDS.map((id) => ({
        id,
        label: HALOGENS[id].symbol,
        valueText: `${HALOGENS[id].boilingPointC}°C`,
        fillPercent: Math.max(8, Math.round(((HALOGENS[id].boilingPointC - minBp) / (maxBp - minBp)) * 100)),
      })),
    };
  }

  if (variable === 'meltingPoint') {
    const minMp = -250;
    const maxMp = 150;
    return {
      leftLabel: 'Melting Point',
      leftValue: `${el.meltingPointC} °C`,
      rightLabel: 'State at r.t.p. (20 °C)',
      rightValue: el.stateAtRtp,
      elementWhyTitle: `Why ${el.name} has this melting point`,
      elementWhyText: `${el.name} (${el.formula}, Mᵣ = ${el.relativeMolecularMass}) melts at ${el.meltingPointC} °C because ${
        atomId === 'F2' || atomId === 'Cl2'
          ? 'very little thermal energy is needed to overcome the weak attractions between its small diatomic molecules.'
          : atomId === 'Br2'
          ? 'stronger intermolecular forces between Br₂ molecules hold it solid until −7 °C, just below room temperature.'
          : 'strong intermolecular forces between large I₂ molecules keep it in a grey-black solid crystal lattice until 114 °C.'
      }`,
      trendRuleTitle: 'Trend Rule: Melting Point',
      trendRuleText:
        'Increases down Group VII: larger diatomic molecules have stronger intermolecular forces, so more heat energy is needed to melt the solid.',
      bars: ATOM_COMPARISON_IDS.map((id) => ({
        id,
        label: HALOGENS[id].symbol,
        valueText: `${HALOGENS[id].meltingPointC}°C`,
        fillPercent: Math.max(8, Math.round(((HALOGENS[id].meltingPointC - minMp) / (maxMp - minMp)) * 100)),
      })),
    };
  }

  // density
  const maxDensity = 5.2;
  return {
    leftLabel: 'Density at r.t.p.',
    leftValue: `${el.densityGCm3} g/cm³`,
    rightLabel: 'State at r.t.p. (20 °C)',
    rightValue: el.stateAtRtp,
    elementWhyTitle: `Why ${el.name} has this density`,
    elementWhyText: `${el.name} has a density of ${el.densityGCm3} g/cm³ at r.t.p. because ${
      el.stateAtRtp === 'Gas'
        ? `it is a gas with widely spaced ${el.formula} molecules (Mᵣ = ${el.relativeMolecularMass}).`
        : el.stateAtRtp === 'Liquid'
        ? `it is a liquid whose heavy Br₂ molecules (Mᵣ = 160) are packed closely together.`
        : `it is a solid whose heavy I₂ molecules (Mᵣ = 254) are tightly packed in a crystal lattice.`
    }`,
    trendRuleTitle: 'Trend Rule: Density at r.t.p.',
    trendRuleText:
      'Increases down Group VII: atomic and molecular mass increase down the group, and particles pack much closer together from gas to liquid to solid.',
    bars: ATOM_COMPARISON_IDS.map((id) => ({
      id,
      label: HALOGENS[id].symbol,
      valueText: `${HALOGENS[id].densityGCm3}`,
      fillPercent: Math.max(6, Math.round((HALOGENS[id].densityGCm3 / maxDensity) * 100)),
    })),
  };
}

export function getStateAtTemperature(id: AllHalogenId, tempC: number): MatterState {
  const el = HALOGENS[id];
  if (tempC < el.meltingPointC) return 'Solid';
  if (tempC < el.boilingPointC) return 'Liquid';
  return 'Gas';
}

export interface AppearanceReport {
  state: MatterState;
  label: string;
  hasVapourPlume: boolean;
  explanation: string;
}

export function getAppearanceAtTemperature(id: TestableHalogenId, tempC: number): AppearanceReport {
  const el = HALOGENS[id];
  const state = getStateAtTemperature(id, tempC);

  if (id === 'Cl2') {
    if (state === 'Solid') {
      return {
        state,
        label: 'Pale yellow-green solid',
        hasVapourPlume: false,
        explanation: `At ${tempC} °C (below −101 °C), Cl₂ molecules lose kinetic energy and lock into a pale yellow-green crystal lattice.`,
      };
    }
    if (state === 'Liquid') {
      return {
        state,
        label: 'Pale yellow-green liquid',
        hasVapourPlume: true,
        explanation: `At ${tempC} °C (between −101 °C and −34 °C), chlorine condenses into a pale yellow-green liquid with escaping gas.`,
      };
    }
    return {
      state,
      label: 'Pale yellow-green gas',
      hasVapourPlume: false,
      explanation: `At ${tempC} °C (above −34 °C), weak intermolecular forces are easily overcome, so chlorine exists as fast-moving pale yellow-green Cl₂ gas.`,
    };
  }

  if (id === 'Br2') {
    if (state === 'Solid') {
      return {
        state,
        label: 'Dark red-brown solid',
        hasVapourPlume: false,
        explanation: `At ${tempC} °C (below −7 °C), Br₂ molecules pack into a dark red-brown solid lattice.`,
      };
    }
    if (state === 'Liquid') {
      const volatile = tempC >= 0;
      return {
        state,
        label: volatile ? 'Red-brown liquid (with orange-brown vapour)' : 'Red-brown liquid',
        hasVapourPlume: volatile,
        explanation: volatile
          ? `At ${tempC} °C (between −7 °C and 59 °C), bromine is a volatile red-brown liquid that easily releases orange-brown vapour.`
          : `At ${tempC} °C, bromine has just melted into a dense red-brown liquid.`,
      };
    }
    return {
      state,
      label: 'Orange-brown / red-brown gas',
      hasVapourPlume: false,
      explanation: `At ${tempC} °C (above 59 °C), thermal energy overcomes intermolecular attractions and bromine boils into a dense red-brown gas.`,
    };
  }

  // I2
  if (state === 'Solid') {
    const sublimes = tempC >= 60;
    return {
      state,
      label: sublimes ? 'Grey-black solid (subliming purple vapour)' : 'Grey-black solid',
      hasVapourPlume: sublimes,
      explanation: sublimes
        ? `At ${tempC} °C, solid grey-black iodine crystals absorb heat and sublime directly into a distinct purple vapour.`
        : `At ${tempC} °C (below 114 °C), strong intermolecular forces hold heavy I₂ molecules together as a shiny grey-black solid.`,
    };
  }
  if (state === 'Liquid') {
    return {
      state,
      label: 'Dark liquid with dense purple vapour',
      hasVapourPlume: true,
      explanation: `At ${tempC} °C (between 114 °C and 184 °C), iodine melts into a dark liquid under sealed pressure while producing rich purple vapour.`,
    };
  }
  return {
    state,
    label: 'Purple vapour (gas)',
    hasVapourPlume: false,
    explanation: `At ${tempC} °C (above 184 °C), all I₂ molecules separate completely into a vivid purple gas.`,
  };
}

export interface HalideOption {
  id: HalideId;
  name: string;
  formula: string;
  halideHalogenId: TestableHalogenId;
  ionFormula: string;
}

export const HALIDE_SOLUTIONS: Record<HalideId, HalideOption> = {
  KCl: {
    id: 'KCl',
    name: 'Potassium chloride',
    formula: 'KCl(aq)',
    halideHalogenId: 'Cl2',
    ionFormula: 'Cl⁻(aq)',
  },
  KBr: {
    id: 'KBr',
    name: 'Potassium bromide',
    formula: 'KBr(aq)',
    halideHalogenId: 'Br2',
    ionFormula: 'Br⁻(aq)',
  },
  KI: {
    id: 'KI',
    name: 'Potassium iodide',
    formula: 'KI(aq)',
    halideHalogenId: 'I2',
    ionFormula: 'I⁻(aq)',
  },
};

export interface DisplacementOutcome {
  reacts: boolean;
  iodinePresent: boolean;
  matrixShortLabel: string;
  headline: string;
  wordEquation: string;
  symbolEquation: string;
  ionicEquation: string;
  observation: string;
  explanation: string;
  resultColorHex: string;
  resultColorLabel: string;
}

export function evaluateDisplacement(
  halogenId: TestableHalogenId,
  halideId: HalideId,
  withStarch = false
): DisplacementOutcome {
  const addedHalogen = HALOGENS[halogenId];
  const targetSalt = HALIDE_SOLUTIONS[halideId];
  const displacedHalogen = HALOGENS[targetSalt.halideHalogenId];

  const reacts = addedHalogen.reactivityRank < displacedHalogen.reactivityRank;

  if (reacts) {
    const formedBr2 = displacedHalogen.id === 'Br2';
    const iodinePresent = !formedBr2;
    const starchTriggered = withStarch && iodinePresent;

    const resultColorHex = starchTriggered
      ? '#1E1B4B'
      : formedBr2
      ? '#D97706'
      : '#7C2D12';
    const resultColorLabel = starchTriggered
      ? 'Deep blue-black (starch + I₂)'
      : formedBr2
      ? 'Orange-brown solution'
      : 'Red-brown / dark brown solution';
    const matrixShortLabel = starchTriggered
      ? 'Blue-black'
      : formedBr2
      ? 'Orange-brown'
      : 'Red-brown';

    return {
      reacts: true,
      iodinePresent,
      matrixShortLabel,
      headline: `${addedHalogen.name} displaces ${displacedHalogen.name.toLowerCase()}`,
      wordEquation: `${addedHalogen.name} + ${targetSalt.name} → Potassium ${addedHalogen.name
        .toLowerCase()
        .replace('ine', 'ide')} + ${displacedHalogen.name}`,
      symbolEquation: `${addedHalogen.formula}(aq) + 2${targetSalt.id}(aq) → 2K${addedHalogen.symbol}(aq) + ${displacedHalogen.formula}(aq)`,
      ionicEquation: `${addedHalogen.formula}(aq) + 2${displacedHalogen.symbol}⁻(aq) → 2${addedHalogen.symbol}⁻(aq) + ${displacedHalogen.formula}(aq)`,
      observation: starchTriggered
        ? `Aqueous iodine (I₂) forms and reacts with the starch indicator, turning the solution deep blue-black.`
        : `The colourless ${targetSalt.formula} solution turns ${formedBr2 ? 'orange-brown' : 'red-brown / dark brown'} as aqueous ${displacedHalogen.name.toLowerCase()} (${displacedHalogen.formula}) forms.`,
      explanation: `${addedHalogen.name} is higher up Group VII than ${displacedHalogen.name.toLowerCase()}, so its atoms have fewer electron shells and less shielding. Its nucleus attracts an extra electron more strongly, taking electrons from ${displacedHalogen.symbol}⁻ ions and displacing ${displacedHalogen.formula}.`,
      resultColorHex,
      resultColorLabel,
    };
  }

  const sameElement = addedHalogen.id === displacedHalogen.id;
  const iodinePresent = halogenId === 'I2';
  const starchTriggered = withStarch && iodinePresent;

  const noReactionTint = starchTriggered
    ? '#1E1B4B'
    : halogenId === 'Cl2'
    ? '#ECFCCB'
    : halogenId === 'Br2'
    ? '#FDE68A'
    : '#D6B48F';

  const noReactionLabel = starchTriggered
    ? 'Deep blue-black (added I₂ + starch, no reaction)'
    : halogenId === 'Cl2'
    ? 'Very pale yellow-green (no new product)'
    : halogenId === 'Br2'
    ? 'Pale orange tint (no reaction)'
    : 'Pale brown tint (no reaction)';

  return {
    reacts: false,
    iodinePresent,
    matrixShortLabel: starchTriggered ? 'No rxn (I₂+starch)' : 'No reaction',
    headline: 'No displacement reaction',
    wordEquation: `${addedHalogen.name} + ${targetSalt.name} → No reaction`,
    symbolEquation: `${addedHalogen.formula}(aq) + ${targetSalt.id}(aq) → No reaction`,
    ionicEquation: `No electron transfer occurs`,
    observation: starchTriggered
      ? `No displacement occurs, but because aqueous iodine (I₂) was added directly, the starch indicator turns deep blue-black.`
      : sameElement
      ? `Adding ${addedHalogen.name.toLowerCase()} water to ${targetSalt.formula} causes no chemical change because both contain the same halogen.`
      : `No displacement occurs. The mixture only shows the diluted colour of the added ${addedHalogen.name.toLowerCase()} water.`,
    explanation: sameElement
      ? `${addedHalogen.name} cannot displace itself from ${targetSalt.ionFormula} ions.`
      : `${addedHalogen.name} is lower down Group VII than ${displacedHalogen.name.toLowerCase()}. Its outer shell is further from the nucleus with more inner-shell shielding, so it attracts electrons less strongly and cannot displace ${displacedHalogen.symbol}⁻ ions.`,
    resultColorHex: noReactionTint,
    resultColorLabel: noReactionLabel,
  };
}

export interface MysteryQuestion {
  id: string;
  badge: string;
  prompt: string;
  clues: string[];
  hint: string;
  specimen: {
    stateLabel: string;
    fillColor: string;
    vapourColor?: string;
    hasCrystals?: boolean;
    hasLiquid?: boolean;
    hasGas?: boolean;
  };
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
}

export const MYSTERY_QUESTIONS: MysteryQuestion[] = [
  {
    id: 'q1-br2',
    badge: 'Mystery Specimen 1 of 6',
    prompt: 'Identify the mystery halogen sealed in this flask at r.t.p. (20 °C).',
    clues: [
      'State at r.t.p. (20 °C): Liquid (gives off orange-brown vapour)',
      'Appearance: Red-brown liquid',
      'Reaction with KBr(aq): No reaction · Reaction with KI(aq): Turns red-brown',
    ],
    hint: 'Only one non-metal in the Periodic Table is a liquid at room temperature and pressure.',
    specimen: {
      stateLabel: 'Liquid at 20 °C',
      fillColor: '#9A3412',
      vapourColor: '#EA580C',
      hasLiquid: true,
    },
    options: [
      { id: 'Cl2', label: 'Chlorine (Cl₂)' },
      { id: 'Br2', label: 'Bromine (Br₂)' },
      { id: 'I2', label: 'Iodine (I₂)' },
      { id: 'At2', label: 'Astatine (At₂)' },
    ],
    correctOptionId: 'Br2',
    explanation:
      'Bromine (Br₂) is the only non-metal that is a liquid at r.t.p. (m.p. −7 °C, b.p. 59 °C). It is red-brown and displaces less reactive iodine from KI(aq).',
  },
  {
    id: 'q2-cl2',
    badge: 'Mystery Specimen 2 of 6',
    prompt: 'A student tests Mystery Gas X at r.t.p. Which halogen is inside the jar?',
    clues: [
      'State & colour at r.t.p.: Pale yellow-green gas',
      'Boiling point: −34 °C · Melting point: −101 °C',
      'Displaces bromine from KBr(aq), turning the solution orange-brown',
    ],
    hint: 'Look at the pale yellow-green colour and its ability to displace both Br⁻ and I⁻.',
    specimen: {
      stateLabel: 'Gas at 20 °C',
      fillColor: '#D9F99D',
      hasGas: true,
    },
    options: [
      { id: 'F2', label: 'Fluorine (F₂)' },
      { id: 'Cl2', label: 'Chlorine (Cl₂)' },
      { id: 'Br2', label: 'Bromine (Br₂)' },
      { id: 'I2', label: 'Iodine (I₂)' },
    ],
    correctOptionId: 'Cl2',
    explanation:
      'Chlorine (Cl₂) is a pale yellow-green gas at r.t.p. Because it is more reactive than bromine, it displaces Br₂ from KBr(aq), forming an orange-brown solution.',
  },
  {
    id: 'q3-i2',
    badge: 'Mystery Specimen 3 of 6',
    prompt: 'Identify Mystery Solid Z based on its behaviour at 20 °C and when warmed.',
    clues: [
      'Appearance at r.t.p.: Shiny grey-black solid crystals',
      'When warmed gently: Produces a vivid purple vapour',
      'Added to KCl(aq) or KBr(aq): No displacement reaction',
    ],
    hint: 'Melting and boiling points increase down Group VII, and colour gets darker.',
    specimen: {
      stateLabel: 'Solid at 20 °C',
      fillColor: '#27272A',
      vapourColor: '#7E22CE',
      hasCrystals: true,
    },
    options: [
      { id: 'Cl2', label: 'Chlorine (Cl₂)' },
      { id: 'Br2', label: 'Bromine (Br₂)' },
      { id: 'I2', label: 'Iodine (I₂)' },
      { id: 'F2', label: 'Fluorine (F₂)' },
    ],
    correctOptionId: 'I2',
    explanation:
      'Iodine (I₂) is a grey-black solid at r.t.p. that forms a purple vapour on warming. It is less reactive than chlorine and bromine, so it cannot displace Cl⁻ or Br⁻.',
  },
  {
    id: 'q4-predict-f2',
    badge: 'Trend Prediction 4 of 6',
    prompt: 'Mystery Halogen E sits directly ABOVE chlorine in Group VII (atomic number 9). Predict its properties at r.t.p.',
    clues: [
      'Electron configuration: 2,7 (only 2 electron shells)',
      'Trends down Group VII: Darker colour, higher m.p./b.p., lower reactivity',
      'Compare with Chlorine (pale yellow-green gas, b.p. −34 °C)',
    ],
    hint: 'Going UP Group VII makes the halogen lighter in colour, lower in boiling point, and MORE reactive.',
    specimen: {
      stateLabel: 'Predicted: Gas at 20 °C',
      fillColor: '#FEF08A',
      hasGas: true,
    },
    options: [
      { id: 'a', label: 'Pale yellow gas · More reactive than chlorine' },
      { id: 'b', label: 'Dark purple solid · Less reactive than chlorine' },
      { id: 'c', label: 'Red-brown liquid · Same reactivity as chlorine' },
      { id: 'd', label: 'Colourless liquid · Does not react with metals' },
    ],
    correctOptionId: 'a',
    explanation:
      'Element E is fluorine (F₂). Above chlorine, it has a lighter colour (pale yellow), an even lower boiling point (gas at r.t.p.), and higher reactivity because its outer shell is very close to the nucleus.',
  },
  {
    id: 'q5-predict-at2',
    badge: 'Trend Prediction 5 of 6',
    prompt: 'Astatine (At₂) sits directly BELOW iodine in Group VII. Predict its state at r.t.p. and reaction with KI(aq).',
    clues: [
      'Iodine (above astatine) is a grey-black solid at 20 °C',
      'Reactivity decreases down Group VII as atomic radius and shielding increase',
      'Test: Aqueous astatine added to potassium iodide, KI(aq)',
    ],
    hint: 'Astatine is below iodine, so it has stronger intermolecular forces and attracts electrons more weakly.',
    specimen: {
      stateLabel: 'Predicted: Solid at 20 °C',
      fillColor: '#09090B',
      hasCrystals: true,
    },
    options: [
      { id: 'a', label: 'Black solid · Displaces iodine from KI(aq)' },
      { id: 'b', label: 'Black solid · No reaction with KI(aq)' },
      { id: 'c', label: 'Pale green gas · No reaction with KI(aq)' },
      { id: 'd', label: 'Red-brown liquid · Displaces iodine from KI(aq)' },
    ],
    correctOptionId: 'b',
    explanation:
      'Going down Group VII, melting point increases and reactivity decreases. Astatine is predicted to be a black solid at r.t.p., and because it is less reactive than iodine, it cannot displace I⁻ from KI(aq).',
  },
  {
    id: 'q6-diatomic',
    badge: 'Atomic Structure 6 of 6',
    prompt: 'Why do chlorine, bromine, and iodine all exist as diatomic molecules (Cl₂, Br₂, I₂) and react in a similar way?',
    clues: [
      'Cl: 2,8,7 · Br: 2,8,18,7 · I: 2,8,18,18,7',
      'Each atom needs 1 more electron for a stable full outer shell',
      'Two halogen atoms bond covalently to form X₂',
    ],
    hint: 'Focus on the number of electrons in the outermost shell of every Group VII atom.',
    specimen: {
      stateLabel: 'X₂ Covalent Molecule',
      fillColor: '#0284C7',
      hasGas: true,
    },
    options: [
      { id: 'a', label: 'They all have 7 outer-shell electrons and share 1 pair to complete an octet' },
      { id: 'b', label: 'They all have 1 outer-shell electron that they lose to form +1 ions' },
      { id: 'c', label: 'They already have full outer shells like Group VIII noble gases' },
      { id: 'd', label: 'They contain metallic bonds between positive ions and delocalised electrons' },
    ],
    correctOptionId: 'a',
    explanation:
      'Every Group VII halogen atom has 7 outer-shell electrons. Sharing 1 pair of electrons between two atoms gives each atom a stable full outer shell of 8 electrons, forming diatomic molecules (Cl₂, Br₂, I₂).',
  },
];

export interface QuizCheckResult {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
}

export function checkMysteryAnswer(questionId: string, selectedOptionId: string): QuizCheckResult {
  const q = MYSTERY_QUESTIONS.find((item) => item.id === questionId);
  if (!q) {
    throw new Error(`Unknown mystery question id: ${questionId}`);
  }
  return {
    isCorrect: q.correctOptionId === selectedOptionId,
    correctOptionId: q.correctOptionId,
    explanation: q.explanation,
  };
}
