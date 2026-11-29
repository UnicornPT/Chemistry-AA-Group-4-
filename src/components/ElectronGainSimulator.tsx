import { useEffect, useState } from 'react';
import {
  HALOGENS,
  TESTABLE_HALOGEN_IDS,
  TestableHalogenId,
} from '../chemistry/halogens';
import { RotateCcw, Zap } from 'lucide-react';

type GainPhase = 'idle' | 'pulling' | 'gained';

const SHELL_RADII_BY_COUNT: Record<number, number[]> = {
  3: [34, 54, 74],
  4: [31, 48, 65, 82],
  5: [29, 43, 57, 71, 85],
};

// 8th slot sits at 0 rad (rightmost point); remaining 7 electrons sit at 45° increments
const SEVEN_OUTER_ANGLES = [
  Math.PI / 4,
  Math.PI / 2,
  (3 * Math.PI) / 4,
  Math.PI,
  (5 * Math.PI) / 4,
  (3 * Math.PI) / 2,
  (7 * Math.PI) / 4,
];

export function ElectronGainSimulator() {
  const [selectedId, setSelectedId] = useState<TestableHalogenId>('Cl2');
  const [phase, setPhase] = useState<GainPhase>('idle');

  const halogen = HALOGENS[selectedId];
  const shellRadii = SHELL_RADII_BY_COUNT[halogen.shells.length] ?? [34, 54, 74];
  const outerRadius = shellRadii[shellRadii.length - 1];

  const cx = 165;
  const cy = 118;
  const startElectronX = 325;
  const slotX = cx + outerRadius;
  const pullTravelPx = slotX - startElectronX;

  useEffect(() => {
    if (phase !== 'pulling') return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const duration = prefersReducedMotion ? 50 : halogen.pullDurationMs;
    const timer = window.setTimeout(() => {
      setPhase('gained');
    }, duration);

    return () => window.clearTimeout(timer);
  }, [phase, halogen.pullDurationMs]);

  const handleSelectAtom = (id: TestableHalogenId) => {
    setSelectedId(id);
    setPhase('idle');
  };

  const handleTestGain = () => {
    if (phase === 'idle') {
      setPhase('pulling');
    } else if (phase === 'gained') {
      setPhase('idle');
    }
  };

  const isGained = phase === 'gained';
  const isPulling = phase === 'pulling';
  const activeConfig = isGained ? halogen.ionShells.join(',') : halogen.shells.join(',');

  return (
    <section
      id="reactivity"
      className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8"
      aria-labelledby="reactivity-heading"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <p className="text-xs font-medium text-sky-700">
            02. Atomic Structure &amp; Down-Group Trends
          </p>
          <h2 id="reactivity-heading" className="text-2xl font-semibold text-slate-900 mt-1">
            Why Reactivity Decreases Down Group VII
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Compare electron shells and test how strongly each nucleus pulls in an 8th outer electron.
        </p>
      </div>

      {/* Atom Selector Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg max-w-full overflow-x-auto"
          role="group"
          aria-label="Choose Group VII atom to test electron gain"
        >
          {TESTABLE_HALOGEN_IDS.map((id) => {
            const item = HALOGENS[id];
            const active = selectedId === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectAtom(id)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.name} ({item.symbol})
              </button>
            );
          })}
        </div>

        <span className="font-mono-chem text-xs text-slate-600">
          {halogen.pullStrengthLabel}
        </span>
      </div>

      {/* Bohr Shell Card */}
      <div
        className="mt-4 border border-slate-200 rounded-xl p-5 sm:p-6 bg-white"
        data-testid="electron-gain-card"
        data-atom={halogen.symbol}
        data-phase={phase}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Bohr Shell Model · Protons: +{halogen.atomicNumber}
            </p>
            <h3
              className="text-lg font-semibold text-slate-900 mt-0.5"
              data-testid="bohr-atom-title"
            >
              {isGained
                ? `${halogen.ionName} (${halogen.ionFormula}) · Config ${activeConfig}`
                : `${halogen.name} Atom (${halogen.symbol}) · Config ${activeConfig}`}
            </h3>
          </div>

          <button
            type="button"
            onClick={handleTestGain}
            disabled={isPulling}
            className="px-4 py-2.5 bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            {isGained ? (
              <>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset Atom
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" aria-hidden="true" />
                {isPulling ? 'Pulling Electron...' : 'Test Electron Gain'}
              </>
            )}
          </button>
        </div>

        {/* Visual Simulation Stage */}
        <div className="bg-slate-50 border border-slate-200/75 rounded-xl px-4 py-6 flex flex-col items-center">
          <p className="font-mono-chem text-xs sm:text-sm text-slate-600 mb-3">
            Shells: {halogen.shells.length} · Radius: {halogen.covalentRadiusPm} pm
          </p>

          <svg
            viewBox="0 0 390 236"
            className="w-full max-w-[440px] h-auto"
            role="img"
            aria-label={`Bohr shell diagram of ${halogen.name} with ${halogen.shells.length} shells and ${
              isGained ? 8 : 7
            } outer electrons`}
          >
            {/* Dashed electrostatic pull line from nucleus to incoming electron */}
            <line
              x1={cx + 22}
              y1={cy}
              x2={isGained ? slotX : startElectronX}
              y2={cy}
              stroke="#64748B"
              strokeWidth="1.75"
              strokeDasharray="5 5"
            />

            {/* Concentric electron shells & electrons */}
            {halogen.shells.map((electronCount, sIdx) => {
              const r = shellRadii[sIdx];
              const isOuter = sIdx === halogen.shells.length - 1;
              return (
                <g key={sIdx}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke={isOuter ? '#0284C7' : '#94A3B8'}
                    strokeWidth={isOuter ? 2 : 1.25}
                  />
                  {!isOuter &&
                    Array.from({ length: electronCount }).map((_, eIdx) => {
                      const angle = (eIdx / electronCount) * Math.PI * 2;
                      const ex = cx + Math.cos(angle) * r;
                      const ey = cy + Math.sin(angle) * r;
                      return (
                        <circle
                          key={eIdx}
                          cx={ex}
                          cy={ey}
                          r={electronCount >= 18 ? 2.1 : 2.8}
                          fill="#475569"
                        />
                      );
                    })}
                  {isOuter &&
                    SEVEN_OUTER_ANGLES.map((angle, eIdx) => {
                      const ex = cx + Math.cos(angle) * r;
                      const ey = cy + Math.sin(angle) * r;
                      return <circle key={eIdx} cx={ex} cy={ey} r="3.8" fill="#0369A1" />;
                    })}
                </g>
              );
            })}

            {/* Empty / target slot on outer shell at 0 deg */}
            <circle
              cx={slotX}
              cy={cy}
              r="5.5"
              fill={isGained ? '#FEE2E2' : '#F8FAFC'}
              stroke={isGained ? '#DC2626' : '#0284C7'}
              strokeWidth="1.5"
              strokeDasharray={isGained ? 'none' : '2.5 2.5'}
            />

            {/* Nucleus */}
            <circle cx={cx} cy={cy} r="20" fill="#0F172A" />
            <text
              x={cx}
              y={cy + 4.5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              +{halogen.atomicNumber}
            </text>

            {/* Incoming 8th electron */}
            <g
              style={{
                transform:
                  isPulling || isGained ? `translateX(${pullTravelPx}px)` : 'translateX(0px)',
                transition: isPulling
                  ? `transform ${halogen.pullDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`
                  : 'none',
              }}
            >
              <text
                x={startElectronX}
                y={cy - 12}
                textAnchor="middle"
                fill="#DC2626"
                fontSize="12"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                e⁻
              </text>
              <circle cx={startElectronX} cy={cy} r="5.5" fill="#DC2626" />
            </g>
          </svg>

          <p
            className="text-xs sm:text-sm font-medium text-slate-700 mt-3 text-center"
            data-testid="bohr-status-caption"
          >
            {isGained
              ? `8 outer electrons · Full outer shell formed (${halogen.ionFormula} halide ion)`
              : '7 outer electrons · Needs 1 electron for full outer shell'}
          </p>
        </div>

        {/* Clear Grade 8 Scientific Explanation */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-slate-700 leading-relaxed" data-testid="bohr-why-this-happens">
            <strong className="font-semibold text-slate-900">Why this happens: </strong>
            {halogen.reactivityWhy}
          </p>
        </div>
      </div>
    </section>
  );
}
