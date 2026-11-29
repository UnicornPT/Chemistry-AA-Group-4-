import { useEffect, useState } from 'react';
import {
  DisplacementOutcome,
  HALIDE_SOLUTIONS,
  HALOGENS,
  HalideId,
  TESTABLE_HALOGEN_IDS,
  TestableHalogenId,
  evaluateDisplacement,
} from '../chemistry/halogens';
import { FlaskConical, RotateCcw } from 'lucide-react';

const ADDED_HALOGEN_LIQUID_COLORS: Record<TestableHalogenId, string> = {
  Cl2: '#ECFCCB',
  Br2: '#F59E0B',
  I2: '#92400E',
};

const HALIDE_IDS: HalideId[] = ['KCl', 'KBr', 'KI'];

type MatrixKey = `${TestableHalogenId}-${HalideId}`;

export function DisplacementLab() {
  const [selectedHalogen, setSelectedHalogen] = useState<TestableHalogenId>('Cl2');
  const [selectedHalide, setSelectedHalide] = useState<HalideId>('KBr');
  const [addStarch, setAddStarch] = useState<boolean>(false);
  const [testedPair, setTestedPair] = useState<{
    halogen: TestableHalogenId;
    halide: HalideId;
  } | null>(null);
  const [testedMatrix, setTestedMatrix] = useState<
    Partial<Record<MatrixKey, { withStarch: boolean }>>
  >({});
  const [isPouring, setIsPouring] = useState(false);

  const outcome: DisplacementOutcome | null = testedPair
    ? evaluateDisplacement(testedPair.halogen, testedPair.halide, addStarch)
    : null;

  useEffect(() => {
    if (!isPouring) return;
    const timer = window.setTimeout(() => setIsPouring(false), 650);
    return () => window.clearTimeout(timer);
  }, [isPouring]);

  const handleLoadReagents = (halogen: TestableHalogenId, halide: HalideId) => {
    setSelectedHalogen(halogen);
    setSelectedHalide(halide);
    const key: MatrixKey = `${halogen}-${halide}`;
    if (testedMatrix[key]) {
      setTestedPair({ halogen, halide });
    } else {
      setTestedPair(null);
    }
    setIsPouring(false);
  };

  const handleRunTest = () => {
    const key: MatrixKey = `${selectedHalogen}-${selectedHalide}`;
    setIsPouring(true);
    setTestedPair({ halogen: selectedHalogen, halide: selectedHalide });
    setTestedMatrix((prev) => ({
      ...prev,
      [key]: { withStarch: addStarch },
    }));
  };

  const handleReset = () => {
    setIsPouring(false);
    setTestedPair(null);
    setTestedMatrix({});
    setAddStarch(false);
  };

  const currentLiquidColor = outcome ? outcome.resultColorHex : '#F8FAFC';
  const currentHalide = HALIDE_SOLUTIONS[selectedHalide];
  const currentAddedHalogen = HALOGENS[selectedHalogen];

  return (
    <section
      id="displacement"
      className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8"
      aria-labelledby="displacement-heading"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <p className="text-xs font-medium text-sky-700">
            Reactivity Trend · Displacement Reactions
          </p>
          <h2 id="displacement-heading" className="text-2xl font-semibold text-slate-900 mt-1">
            Halogen Displacement Test Bench
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Add an aqueous halogen to a colourless potassium halide solution to test whether a
            more reactive halogen displaces a less reactive one.
          </p>
        </div>
        <div className="text-xs font-mono-chem text-slate-600 shrink-0">
          Reactivity order: Cl₂ &gt; Br₂ &gt; I₂
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-stretch">
        {/* Left: Test Tube & Dropper Visual */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200/80 rounded-xl p-6 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between text-xs text-slate-600">
            <span>Tube: {currentHalide.formula}</span>
            <span>Dropper: {currentAddedHalogen.formula}(aq)</span>
          </div>

          <svg
            viewBox="0 0 220 260"
            className="w-52 h-60 my-2"
            role="img"
            aria-label={
              outcome
                ? `Test tube result: ${outcome.resultColorLabel}`
                : `Test tube containing colourless ${currentHalide.formula}`
            }
          >
            {/* Dropper Pipette */}
            <g transform={isPouring ? 'translate(0, 6)' : 'translate(0, 0)'}>
              <rect x="98" y="8" width="24" height="22" rx="8" fill="#334155" />
              <path
                d="M103 30 L117 30 L113 76 L110 86 L107 76 Z"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="2"
              />
              <path
                d="M105 50 L115 50 L112 75 L110 82 L108 75 Z"
                fill={ADDED_HALOGEN_LIQUID_COLORS[selectedHalogen]}
              />
            </g>

            {/* Falling droplets while pouring */}
            {isPouring && (
              <g>
                <circle
                  cx="110"
                  cy="96"
                  r="4"
                  fill={ADDED_HALOGEN_LIQUID_COLORS[selectedHalogen]}
                >
                  <animate
                    attributeName="cy"
                    values="90;155"
                    dur="0.45s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  cx="110"
                  cy="115"
                  r="3.5"
                  fill={ADDED_HALOGEN_LIQUID_COLORS[selectedHalogen]}
                >
                  <animate
                    attributeName="cy"
                    values="105;165"
                    dur="0.45s"
                    begin="0.15s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            )}

            {/* Test Tube Rack Base */}
            <rect x="44" y="232" width="132" height="10" rx="3" fill="#CBD5E1" />
            <rect x="52" y="136" width="116" height="6" rx="2" fill="#94A3B8" opacity="0.55" />

            {/* Test Tube Interior Liquid */}
            <defs>
              <clipPath id="tube-clip">
                <path d="M84 108 L84 206 A26 26 0 0 0 136 206 L136 108 Z" />
              </clipPath>
            </defs>

            <g clipPath="url(#tube-clip)">
              <rect x="80" y="108" width="60" height="130" fill="#FFFFFF" />
              <rect
                x="80"
                y="152"
                width="60"
                height="90"
                fill={currentLiquidColor}
                style={{ transition: 'fill 450ms ease' }}
              />
              <ellipse
                cx="110"
                cy="152"
                rx="26"
                ry="4"
                fill={outcome ? currentLiquidColor : '#E2E8F0'}
                opacity="0.85"
              />
              {isPouring && (
                <circle cx="106" cy="182" r="4" fill="#FFFFFF" opacity="0.45">
                  <animate
                    attributeName="cy"
                    values="198;155"
                    dur="0.5s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </g>

            {/* Test Tube Glass Outline */}
            <path
              d="M80 104 L84 108 L84 206 A26 26 0 0 0 136 206 L136 108 L140 104"
              fill="none"
              stroke="#64748B"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="92"
              y1="118"
              x2="92"
              y2="202"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.65"
            />
          </svg>

          <div className="w-full text-center pt-3 border-t border-slate-200/80">
            <p className="text-xs font-medium text-slate-500">Observed Solution Colour</p>
            <p
              className="text-sm font-semibold text-slate-900 mt-0.5"
              data-testid="displacement-colour-label"
            >
              {outcome ? outcome.resultColorLabel : 'Colourless halide solution (ready to test)'}
            </p>
          </div>
        </div>

        {/* Right: Reaction Matrix + Reagent Controls + Starch Indicator + Outcome */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          {/* 3x3 Reaction Matrix */}
          <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-4">
            <p className="text-xs font-semibold text-slate-700 mb-3">
              Reaction Matrix (click any cell to load reagents)
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-separate border-spacing-1.5">
                <thead>
                  <tr className="text-slate-600 font-semibold">
                    <th className="text-left font-medium py-1 pr-2 whitespace-nowrap">
                      Halogen \ Halide
                    </th>
                    {HALIDE_IDS.map((halideId) => (
                      <th
                        key={halideId}
                        className="text-center font-mono-chem py-1 px-2 whitespace-nowrap"
                      >
                        {halideId}(aq)
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TESTABLE_HALOGEN_IDS.map((halogenId) => {
                    const h = HALOGENS[halogenId];
                    return (
                      <tr key={halogenId}>
                        <th className="text-left font-mono-chem font-semibold text-slate-800 py-1 pr-2 whitespace-nowrap">
                          {h.formula}(aq)
                        </th>
                        {HALIDE_IDS.map((halideId) => {
                          const key: MatrixKey = `${halogenId}-${halideId}`;
                          const testedEntry = testedMatrix[key];
                          const isSelected =
                            selectedHalogen === halogenId && selectedHalide === halideId;
                          const cellOutcome = testedEntry
                            ? evaluateDisplacement(halogenId, halideId, addStarch)
                            : null;

                          return (
                            <td key={halideId}>
                              <button
                                type="button"
                                onClick={() => handleLoadReagents(halogenId, halideId)}
                                aria-label={`Load ${h.formula}(aq) with ${halideId}(aq)`}
                                aria-pressed={isSelected}
                                className={`w-full px-2.5 py-2 rounded-lg border text-center text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                                  isSelected
                                    ? 'border-sky-600 bg-sky-50 text-sky-950 font-semibold'
                                    : cellOutcome
                                    ? cellOutcome.reacts
                                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-50'
                                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                                    : 'border-slate-200 bg-slate-100/70 text-slate-500 hover:bg-slate-100'
                                }`}
                              >
                                {cellOutcome ? cellOutcome.matrixShortLabel : 'Untested'}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 1. Choose Halogen Water to Add */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-1.5">
              1. Choose Halogen Water to Add
            </p>
            <div
              className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Choose halogen water to add"
            >
              {TESTABLE_HALOGEN_IDS.map((id) => {
                const el = HALOGENS[id];
                const active = selectedHalogen === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleLoadReagents(id, selectedHalide)}
                    className={`px-3 py-2 rounded-md text-xs sm:text-sm font-mono-chem font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {el.formula}(aq)
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Choose Aqueous Halide Salt in Tube */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-1.5">
              2. Choose Aqueous Halide Salt in Tube
            </p>
            <div
              className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Choose aqueous halide salt in tube"
            >
              {HALIDE_IDS.map((id) => {
                const salt = HALIDE_SOLUTIONS[id];
                const active = selectedHalide === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleLoadReagents(selectedHalogen, id)}
                    className={`px-3 py-2 rounded-md text-xs sm:text-sm font-mono-chem font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {salt.formula}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add Starch Indicator Toggle */}
          <label
            htmlFor="starch-indicator-checkbox"
            className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100/70 transition-colors"
          >
            <div>
              <p className="text-sm font-semibold text-slate-900">Add Starch Indicator</p>
              <p className="text-xs text-slate-600 mt-0.5">
                Turns deep blue-black whenever aqueous iodine (I₂) is present
              </p>
            </div>
            <input
              id="starch-indicator-checkbox"
              type="checkbox"
              checked={addStarch}
              onChange={(e) => setAddStarch(e.target.checked)}
              className="w-4 h-4 accent-sky-600 rounded cursor-pointer shrink-0"
            />
          </label>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRunTest}
              className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              Pour &amp; Test
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset Tube
            </button>
          </div>

          {/* Result & Clear Why-It-Happens Card */}
          <div
            className={`rounded-xl border p-4 sm:p-5 ${
              outcome
                ? outcome.reacts
                  ? 'bg-emerald-50/60 border-emerald-200'
                  : 'bg-slate-50 border-slate-200'
                : 'bg-slate-50 border-slate-200'
            }`}
            data-testid="displacement-outcome"
          >
            {outcome ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900">
                    {outcome.reacts ? '✓ ' : '— '}
                    {outcome.headline}
                  </h3>
                  <span className="text-xs font-medium text-slate-600">
                    {testedPair?.halogen.replace('2', '₂')}(aq) + {testedPair?.halide}(aq)
                  </span>
                </div>

                <div className="bg-white border border-slate-200/80 rounded-lg px-3.5 py-2.5 space-y-1">
                  <p className="font-mono-chem text-xs sm:text-sm font-semibold text-slate-900">
                    {outcome.symbolEquation}
                  </p>
                  <p className="text-xs text-slate-600">{outcome.wordEquation}</p>
                  {outcome.reacts && (
                    <p className="font-mono-chem text-xs text-sky-700">
                      Ionic: {outcome.ionicEquation}
                    </p>
                  )}
                </div>

                <div className="text-sm text-slate-700 space-y-1.5 leading-relaxed">
                  <p>
                    <strong className="font-semibold text-slate-900">Observation: </strong>
                    {outcome.observation}
                  </p>
                  <p>
                    <strong className="font-semibold text-slate-900">Why this happens: </strong>
                    {outcome.explanation}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-700">
                Click <strong className="font-semibold text-slate-900">Pour &amp; Test</strong> to
                add {currentAddedHalogen.name.toLowerCase()} water into colourless{' '}
                {currentHalide.formula} and observe whether displacement occurs.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
