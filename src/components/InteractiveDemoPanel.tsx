import { useState } from 'react';
import { Check } from 'lucide-react';
import type { InteractiveDemoKey } from '../data/portfolioData';

interface InteractiveDemoPanelProps {
  demoKey: InteractiveDemoKey;
}

export function InteractiveDemoPanel({ demoKey }: InteractiveDemoPanelProps) {
  // 1. Collector Market state
  const [selectedLot, setSelectedLot] = useState(0);
  const [bids, setBids] = useState<number[]>([1420, 890, 2150]);

  // 2. Gym state
  const [weightKg, setWeightKg] = useState(72);
  const [heightCm, setHeightCm] = useState(175);
  const [planCycle, setPlanCycle] = useState<'monthly' | 'annual'>('monthly');

  // 3. Saloon state
  const [selectedService, setSelectedService] = useState('Precision Cut & Style');
  const [selectedSlot, setSelectedSlot] = useState('14:30');
  const [saloonBooked, setSaloonBooked] = useState(false);

  // 4. Gaming state
  const [gameTitle, setGameTitle] = useState<'Valorant' | 'CS2'>('Valorant');
  const [registeredSquad, setRegisteredSquad] = useState(false);

  // 5. Canvas state
  const [snapGrid, setSnapGrid] = useState<'8px' | '16px'>('8px');
  const [showGuides, setShowGuides] = useState(true);

  if (demoKey === 'collector') {
    const lots = [
      { title: 'Signed Match Jersey #7', grade: 'COA Verified', seller: 'CR7Vault' },
      { title: '2003 Rookie Graded Card', grade: 'PSA 10 Gem', seller: 'CardArchive' },
      { title: 'Limited Golden Boot Print', grade: 'Edition 07/50', seller: 'StudioSeven' },
    ];

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#0A0D13] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            Interactive Auction &amp; Provenance Preview
          </h4>
          <span className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
            Escrow Protected
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          {lots.map((lot, idx) => (
            <button
              key={lot.title}
              type="button"
              onClick={() => setSelectedLot(idx)}
              className={`rounded-lg border p-3 text-left transition-colors ${
                selectedLot === idx
                  ? 'border-[#2563EB] bg-[#2563EB]/10'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-[#11151F] dark:hover:border-white/25'
              }`}
            >
              <p className="text-xs font-medium text-slate-900 dark:text-white">{lot.title}</p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-[#94A3B8]">
                {lot.grade} · {lot.seller}
              </p>
              <p className="mt-2 font-mono text-sm font-semibold tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                ${bids[idx].toLocaleString()}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-white/10">
          <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
            Selected lot current bid:{' '}
            <span className="font-mono font-semibold tabular-nums text-slate-950 dark:text-white">
              ${bids[selectedLot].toLocaleString()}
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              setBids((prev) => prev.map((val, i) => (i === selectedLot ? val + 50 : val)))
            }
            className="rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            Place +$50 Sample Bid
          </button>
        </div>
      </div>
    );
  }

  if (demoKey === 'gym') {
    const heightM = Math.max(heightCm / 100, 1);
    const bmi = (weightKg / (heightM * heightM)).toFixed(1);
    const proteinTarget = Math.round(weightKg * 1.8);

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#0A0D13] sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            Membership &amp; BMI Planner Preview
          </h4>
          <div className="flex items-center gap-1 rounded-lg bg-slate-200 p-1 dark:bg-[#141824]">
            <button
              type="button"
              onClick={() => setPlanCycle('monthly')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                planCycle === 'monthly'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setPlanCycle('annual')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                planCycle === 'annual'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              Annual (-20%)
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-3">
            <label className="block text-xs text-slate-600 dark:text-[#94A3B8]">
              Weight:{' '}
              <span className="font-mono tabular-nums text-slate-950 dark:text-white">
                {weightKg} kg
              </span>
              <input
                type="range"
                min={45}
                max={130}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#2563EB]"
              />
            </label>
            <label className="block text-xs text-slate-600 dark:text-[#94A3B8]">
              Height:{' '}
              <span className="font-mono tabular-nums text-slate-950 dark:text-white">
                {heightCm} cm
              </span>
              <input
                type="range"
                min={145}
                max={205}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#2563EB]"
              />
            </label>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 dark:border-white/10 dark:bg-[#11151F]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-[#94A3B8]">Estimated BMI</span>
              <span className="font-mono text-sm font-semibold tabular-nums text-slate-950 dark:text-white">
                {bmi}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-[#94A3B8]">Daily Protein Goal</span>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                {proteinTarget} g
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-xs dark:border-white/10">
              <span className="text-slate-500 dark:text-[#94A3B8]">Pro Coaching Pass</span>
              <span className="font-mono font-semibold tabular-nums text-slate-950 dark:text-white">
                {planCycle === 'monthly' ? 'NPR 4,500 / mo' : 'NPR 3,600 / mo'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (demoKey === 'saloon') {
    const services = ['Precision Cut & Style', 'Bridal & Glam Makeup', 'Keratin Ritual'];
    const slots = ['11:00', '13:00', '14:30', '16:15', '18:00'];

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#0A0D13] sm:p-5">
        <h4 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
          Quick Chair Reservation Preview
        </h4>
        <div className="mb-3 flex flex-wrap gap-2">
          {services.map((service) => (
            <button
              key={service}
              type="button"
              onClick={() => {
                setSelectedService(service);
                setSaloonBooked(false);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedService === service
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#11151F] dark:text-[#CBD5E1] dark:hover:border-white/25'
              }`}
            >
              {service}
            </button>
          ))}
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => {
                setSelectedSlot(slot);
                setSaloonBooked(false);
              }}
              className={`rounded-md border px-2.5 py-1.5 font-mono text-xs tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                selectedSlot === slot
                  ? 'border-[#2563EB] bg-[#2563EB]/15 text-slate-950 dark:border-[#60A5FA] dark:bg-[#2563EB]/20 dark:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:text-slate-950 dark:border-white/10 dark:bg-[#11151F] dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-white/10">
          <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
            {saloonBooked ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-[#34D399]">
                <Check className="h-3.5 w-3.5" />
                Reserved {selectedService} at {selectedSlot}
              </span>
            ) : (
              <span>
                Selected:{' '}
                <strong className="text-slate-950 dark:text-white">{selectedService}</strong> ·{' '}
                {selectedSlot}
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={() => setSaloonBooked(true)}
            className="rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            {saloonBooked ? 'Slot Held' : 'Hold Chair Slot'}
          </button>
        </div>
      </div>
    );
  }

  if (demoKey === 'gaming') {
    const matches =
      gameTitle === 'Valorant'
        ? [
            { teamA: 'Kathmandu Five', scoreA: 13, teamB: 'Pokhara Pulse', scoreB: 9, round: 'Semi-Final 1' },
            { teamA: 'Himalaya Core', scoreA: 13, teamB: 'Lalitpur Vex', scoreB: 11, round: 'Semi-Final 2' },
          ]
        : [
            { teamA: 'Everest Aim', scoreA: 16, teamB: 'Apex Unit', scoreB: 12, round: 'Semi-Final 1' },
            { teamA: 'Nova Squad', scoreA: 16, teamB: 'Delta Zero', scoreB: 14, round: 'Semi-Final 2' },
          ];

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#0A0D13] sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            Live Tournament Bracket Preview
          </h4>
          <div className="flex items-center gap-1 rounded-lg bg-slate-200 p-1 dark:bg-[#141824]">
            {(['Valorant', 'CS2'] as const).map((title) => (
              <button
                key={title}
                type="button"
                onClick={() => setGameTitle(title)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  gameTitle === title
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-[#94A3B8] dark:hover:text-white'
                }`}
              >
                {title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {matches.map((match) => (
            <div
              key={match.round}
              className="rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-white/10 dark:bg-[#11151F]"
            >
              <p className="mb-2 text-[11px] text-slate-500 dark:text-[#94A3B8]">{match.round}</p>
              <div className="flex items-center justify-between py-1">
                <span className="font-medium text-slate-900 dark:text-white">{match.teamA}</span>
                <span className="font-mono font-semibold tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                  {match.scoreA}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 py-1 dark:border-white/10">
                <span className="text-slate-600 dark:text-[#94A3B8]">{match.teamB}</span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-[#94A3B8]">
                  {match.scoreB}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-white/10">
          <span className="text-xs text-slate-600 dark:text-[#94A3B8]">
            {registeredSquad ? 'Sample squad added to Qualifier Pool.' : '32 squad slots · Knockout format'}
          </span>
          <button
            type="button"
            onClick={() => setRegisteredSquad((prev) => !prev)}
            className="rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            {registeredSquad ? 'Squad Registered' : 'Register Sample Squad'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#0A0D13] sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
          Canvas Snap &amp; Alignment Controls
        </h4>
        <div className="flex items-center gap-1 rounded-lg bg-slate-200 p-1 dark:bg-[#141824]">
          {(['8px', '16px'] as const).map((gridSize) => (
            <button
              key={gridSize}
              type="button"
              onClick={() => setSnapGrid(gridSize)}
              className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                snapGrid === gridSize
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              {gridSize} Grid
            </button>
          ))}
        </div>
      </div>

      <div className="relative rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#11151F]">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-600 dark:text-[#94A3B8]">
            Active Snap: <strong className="font-mono text-slate-950 dark:text-white">{snapGrid}</strong>
          </span>
          <button
            type="button"
            onClick={() => setShowGuides((prev) => !prev)}
            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-white/12 dark:bg-[#0A0D13] dark:text-[#E2E8F0]"
          >
            {showGuides ? 'Hide Guides' : 'Show Guides'}
          </button>
        </div>
        <div
          className={`mt-3 rounded-lg border p-3 text-xs ${
            showGuides
              ? 'border-dashed border-[#2563EB] bg-[#2563EB]/10 text-slate-900 dark:text-white'
              : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-white/10 dark:bg-[#0A0D13] dark:text-[#94A3B8]'
          }`}
        >
          Frame 01 · Responsive Container ({snapGrid} snap {showGuides ? '· Guides Visible' : '· Clean View'})
        </div>
      </div>
    </div>
  );
}
