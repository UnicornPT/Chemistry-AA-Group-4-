import { useState } from 'react';
import {
  HALOGENS,
  RTP_CELSIUS,
  TESTABLE_HALOGEN_IDS,
  TestableHalogenId,
  getAppearanceAtTemperature,
} from './chemistry/halogens';
import { HalogenVesselStage } from './components/HalogenVesselStage';
import { ElectronGainSimulator } from './components/ElectronGainSimulator';
import { DisplacementLab } from './components/DisplacementLab';
import { GroupTrendsSection } from './components/GroupTrendsSection';
import { MysteryQuizSection } from './components/MysteryQuizSection';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';
import { Download, Thermometer, RotateCcw } from 'lucide-react';

export default function App() {
  const [selectedHalogenId, setSelectedHalogenId] = useState<TestableHalogenId>('Cl2');
  const [tempC, setTempC] = useState<number>(RTP_CELSIUS);

  const halogen = HALOGENS[selectedHalogenId];
  const appearance = getAppearanceAtTemperature(selectedHalogenId, tempC);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Three-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-8">
          <a
            href="#explorer"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Group VII Halogens Lab
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="Primary sections"
          >
            <a
              href="#explorer"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Elements
            </a>
            <a
              href="#reactivity"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Reactivity
            </a>
            <a
              href="#displacement"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Displacement
            </a>
            <a
              href="#trends"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Trends
            </a>
            <a
              href="#quiz"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Mystery Quiz
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={downloadStandaloneHtml}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download HTML
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 md:py-10 space-y-10">
        {/* Section 1: Interactive Halogen Explorer */}
        <section id="explorer" aria-labelledby="explorer-heading">
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>IGCSE 0620 Chemistry</span>
              <span aria-hidden="true">·</span>
              <span>Grade 8 Simulation</span>
              <span aria-hidden="true">·</span>
              <span>Diatomic Non-Metals</span>
            </div>
            <h1
              id="explorer-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1.5 max-w-3xl text-balance"
            >
              Explore Chlorine, Bromine, and Iodine at r.t.p.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Click a halogen sample and vary the temperature to observe state changes, diatomic
              particle motion, and why Group VII properties change down the group.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left / Top Stage (60%) */}
            <div className="lg:col-span-7">
              <HalogenVesselStage
                halogen={halogen}
                tempC={tempC}
                appearance={appearance}
              />
            </div>

            {/* Right / Bottom Control & Concept Deck (40%) */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5">
              {/* Clickable Halogen Samples */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2.5">
                  1. Select Diatomic Halogen Sample
                </p>
                <div
                  className="grid grid-cols-3 gap-2"
                  role="group"
                  aria-label="Select halogen element"
                >
                  {TESTABLE_HALOGEN_IDS.map((id) => {
                    const item = HALOGENS[id];
                    const active = selectedHalogenId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedHalogenId(id)}
                        className={`px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-sky-50 border-sky-600 text-sky-950'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-sm font-semibold">{item.name}</span>
                        </div>
                        <p className="font-mono-chem text-xs text-slate-600 mt-0.5">
                          {item.formula} · {item.stateAtRtp}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Temperature Variable Slider */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="temperature-slider"
                    className="text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5"
                  >
                    <Thermometer className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    Temperature
                  </label>
                  <span
                    className="font-mono-chem text-sm font-semibold text-slate-900"
                    data-testid="temperature-readout"
                  >
                    {tempC} °C{tempC === RTP_CELSIUS ? ' (r.t.p.)' : ''}
                  </span>
                </div>

                <input
                  id="temperature-slider"
                  type="range"
                  min={-120}
                  max={220}
                  step={1}
                  value={tempC}
                  onChange={(e) => setTempC(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />

                <div className="flex justify-between font-mono-chem text-[11px] text-slate-500">
                  <span>−120 °C</span>
                  <span>m.p. {halogen.meltingPointC}°</span>
                  <span>b.p. {halogen.boilingPointC}°</span>
                  <span>220 °C</span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setTempC(RTP_CELSIUS)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                      tempC === RTP_CELSIUS
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    Reset to r.t.p. (20 °C)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTempC(-110)}
                    className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Cool (−110 °C)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTempC(195)}
                    className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Heat (195 °C)
                  </button>
                </div>
              </div>

              {/* Clear Grade 8 Explanation */}
              <div className="border-t border-slate-100 pt-4 space-y-2">
                <p className="text-xs font-semibold text-sky-700">
                  Why {halogen.name} behaves like this
                </p>
                <p className="text-sm text-slate-700 leading-relaxed" data-testid="stage-explanation">
                  {tempC === RTP_CELSIUS ? halogen.whyAtRtp : appearance.explanation}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Atomic Structure & Electron Gain */}
        <ElectronGainSimulator />

        {/* Section 3: Halogen Displacement Lab */}
        <DisplacementLab />

        {/* Section 3: Group VII Trends & Data Explorer */}
        <GroupTrendsSection />

        {/* Section 4: Predict the Mystery Element Mini-Quiz */}
        <MysteryQuizSection />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>Group VII Halogens Lab · Aligned with Cambridge IGCSE Chemistry (0620)</p>
          <p>r.t.p. = Room Temperature and Pressure (20 °C, 1 atm)</p>
        </div>
      </footer>
    </div>
  );
}
