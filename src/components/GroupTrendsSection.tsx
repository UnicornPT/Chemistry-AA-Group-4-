import { useState } from 'react';
import { GROUP_VII_ORDER, HALOGENS, RTP_CELSIUS } from '../chemistry/halogens';

type TrendTab = 'mp-bp' | 'reactivity' | 'appearance';

export function GroupTrendsSection() {
  const [activeTab, setActiveTab] = useState<TrendTab>('mp-bp');

  const minTemp = -240;
  const maxTemp = 360;
  const toPercent = (t: number) => ((t - minTemp) / (maxTemp - minTemp)) * 100;
  const rtpPercent = toPercent(RTP_CELSIUS);

  return (
    <section
      id="trends"
      className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8"
      aria-labelledby="trends-heading"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <p className="text-xs font-medium text-sky-700">
            IGCSE 0620 Syllabus · Down Group VII
          </p>
          <h2 id="trends-heading" className="text-2xl font-semibold text-slate-900 mt-1">
            Group VII Trends &amp; Data Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Compare physical and chemical properties down Group VII from fluorine (F₂) to astatine
            (At₂), and see why each trend occurs.
          </p>
        </div>

        {/* Segmented Trend Switcher */}
        <div
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto max-w-full overflow-x-auto shrink-0"
          role="tablist"
          aria-label="Select Group VII trend view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'mp-bp'}
            onClick={() => setActiveTab('mp-bp')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'mp-bp'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Melting &amp; Boiling Points
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reactivity'}
            onClick={() => setActiveTab('reactivity')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'reactivity'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Reactivity &amp; Shells
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'appearance'}
            onClick={() => setActiveTab('appearance')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'appearance'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Full Data Table
          </button>
        </div>
      </div>

      {/* Tab 1: Melting & Boiling Points Visual Timeline */}
      {activeTab === 'mp-bp' && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Liquid Range (Melting Point to Boiling Point) vs r.t.p. (20 °C)
              </h3>
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <span>Solid &lt; m.p.</span>
                <span aria-hidden="true">·</span>
                <span>Liquid = bar</span>
                <span aria-hidden="true">·</span>
                <span>Gas &gt; b.p.</span>
              </div>
            </div>

            <div className="relative pt-7 pb-2 space-y-3.5">
              {/* Exact column-aligned overlay for the r.t.p. 20 °C reference line */}
              <div
                className="grid grid-cols-[76px_1fr_84px] sm:grid-cols-[100px_1fr_104px] gap-2.5 sm:gap-3 pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                <div className="col-start-2 relative h-full">
                  <div
                    className="absolute top-0 bottom-0 border-l-2 border-dashed border-sky-600 z-10"
                    style={{ left: `${rtpPercent}%` }}
                  >
                    <span className="absolute top-0 -translate-x-1/2 bg-sky-600 text-white text-[11px] font-mono-chem font-medium px-1.5 py-0.5 rounded whitespace-nowrap">
                      r.t.p. 20 °C
                    </span>
                  </div>
                </div>
              </div>

              {GROUP_VII_ORDER.map((id) => {
                const el = HALOGENS[id];
                const startPct = toPercent(el.meltingPointC);
                const endPct = toPercent(el.boilingPointC);
                const widthPct = Math.max(2.5, endPct - startPct);

                return (
                  <div
                    key={id}
                    className="grid grid-cols-[76px_1fr_84px] sm:grid-cols-[100px_1fr_104px] items-center gap-2.5 sm:gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                        {el.name}
                      </p>
                      <p className="font-mono-chem text-[11px] sm:text-xs text-slate-500 truncate">
                        {el.formula} · {el.stateAtRtp}
                      </p>
                    </div>
                    <div className="relative h-8 bg-white border border-slate-200 rounded-md overflow-hidden">
                      <div
                        className="absolute top-1.5 bottom-1.5 rounded bg-sky-600/85"
                        style={{
                          left: `${startPct}%`,
                          width: `${widthPct}%`,
                        }}
                        title={`${el.name}: m.p. ${el.meltingPointC} °C, b.p. ${el.boilingPointC} °C`}
                      />
                    </div>
                    <div className="text-right font-mono-chem text-[11px] sm:text-xs text-slate-700 whitespace-nowrap">
                      {el.meltingPointC}° / {el.boilingPointC}°
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 bg-slate-50 border border-slate-200/80 rounded-xl p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Why Melting &amp; Boiling Points Increase Down Group VII
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Halogens exist as simple covalent diatomic molecules (F₂, Cl₂, Br₂, I₂, At₂). Going
              down the group, molecules become larger with a higher relative molecular mass (Mᵣ)
              and more electrons.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              This leads to <strong className="font-semibold text-slate-900">stronger intermolecular forces of attraction</strong>{' '}
              between molecules, so more heat energy is needed to melt or boil them.
            </p>
            <p className="text-xs text-slate-600 pt-2 border-t border-slate-200">
              At 20 °C (r.t.p.), F₂ and Cl₂ are gases, Br₂ is a liquid, and I₂ and At₂ are solids.
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Reactivity & Shells */}
      {activeTab === 'reactivity' && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(['Cl2', 'Br2', 'I2'] as const).map((id, index) => {
              const el = HALOGENS[id];
              const reactivityStrength = index === 0 ? 88 : index === 1 ? 58 : 30;
              return (
                <div
                  key={id}
                  className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold text-slate-900">{el.name}</span>
                      <span className="font-mono-chem text-xs text-slate-600">{el.formula}</span>
                    </div>
                    <p className="font-mono-chem text-xs text-slate-600 mt-1">
                      Shells: {el.shells.join(',')} ({el.shells.length} shells)
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Attraction for 1 e⁻</span>
                      <span className="font-semibold text-slate-900">
                        {index === 0 ? 'Strongest' : index === 1 ? 'Moderate' : 'Weakest'}
                      </span>
                    </div>
                    <div className="h-2.5 bg-white border border-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-sky-600"
                        style={{ width: `${reactivityStrength}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {index === 0
                      ? '3 shells: outer shell is closest to the nucleus with least shielding, so Cl gains an electron most easily.'
                      : index === 1
                      ? '4 shells: larger atom and more shielding than Cl, so attraction for an incoming electron is weaker.'
                      : '5 shells: largest atom here with most shielding; outer shell is furthest from nucleus, making electron gain hardest.'}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4 bg-slate-50 border border-slate-200/80 rounded-xl p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Why Reactivity Decreases Down Group VII
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Halogen atoms react by <strong className="font-semibold text-slate-900">gaining 1 electron</strong>{' '}
              into their outer shell to form a −1 halide ion (e.g. Cl⁻, Br⁻, I⁻).
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              Going down the group, each element has an extra electron shell. The outer shell is{' '}
              <strong className="font-semibold text-slate-900">further from the nucleus</strong> and experiences{' '}
              <strong className="font-semibold text-slate-900">greater inner-shell shielding</strong>, so the
              nucleus attracts an incoming electron less strongly.
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Full IGCSE 0620 Reference Table */}
      {activeTab === 'appearance' && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 pr-4">Element</th>
                <th className="py-3 px-4">Formula</th>
                <th className="py-3 px-4">State at r.t.p.</th>
                <th className="py-3 px-4">Colour at r.t.p.</th>
                <th className="py-3 px-4 text-right">m.p. (°C)</th>
                <th className="py-3 px-4 text-right">b.p. (°C)</th>
                <th className="py-3 pl-4">Config</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {GROUP_VII_ORDER.map((id) => {
                const el = HALOGENS[id];
                return (
                  <tr key={id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-semibold text-slate-900">{el.name}</td>
                    <td className="py-3 px-4 font-mono-chem text-slate-800">{el.formula}</td>
                    <td className="py-3 px-4 text-slate-700">{el.stateAtRtp}</td>
                    <td className="py-3 px-4 text-slate-700">{el.colourAtRtp}</td>
                    <td className="py-3 px-4 text-right font-mono-chem text-slate-800">
                      {el.meltingPointC}
                    </td>
                    <td className="py-3 px-4 text-right font-mono-chem text-slate-800">
                      {el.boilingPointC}
                    </td>
                    <td className="py-3 pl-4 font-mono-chem text-xs text-slate-600">
                      {el.shells.join(',')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
