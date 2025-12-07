export const FinanceContent = () => (
  <div className="grid grid-cols-[1.4fr,1fr] gap-4 items-center">
    <div>
      <p className="text-xs text-zinc-400 mb-1">Monthly Recurring Revenue</p>
      <p className="display-font text-3xl font-semibold tracking-tight text-zinc-50">
        $42,380
      </p>
      <p className="mt-1 text-xs text-emerald-400">
        ▲ +12.4% <span className="text-zinc-500">vs last month</span>
      </p>
    </div>
    <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2 text-[11px] text-zinc-200">
      <p className="flex items-center justify-between mb-1">
        <span className="text-zinc-500">Expansion</span>
        <span className="text-emerald-400">+$3.2k</span>
      </p>
      <p className="flex items-center justify-between mb-1">
        <span className="text-zinc-500">New MRR</span>
        <span className="text-emerald-400">+$5.7k</span>
      </p>
      <p className="flex items-center justify-between">
        <span className="text-zinc-500">Churn</span>
        <span className="text-rose-400">- $1.4k</span>
      </p>
    </div>
  </div>
);

export const WeatherContent = () => (
  <div className="flex items-center gap-4">
    <div className="flex-1">
      <p className="text-xs text-zinc-400 mb-1">Panama City · Now</p>
      <p className="display-font text-4xl font-semibold tracking-tight text-zinc-50">
        28°
      </p>
      <p className="mt-1 text-xs text-zinc-200">
        Partly cloudy · Feels like 32°
      </p>
      <p className="mt-1 text-[11px] text-zinc-500">
        H: 30° · L: 25° · Humidity 78%
      </p>
    </div>
    <div className="flex flex-col gap-2 text-[11px] text-zinc-200">
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2 flex items-center justify-between">
        <span className="text-zinc-500">15:00</span>
        <span className="flex items-center gap-1">
          <span className="text-base">🌤</span>
          <span>29°</span>
        </span>
      </div>
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2 flex items-center justify-between">
        <span className="text-zinc-500">18:00</span>
        <span className="flex items-center gap-1">
          <span className="text-base">🌥</span>
          <span>27°</span>
        </span>
      </div>
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2 flex items-center justify-between">
        <span className="text-zinc-500">21:00</span>
        <span className="flex items-center gap-1">
          <span className="text-base">🌙</span>
          <span>26°</span>
        </span>
      </div>
    </div>
  </div>
);

export const CryptoContent = () => (
  <div className="space-y-3">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-zinc-400 mb-0.5">BTC · Bitcoin</p>
        <p className="display-font text-3xl font-semibold tracking-tight text-zinc-50">
          $63,420
        </p>
      </div>
      <span className="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-300">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mr-1 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
        Bullish
      </span>
    </div>

    <p className="text-xs text-emerald-400">
      ▲ +3.7% <span className="text-zinc-500">24h</span>
    </p>

    <div className="grid grid-cols-3 gap-2 text-[11px] text-zinc-200">
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2">
        <p className="text-zinc-500 mb-0.5">Market cap</p>
        <p>$1.23T</p>
      </div>
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2">
        <p className="text-zinc-500 mb-0.5">24h volume</p>
        <p>$38.5B</p>
      </div>
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2">
        <p className="text-zinc-500 mb-0.5">Dominance</p>
        <p>48.2%</p>
      </div>
    </div>
  </div>
);

export const FitnessContent = () => (
  <div className="space-y-3">
    <div>
      <p className="text-xs text-zinc-400 mb-1">Today · Activity summary</p>
      <p className="display-font text-3xl font-semibold tracking-tight text-zinc-50">
        724 kcal
      </p>
      <p className="mt-1 text-xs text-emerald-400">
        84% <span className="text-zinc-500">of daily goal (860 kcal)</span>
      </p>
    </div>

    <div className="grid grid-cols-3 gap-2 text-[11px] text-zinc-200">
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2">
        <p className="text-zinc-500 mb-0.5">Workout</p>
        <p>42 min</p>
      </div>
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2">
        <p className="text-zinc-500 mb-0.5">Steps</p>
        <p>8,932</p>
      </div>
      <div className="rounded-2xl bg-black/70 border border-zinc-800 px-3 py-2">
        <p className="text-zinc-500 mb-0.5">Streak</p>
        <p>7 days</p>
      </div>
    </div>
  </div>
);
