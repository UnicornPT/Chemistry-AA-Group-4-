import { useEffect, useRef } from 'react';
import {
  AppearanceReport,
  HalogenElement,
  MatterState,
  TestableHalogenId,
} from '../chemistry/halogens';

interface HalogenVesselStageProps {
  halogen: HalogenElement;
  tempC: number;
  appearance: AppearanceReport;
}

interface Molecule {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  homeX: number;
  homeY: number;
}

const ATOM_STYLES: Record<
  TestableHalogenId,
  { fill: string; stroke: string; radius: number }
> = {
  Cl2: { fill: '#D9F99D', stroke: '#4D7C0F', radius: 7.5 },
  Br2: { fill: '#C2410C', stroke: '#7C2D12', radius: 9.5 },
  I2: { fill: '#3F3F46', stroke: '#18181B', radius: 11.5 },
};

export function HalogenVesselStage({
  halogen,
  tempC,
  appearance,
}: HalogenVesselStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<{
    id: TestableHalogenId;
    state: MatterState;
    tempC: number;
    hasVapour: boolean;
  }>({
    id: halogen.id as TestableHalogenId,
    state: appearance.state,
    tempC,
    hasVapour: appearance.hasVapourPlume,
  });

  stateRef.current = {
    id: halogen.id as TestableHalogenId,
    state: appearance.state,
    tempC,
    hasVapour: appearance.hasVapourPlume,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 260;
    const height = 220;
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const molecules: Molecule[] = [];
    const cols = 6;
    const rows = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isGasInit = appearance.state === 'Gas';
        const hx = 46 + c * 33 + (r % 2 === 0 ? 0 : 8);
        const hy = 132 + r * 20;
        const gx = 32 + ((c * 39 + r * 17) % (width - 64));
        const gy = 26 + r * 46 + (c % 2) * 14;
        molecules.push({
          x: isGasInit ? gx : hx,
          y: isGasInit ? gy : hy,
          vx: (Math.random() - 0.5) * 1.6,
          vy: (Math.random() - 0.5) * 1.6,
          angle: Math.random() * Math.PI * 2,
          va: (Math.random() - 0.5) * 0.04,
          homeX: hx,
          homeY: hy,
        });
      }
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let frameCount = 0;

    const drawFrame = () => {
      const { id, state, tempC: t, hasVapour } = stateRef.current;
      const atomStyle = ATOM_STYLES[id];
      const speedScale = Math.max(0.4, (t + 273) / 293);

      ctx.clearRect(0, 0, width, height);

      // Subtle coordinate grid background inside microscope view
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1;
      for (let gx = 26; gx < width; gx += 26) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 26; gy < height; gy += 26) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Draw liquid surface line if Liquid
      if (state === 'Liquid') {
        ctx.fillStyle =
          id === 'Br2'
            ? 'rgba(154, 52, 18, 0.12)'
            : id === 'I2'
            ? 'rgba(88, 28, 135, 0.12)'
            : 'rgba(163, 230, 53, 0.15)';
        ctx.fillRect(0, 114, width, height - 114);
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, 114);
        ctx.lineTo(width, 114);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      const padding = atomStyle.radius + 8;

      molecules.forEach((m, idx) => {
        if (!prefersReducedMotion) {
          if (state === 'Solid') {
            const amp = Math.min(2.6, 0.7 + Math.max(0, (t + 120) / 140));
            m.x = m.homeX + Math.sin(frameCount * 0.22 + idx * 1.3) * amp;
            m.y = m.homeY + Math.cos(frameCount * 0.25 + idx * 0.9) * amp;
            m.angle += 0.005 * Math.sin(frameCount * 0.05 + idx);
            // A couple of top molecules escape when subliming
            if (hasVapour && idx < 4) {
              m.y = 35 + ((frameCount * 0.8 + idx * 45) % 85);
              m.x = 45 + idx * 52 + Math.sin(frameCount * 0.06 + idx) * 14;
              m.angle += 0.04;
            }
          } else if (state === 'Liquid') {
            const isVapourParticle = hasVapour && idx < 4;
            const minY = isVapourParticle ? padding : 124;
            const maxY = isVapourParticle ? 105 : height - padding;
            const vFactor = isVapourParticle ? 1.5 * speedScale : 0.75 * speedScale;

            m.x += m.vx * vFactor;
            m.y += m.vy * vFactor;
            m.angle += m.va * vFactor;

            if (m.x < padding || m.x > width - padding) m.vx *= -1;
            if (m.y < minY || m.y > maxY) m.vy *= -1;
            m.x = Math.max(padding, Math.min(width - padding, m.x));
            m.y = Math.max(minY, Math.min(maxY, m.y));
          } else {
            // Gas: spread across entire chamber
            const vFactor = 1.9 * speedScale;
            m.x += m.vx * vFactor;
            m.y += m.vy * vFactor;
            m.angle += m.va * 1.8;

            if (m.x < padding || m.x > width - padding) m.vx *= -1;
            if (m.y < padding || m.y > height - padding) m.vy *= -1;
            m.x = Math.max(padding, Math.min(width - padding, m.x));
            m.y = Math.max(padding, Math.min(height - padding, m.y));
          }
        } else if (state === 'Gas') {
          m.x = 30 + ((idx * 41) % (width - 60));
          m.y = 26 + Math.floor(idx / 5) * 42;
        }

        // Draw diatomic X2 molecule (two bonded atoms)
        const offset = atomStyle.radius * 0.72;
        const dx = Math.cos(m.angle) * offset;
        const dy = Math.sin(m.angle) * offset;

        ctx.save();
        ctx.fillStyle = atomStyle.fill;
        ctx.strokeStyle = atomStyle.stroke;
        ctx.lineWidth = 1.6;

        ctx.beginPath();
        ctx.arc(m.x - dx, m.y - dy, atomStyle.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(m.x + dx, m.y + dy, atomStyle.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      frameCount += 1;
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [halogen.id, appearance.state]);

  const { specimenColors } = halogen;
  const isGas = appearance.state === 'Gas';
  const isLiquid = appearance.state === 'Liquid';
  const isSolid = appearance.state === 'Solid';

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch"
      data-testid="halogen-stage"
      data-halogen={halogen.id}
      data-state={appearance.state}
    >
      {/* Left: Macroscopic Sealed Flask / Gas Jar */}
      <div className="md:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <p className="text-xs font-medium text-slate-500">Macroscopic Lab Sample</p>
            <h3 className="text-lg font-semibold text-slate-900">
              {halogen.name} ({halogen.formula})
            </h3>
          </div>
          <span className="font-mono-chem text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-800 rounded-md">
            {tempC} °C
          </span>
        </div>

        {/* SVG Sealed Round-Bottom / Conical Lab Flask */}
        <div className="relative flex items-center justify-center py-2 bg-slate-50 rounded-lg border border-slate-100">
          <svg
            viewBox="0 0 240 230"
            className="w-56 h-52"
            role="img"
            aria-label={`${halogen.name} sample at ${tempC} degrees Celsius: ${appearance.label}`}
          >
            <defs>
              <clipPath id={`flask-clip-${halogen.id}`}>
                <path d="M98 34 L98 76 L46 168 Q38 184 54 196 L186 196 Q202 184 194 168 L142 76 L142 34 Z" />
              </clipPath>
              <linearGradient id={`vapour-grad-${halogen.id}`} x1="0" y1="1" x2="0" y2="0">
                <stop
                  offset="0%"
                  stopColor={specimenColors.gas}
                  stopOpacity={isGas ? specimenColors.gasOpacity + 0.15 : 0.45}
                />
                <stop
                  offset="100%"
                  stopColor={specimenColors.gas}
                  stopOpacity={isGas ? specimenColors.gasOpacity : 0.08}
                />
              </linearGradient>
            </defs>

            {/* Lab stand ring & base */}
            <rect x="34" y="204" width="172" height="8" rx="3" fill="#CBD5E1" />
            <rect x="64" y="198" width="112" height="6" rx="2" fill="#94A3B8" />

            {/* Glass interior contents */}
            <g clipPath={`url(#flask-clip-${halogen.id})`}>
              <rect x="30" y="30" width="180" height="175" fill="#FFFFFF" />

              {/* Gas fill or vapour plume */}
              {(isGas || appearance.hasVapourPlume) && (
                <rect
                  x="30"
                  y="30"
                  width="180"
                  height="175"
                  fill={`url(#vapour-grad-${halogen.id})`}
                  className="transition-opacity duration-300"
                />
              )}

              {/* Subtle rising vapour wisps when warming solid or volatile liquid */}
              {(appearance.hasVapourPlume || isGas) && (
                <g opacity={isGas ? 0.55 : 0.7}>
                  <circle cx="96" cy="118" r="14" fill={specimenColors.gas} opacity="0.28">
                    <animate
                      attributeName="cy"
                      values="145;75;145"
                      dur="4.5s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle cx="138" cy="100" r="18" fill={specimenColors.gas} opacity="0.22">
                    <animate
                      attributeName="cy"
                      values="135;65;135"
                      dur="5.2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </g>
              )}

              {/* Liquid pool */}
              {isLiquid && (
                <g>
                  <rect
                    x="30"
                    y="152"
                    width="180"
                    height="50"
                    fill={specimenColors.liquid}
                    opacity="0.9"
                  />
                  <ellipse
                    cx="120"
                    cy="152"
                    rx="72"
                    ry="5"
                    fill={specimenColors.solidHighlight}
                    opacity="0.7"
                  />
                </g>
              )}

              {/* Solid crystals at bottom */}
              {isSolid && (
                <g>
                  <polygon
                    points="62,196 76,174 92,184 104,168 122,182 138,166 156,180 176,196"
                    fill={specimenColors.solid}
                  />
                  <polygon
                    points="78,196 90,178 106,196"
                    fill={specimenColors.solidHighlight}
                    opacity="0.75"
                  />
                  <polygon
                    points="126,196 140,172 158,196"
                    fill={specimenColors.solidHighlight}
                    opacity="0.65"
                  />
                  <polygon
                    points="54,196 66,182 80,196"
                    fill={specimenColors.solid}
                  />
                  <polygon
                    points="154,196 168,180 184,196"
                    fill={specimenColors.solid}
                  />
                </g>
              )}
            </g>

            {/* Rubber stopper */}
            <path d="M94 20 L146 20 L141 38 L99 38 Z" fill="#475569" />
            <rect x="92" y="16" width="56" height="6" rx="2" fill="#334155" />

            {/* Flask glass outline & shine */}
            <path
              d="M98 34 L98 76 L46 168 Q38 184 54 196 L186 196 Q202 184 194 168 L142 76 L142 34"
              fill="none"
              stroke="#64748B"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M105 44 L105 78 L64 156"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.65"
            />
          </svg>
        </div>

        {/* Explicit State + Colour Label (No Hue-Only Signaling) */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-slate-900">{appearance.label}</span>
          <span className="font-mono-chem text-xs font-medium text-slate-600">
            State: {appearance.state}
          </span>
        </div>
      </div>

      {/* Right: Particle Model Canvas + Outer Shell Diagram */}
      <div className="md:col-span-6 flex flex-col gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div>
              <p className="text-xs font-medium text-slate-500">Particle Arrangement</p>
              <h3 className="text-base font-semibold text-slate-900">
                Diatomic {halogen.formula} Molecules
              </h3>
            </div>
            <span className="font-mono-chem text-xs text-slate-500">
              Mᵣ = {halogen.relativeMolecularMass}
            </span>
          </div>

          <div className="flex items-center justify-center bg-slate-50 border border-slate-100 rounded-lg overflow-hidden">
            <canvas
              ref={canvasRef}
              width={260}
              height={220}
              data-testid="particle-canvas"
              className="w-full max-w-[260px] h-[200px] object-contain"
              aria-label={`Animated particle view showing ${halogen.formula} diatomic molecules in ${appearance.state} state`}
            />
          </div>

          <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
            {halogen.diatomicNote}
          </p>
        </div>

        {/* Atomic Shell Summary */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4">
          <svg
            viewBox="0 0 92 92"
            className="w-20 h-20 shrink-0"
            role="img"
            aria-label={`Electron shell model for ${halogen.symbol}: ${halogen.shells.join(', ')}`}
          >
            <circle cx="46" cy="46" r="10" fill="#0284C7" />
            <text
              x="46"
              y="49.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {halogen.symbol}
            </text>
            {halogen.shells.map((electronCount, sIdx) => {
              const r = 16 + sIdx * 6.5;
              const isOuter = sIdx === halogen.shells.length - 1;
              return (
                <g key={sIdx}>
                  <circle
                    cx="46"
                    cy="46"
                    r={r}
                    fill="none"
                    stroke={isOuter ? '#0284C7' : '#CBD5E1'}
                    strokeWidth={isOuter ? 1.5 : 1}
                  />
                  {isOuter &&
                    Array.from({ length: electronCount }).map((_, eIdx) => {
                      const angle = (eIdx / electronCount) * Math.PI * 2 - Math.PI / 2;
                      const ex = 46 + Math.cos(angle) * r;
                      const ey = 46 + Math.sin(angle) * r;
                      return <circle key={eIdx} cx={ex} cy={ey} r="2.2" fill="#0284C7" />;
                    })}
                </g>
              );
            })}
          </svg>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Electron Configuration</p>
            <p className="font-mono-chem text-sm font-semibold text-slate-900 mt-0.5">
              {halogen.shells.join(', ')} · {halogen.shells.length} shells
            </p>
            <p className="text-xs text-slate-600 mt-1 leading-snug">
              7 outer-shell electrons (needs 1 electron to fill its outer shell).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
