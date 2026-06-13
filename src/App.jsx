import { useState } from "react";
import { Home, MapPin, CheckCircle2, Plus, Trash2, Info, Calculator, ArrowRight, LogOut, ScanSearch, GitCompare, ChevronDown, Train, Clock, Wallet, TrendingUp } from "lucide-react";

// ===== palette (inline styles so it renders identically in preview + Cursor) =====
const C = {
  bg: "#060816", card: "rgba(14,18,34,0.88)", card2: "rgba(20,26,45,0.92)",
  text: "#F4F7FB", sub: "#97A0B5", mint: "#65F0C8", teal: "#2DD4BF", blue: "#4F8CFF",
  amber: "#F8BF5A", red: "#FF7B8F", border: "rgba(255,255,255,0.08)", borderHover: "rgba(101,240,200,0.5)",
};

// ===== reference data (approximate SG figures, 2024-25) =====
const REGIONS = [
  { name: "Central / Prime", areas: ["Orchard / River Valley", "Novena / Newton", "Tanjong Pagar / CBD", "Bugis / City Hall", "Tiong Bahru"] },
  { name: "City Fringe", areas: ["Queenstown / Commonwealth", "Holland Village / Bukit Timah", "Toa Payoh / Bishan", "Kallang / Geylang", "Katong / Joo Chiat"] },
  { name: "West", areas: ["Clementi / Dover", "Jurong East / Boon Lay", "Bukit Batok / Bukit Panjang"] },
  { name: "East", areas: ["Tampines / Bedok", "Pasir Ris", "Paya Lebar / MacPherson"] },
  { name: "North / North-East", areas: ["Serangoon", "Ang Mo Kio / Hougang", "Sengkang / Punggol", "Woodlands / Yishun"] },
];
const TYPES = ["Common room", "Master room", "Studio / 1-room", "Whole unit (2BR+)"];
const BENCH = {
  "Orchard / River Valley": { "Common room": [1400, 1900], "Master room": [1900, 2600], "Studio / 1-room": [3200, 4500], "Whole unit (2BR+)": [4500, 7000] },
  "Novena / Newton": { "Common room": [1300, 1750], "Master room": [1750, 2400], "Studio / 1-room": [3000, 4200], "Whole unit (2BR+)": [4200, 6200] },
  "Tanjong Pagar / CBD": { "Common room": [1350, 1800], "Master room": [1800, 2500], "Studio / 1-room": [3100, 4300], "Whole unit (2BR+)": [4300, 6500] },
  "Bugis / City Hall": { "Common room": [1300, 1750], "Master room": [1750, 2400], "Studio / 1-room": [3000, 4200], "Whole unit (2BR+)": [4200, 6000] },
  "Tiong Bahru": { "Common room": [1250, 1650], "Master room": [1650, 2300], "Studio / 1-room": [2900, 4000], "Whole unit (2BR+)": [4000, 5800] },
  "Queenstown / Commonwealth": { "Common room": [1000, 1400], "Master room": [1400, 1900], "Studio / 1-room": [2700, 3600], "Whole unit (2BR+)": [3600, 5200] },
  "Holland Village / Bukit Timah": { "Common room": [1200, 1600], "Master room": [1600, 2200], "Studio / 1-room": [3000, 4200], "Whole unit (2BR+)": [4000, 5800] },
  "Toa Payoh / Bishan": { "Common room": [950, 1350], "Master room": [1350, 1850], "Studio / 1-room": [2500, 3400], "Whole unit (2BR+)": [3400, 4800] },
  "Kallang / Geylang": { "Common room": [950, 1350], "Master room": [1300, 1800], "Studio / 1-room": [2400, 3300], "Whole unit (2BR+)": [3300, 4700] },
  "Katong / Joo Chiat": { "Common room": [1000, 1400], "Master room": [1400, 1900], "Studio / 1-room": [2600, 3500], "Whole unit (2BR+)": [3500, 5000] },
  "Clementi / Dover": { "Common room": [1000, 1400], "Master room": [1400, 1900], "Studio / 1-room": [2600, 3500], "Whole unit (2BR+)": [3500, 5000] },
  "Jurong East / Boon Lay": { "Common room": [800, 1150], "Master room": [1150, 1600], "Studio / 1-room": [2100, 2900], "Whole unit (2BR+)": [2900, 4100] },
  "Bukit Batok / Bukit Panjang": { "Common room": [800, 1100], "Master room": [1100, 1500], "Studio / 1-room": [2000, 2700], "Whole unit (2BR+)": [2700, 3800] },
  "Tampines / Bedok": { "Common room": [800, 1150], "Master room": [1150, 1600], "Studio / 1-room": [2100, 2900], "Whole unit (2BR+)": [2900, 4100] },
  "Pasir Ris": { "Common room": [750, 1050], "Master room": [1050, 1450], "Studio / 1-room": [1900, 2600], "Whole unit (2BR+)": [2600, 3700] },
  "Paya Lebar / MacPherson": { "Common room": [900, 1250], "Master room": [1250, 1700], "Studio / 1-room": [2300, 3100], "Whole unit (2BR+)": [3100, 4400] },
  "Serangoon": { "Common room": [850, 1200], "Master room": [1200, 1650], "Studio / 1-room": [2200, 3000], "Whole unit (2BR+)": [3000, 4200] },
  "Ang Mo Kio / Hougang": { "Common room": [800, 1150], "Master room": [1150, 1550], "Studio / 1-room": [2100, 2800], "Whole unit (2BR+)": [2800, 3900] },
  "Sengkang / Punggol": { "Common room": [750, 1050], "Master room": [1050, 1450], "Studio / 1-room": [1900, 2600], "Whole unit (2BR+)": [2600, 3700] },
  "Woodlands / Yishun": { "Common room": [700, 1000], "Master room": [1000, 1400], "Studio / 1-room": [1800, 2500], "Whole unit (2BR+)": [2500, 3500] },
};
// rough public-transport minutes from each area to the CBD (Raffles Place)
const AREA_CBD = {
  "Orchard / River Valley": 8, "Novena / Newton": 12, "Tanjong Pagar / CBD": 5, "Bugis / City Hall": 6, "Tiong Bahru": 10,
  "Queenstown / Commonwealth": 15, "Holland Village / Bukit Timah": 20, "Toa Payoh / Bishan": 18, "Kallang / Geylang": 12, "Katong / Joo Chiat": 18,
  "Clementi / Dover": 25, "Jurong East / Boon Lay": 35, "Bukit Batok / Bukit Panjang": 33,
  "Tampines / Bedok": 30, "Pasir Ris": 38, "Paya Lebar / MacPherson": 15,
  "Serangoon": 22, "Ang Mo Kio / Hougang": 28, "Sengkang / Punggol": 38, "Woodlands / Yishun": 42,
};
const DESTS = {
  "CBD / Raffles Place": 0, "SMU / City Hall": 5, "Orchard": 8, "SIM (Clementi)": 25,
  "NUS (Kent Ridge)": 28, "one-north / Buona Vista": 22, "NTU (Jurong West)": 45, "Jurong East": 35, "Changi Airport": 40,
};
const commuteEstimate = (area, dest) => Math.max(10, Math.round((AREA_CBD[area] + DESTS[dest]) / 2 + 8));
const transportFromCommute = (min) => Math.round(30 + min * 1.3);
const commuteHours = (min) => Math.round((min * 2 * 22) / 60);

const FAQS = [
  { q: "What is RentSmart SG?", a: "A free tool that helps renters in Singapore check the true cost of a place, see if the price is fair, factor in commute, and avoid scams." },
  { q: "Is the price & commute data accurate?", a: "Market ranges and commute times are rough 2024-25 estimates for guidance. Verify against PropertyGuru / 99.co and a maps app before deciding." },
  { q: "Do I need an account?", a: "This demo lets you in with any email. Secure verification is coming next." },
  { q: "Is my data saved?", a: "In this demo, everything stays in your browser and is not stored or shared." },
  { q: "Who is this for?", a: "Students, young professionals, and anyone renting a room or unit in Singapore who wants a fair deal." },
];
const STEPS = [
  { n: "01", icon: Calculator, title: "Enter a place", desc: "Add the rent, area, room type, costs and where you commute to." },
  { n: "02", icon: ScanSearch, title: "See the analysis", desc: "True monthly cost, a deal score, market position and commute breakdown." },
  { n: "03", icon: GitCompare, title: "Compare & decide", desc: "Compare places side by side and follow the signing checklist." },
];

const blankForm = (area = "Clementi / Dover") => ({ name: "", area, type: "Common room", rent: "", deposit: "1", agentFee: "0", dest: "SIM (Clementi)", commute: String(commuteEstimate(area, "SIM (Clementi)")), utilIncluded: false, utilities: "120" });

function analyze(f) {
  const rent = Number(f.rent) || 0;
  const utilities = f.utilIncluded ? 0 : Number(f.utilities) || 0;
  const commute = Number(f.commute) || 0;
  const transport = transportFromCommute(commute);
  const deposit = Number(f.deposit) || 0;
  const agentFee = Number(f.agentFee) || 0;
  const monthly = rent + utilities + transport;
  const depositAmt = rent * deposit;
  const upfront = depositAmt + rent + agentFee;
  const range = BENCH[f.area]?.[f.type] || [0, 0];
  const [min, max] = range;
  let score = 70, pos = 0.5;
  if (rent && max > min) { pos = (rent - min) / (max - min); score = Math.round(95 - pos * 45); score = Math.max(8, Math.min(99, score)); }
  let tier;
  if (!rent) tier = { msg: "Enter a rent to analyze", note: "We'll compare it to the market range for this area & room type.", color: C.sub };
  else if (score >= 80) tier = { msg: "Strong value for this area", note: "Priced at or below the typical range — a good catch.", color: C.mint };
  else if (score >= 65) tier = { msg: "Reasonably priced", note: "Sits within the normal range for this area & room type.", color: C.teal };
  else if (score >= 50) tier = { msg: "Acceptable, but compare first", note: "Slightly high — check a few alternatives before committing.", color: C.amber };
  else tier = { msg: "Higher than the local range", note: "Above what's typical here. Negotiate or keep looking.", color: C.red };
  const marketStatus = !rent ? "—" : rent < min ? "Good value" : rent <= max ? "Competitive" : "Expensive";
  return { rent, utilities, transport, commute, deposit, agentFee, monthly, depositAmt, upfront, min, max, score, pos, tier, marketStatus, hours: commuteHours(commute) };
}

// ===== shared UI =====
const surface = (bg = C.card) => ({ background: bg, border: `1px solid ${C.border}`, borderRadius: 20 });
function Eyebrow({ children }) { return <p style={{ color: C.mint, letterSpacing: "0.18em" }} className="text-[11px] font-semibold uppercase">{children}</p>; }

function Field({ label, children }) {
  return (<div><label style={{ color: C.sub }} className="mb-1.5 block text-xs font-medium">{label}</label>{children}</div>);
}
function inputStyle() { return { background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, borderRadius: 12, color: C.text, height: 48 }; }

function Ring({ score, color }) {
  const r = 54, circ = 2 * Math.PI * r, off = circ * (1 - (score || 0) / 100);
  return (
    <svg width="132" height="132" viewBox="0 0 132 132" role="img" aria-label={`Deal score ${score} out of 100`}>
      <circle cx="66" cy="66" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
      <circle cx="66" cy="66" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={off} transform="rotate(-90 66 66)" style={{ transition: "stroke-dashoffset 0.6s ease, stroke 0.4s ease" }} />
      <text x="66" y="62" textAnchor="middle" fontSize="30" fontWeight="700" fill={C.text}>{score || 0}</text>
      <text x="66" y="84" textAnchor="middle" fontSize="11" fill={C.sub}>/ 100</text>
    </svg>
  );
}

function MarketBar({ min, max, rent }) {
  if (!min) return null;
  const lo = min * 0.75, hi = max * 1.25;
  const pct = (v) => Math.max(0, Math.min(100, ((v - lo) / (hi - lo)) * 100));
  const minP = pct(min), maxP = pct(max), rentP = rent ? pct(rent) : 0;
  return (
    <div>
      <div className="relative mt-2 h-2.5 w-full rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="absolute h-2.5 rounded-full" style={{ left: `${minP}%`, width: `${maxP - minP}%`, background: "rgba(101,240,200,0.35)" }} />
        {rent > 0 && <div className="absolute -top-1 h-4.5 w-1.5 rounded-full" style={{ left: `calc(${rentP}% - 3px)`, height: 18, background: C.text, transition: "left 0.5s ease" }} />}
      </div>
      <div className="mt-2 flex justify-between text-[11px]" style={{ color: C.sub }}>
        <span>Below</span><span>Typical S${min.toLocaleString()}–{max.toLocaleString()}</span><span>Above</span>
      </div>
    </div>
  );
}

// ===== Landing & Login (kept) =====
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-zinc-800">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-4 text-left">
        <span className="font-medium text-zinc-100">{q}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-emerald-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="pb-4 text-sm leading-relaxed text-zinc-400">{a}</p>}
    </div>
  );
}
function Landing({ go }) {
  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <nav className="sticky top-0 z-10 border-b border-zinc-900 bg-black/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2 font-bold tracking-tight"><Home className="h-5 w-5 text-emerald-400" /> RentSmart SG</div>
          <div className="hidden items-center gap-6 text-sm text-zinc-400 sm:flex"><a href="#how" className="hover:text-emerald-400">How it works</a><a href="#faq" className="hover:text-emerald-400">FAQ</a></div>
          <button onClick={() => go("login")} className="rounded-full bg-emerald-500 px-4 py-1.5 text-sm font-semibold text-black hover:bg-emerald-400">Log in</button>
        </div>
      </nav>
      <section className="mx-auto max-w-5xl px-5 pt-16 pb-14 text-center sm:pt-24">
        <p className="mb-5 inline-block rounded-full border border-emerald-500/40 px-3 py-1 font-mono text-xs tracking-widest text-emerald-400">DEMO · ILLUSTRATIVE DATA</p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Rent smart in Singapore.</h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-zinc-400 sm:text-lg">Know your true monthly cost, factor in your commute, check if the price is fair — before you sign.</p>
        <button onClick={() => go("login")} className="mt-9 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-black hover:bg-emerald-400 active:scale-95">Get started <ArrowRight className="h-4 w-4" /></button>
        <div className="mx-auto mt-12 max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-3 text-left">
          <div className="mb-3 flex items-center gap-1.5 px-1"><span className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><span className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><span className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><span className="ml-3 rounded-md bg-zinc-900 px-3 py-0.5 font-mono text-xs text-zinc-500">rentsmart.sg/app</span></div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="flex items-center gap-1 text-xs text-zinc-500"><MapPin className="h-3 w-3" /> Tampines · Master room</p>
            <p className="mt-2 text-xs text-zinc-500">True monthly cost</p>
            <p className="text-2xl font-bold">S$1,420<span className="text-sm font-normal text-zinc-500">/mo</span></p>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-emerald-800 bg-emerald-950 px-3 py-1.5 text-xs font-semibold text-emerald-300"><CheckCircle2 className="h-3.5 w-3.5" /> Deal score 82</div>
          </div>
        </div>
      </section>
      <section id="how" className="mx-auto max-w-5xl px-5 py-16">
        <div className="mb-10 text-center"><h2 className="text-3xl font-bold sm:text-4xl">How it works</h2><p className="mt-3 text-zinc-400">Three steps, before you sign.</p></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STEPS.map((s) => { const Icon = s.icon; return (
            <div key={s.n} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition hover:border-emerald-500/50">
              <div className="mb-4 flex items-center justify-between"><span className="font-mono text-sm text-emerald-400">{s.n}</span><Icon className="h-5 w-5 text-emerald-400" /></div>
              <h3 className="text-lg font-semibold">{s.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.desc}</p>
            </div> ); })}
        </div>
      </section>
      <section id="faq" className="mx-auto max-w-3xl px-5 py-16">
        <div className="mb-8 text-center"><h2 className="text-3xl font-bold sm:text-4xl">FAQ</h2><p className="mt-3 text-zinc-400">Everything you need to know.</p></div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 px-6">{FAQS.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}</div>
      </section>
      <footer className="border-t border-zinc-900 py-8 text-center font-mono text-xs tracking-wider text-zinc-600">Built for renters · Singapore · Demo</footer>
    </div>
  );
}
function Login({ go, onAuth }) {
  const [email, setEmail] = useState("");
  const tags = ["SIM", "NUS", "NTU", "Tampines", "Clementi", "Jurong", "Woodlands", "Bishan"];
  return (
    <div className="flex min-h-screen flex-col bg-white md:flex-row">
      <div className="flex w-full flex-col px-6 py-6 md:w-1/2 md:px-14">
        <button onClick={() => go("landing")} className="flex items-center gap-2 text-sm text-zinc-500 hover:text-emerald-600">← Back</button>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <div className="mb-8 flex items-center gap-2 text-lg font-bold text-zinc-900"><Home className="h-6 w-6 text-emerald-600" /> RentSmart SG</div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Sign in or Create an Account</h1>
          <p className="mt-2 text-sm text-zinc-500">Enter your email to sign in or create an account</p>
          <button onClick={onAuth} className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-300 bg-white py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50">
            <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
            Continue with Google
          </button>
          <div className="my-6 flex items-center gap-3 text-xs text-zinc-400"><div className="h-px flex-1 bg-zinc-200" /> Or continue with <div className="h-px flex-1 bg-zinc-200" /></div>
          <label className="mb-1.5 block text-sm font-medium text-zinc-700">Email address</label>
          <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
          <button onClick={onAuth} className="mt-4 w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.99]">Continue</button>
          <p className="mt-4 text-center text-xs leading-relaxed text-zinc-400">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
          <p className="mt-4 flex items-start gap-1.5 rounded-lg bg-zinc-100 p-3 text-xs leading-relaxed text-zinc-500"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Demo mode: any email enters the app. Secure verification is coming next.</p>
        </div>
      </div>
      <div className="relative hidden w-1/2 flex-col justify-center bg-black px-14 text-zinc-100 md:flex">
        <div className="absolute right-10 top-8"><div className="rounded-full border border-emerald-500/40 px-3 py-1 font-mono text-xs tracking-widest text-emerald-400">RentSmart SG</div></div>
        <h2 className="max-w-md text-4xl font-bold leading-tight">Rent smart, <span className="text-emerald-400">not expensive.</span></h2>
        <p className="mt-4 max-w-md text-zinc-400">Join renters across Singapore making confident rental decisions.</p>
        <div className="mt-10 flex max-w-md flex-wrap gap-3">{tags.map((t) => <span key={t} className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm text-zinc-300">{t}</span>)}</div>
      </div>
    </div>
  );
}

// ===== Premium dashboard tool =====
function RentTool({ go }) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(blankForm());
  const set = (k, v) => setForm((f) => {
    const nf = { ...f, [k]: v };
    if (k === "area") nf.commute = String(commuteEstimate(v, f.dest));
    if (k === "dest") nf.commute = String(commuteEstimate(f.area, v));
    return nf;
  });
  const a = analyze(form);
  const addRoom = () => { if (!a.rent) return; setRooms((r) => [...r, { id: Date.now(), name: form.name.trim() || `${form.area} ${form.type}`, area: form.area, type: form.type, dest: form.dest, ...a }]); };
  const remove = (id) => setRooms((r) => r.filter((x) => x.id !== id));
  const minMonthly = rooms.length ? Math.min(...rooms.map((r) => r.monthly)) : 0;

  const sel = { ...inputStyle() };
  const cur = (n) => "S$" + n.toLocaleString();

  return (
    <div className="min-h-screen px-4 py-6" style={{ background: C.bg, color: C.text }}>
      <div className="mx-auto max-w-6xl">
        {/* header */}
        <div className="mb-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between" style={surface()}>
          <div>
            <div className="mb-1 flex items-center gap-2"><Home className="h-5 w-5" style={{ color: C.mint }} /><span className="font-bold">Rent Helper</span></div>
            <Eyebrow>Smart rent analysis</Eyebrow>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Know the real cost before you rent.</h1>
            <p className="mt-1 text-sm" style={{ color: C.sub }}>Calculates the true monthly cost of renting in Singapore — rent, utilities, transport, deposits, fees and your commute.</p>
          </div>
          <button onClick={() => go("landing")} className="flex shrink-0 items-center gap-1.5 self-start rounded-xl px-3 py-2 text-xs" style={{ border: `1px solid ${C.border}`, color: C.sub }}><LogOut className="h-3.5 w-3.5" />Sign out</button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT: form */}
          <div className="lg:col-span-7">
            <div className="p-6" style={surface()}>
              <div className="mb-5 flex items-center justify-between">
                <div><Eyebrow>Input</Eyebrow><h2 className="mt-1 text-lg font-semibold">Add a rental</h2></div>
                <span className="rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: "rgba(101,240,200,0.12)", color: C.mint }}>Live preview</span>
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-wide" style={{ color: C.sub }}>Property</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2"><Field label="Nickname"><input style={inputStyle()} className="w-full px-3 text-sm outline-none" placeholder="e.g. Tampines master room" value={form.name} onChange={(e) => set("name", e.target.value)} /></Field></div>
                <Field label="Area"><select style={sel} className="w-full px-3 text-sm outline-none" value={form.area} onChange={(e) => set("area", e.target.value)}>{REGIONS.map((reg) => <optgroup key={reg.name} label={reg.name}>{reg.areas.map((ar) => <option key={ar} value={ar}>{ar}</option>)}</optgroup>)}</select></Field>
                <Field label="Room type"><select style={sel} className="w-full px-3 text-sm outline-none" value={form.type} onChange={(e) => set("type", e.target.value)}>{TYPES.map((ty) => <option key={ty} value={ty}>{ty}</option>)}</select></Field>
                <div className="sm:col-span-2"><Field label="Monthly rent (S$)"><input type="number" style={inputStyle()} className="w-full px-3 text-sm outline-none" placeholder="1200" value={form.rent} onChange={(e) => set("rent", e.target.value)} /></Field></div>
              </div>

              <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wide" style={{ color: C.sub }}>Commute & additional costs</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Commute to"><select style={sel} className="w-full px-3 text-sm outline-none" value={form.dest} onChange={(e) => set("dest", e.target.value)}>{Object.keys(DESTS).map((d) => <option key={d} value={d}>{d}</option>)}</select></Field>
                <Field label="Commute time (min, est.)"><input type="number" style={inputStyle()} className="w-full px-3 text-sm outline-none" value={form.commute} onChange={(e) => set("commute", e.target.value)} /></Field>
                <Field label="Deposit (months)"><input type="number" style={inputStyle()} className="w-full px-3 text-sm outline-none" value={form.deposit} onChange={(e) => set("deposit", e.target.value)} /></Field>
                <Field label="Agent fee (one-time, S$)"><input type="number" style={inputStyle()} className="w-full px-3 text-sm outline-none" value={form.agentFee} onChange={(e) => set("agentFee", e.target.value)} /></Field>
                <Field label="Utilities est. (S$/mo)"><input type="number" style={inputStyle()} className="w-full px-3 text-sm outline-none" disabled={form.utilIncluded} value={form.utilIncluded ? 0 : form.utilities} onChange={(e) => set("utilities", e.target.value)} /></Field>
                <label className="flex cursor-pointer items-center gap-2 self-end pb-3"><input type="checkbox" checked={form.utilIncluded} onChange={(e) => set("utilIncluded", e.target.checked)} style={{ accentColor: C.mint }} className="h-4 w-4" /><span className="text-sm" style={{ color: C.sub }}>Utilities already included</span></label>
              </div>
              <button onClick={addRoom} className="mt-5 w-full rounded-xl py-3 text-sm font-semibold text-black active:scale-[0.99]" style={{ background: `linear-gradient(180deg, ${C.mint}, ${C.teal})`, boxShadow: "0 6px 20px rgba(101,240,200,0.18)" }}>Add to comparison</button>
              <p className="mt-3 flex items-start gap-1.5 text-[11px]" style={{ color: C.sub }}><Info className="mt-0.5 h-3 w-3 shrink-0" /> Commute times are rough transit estimates — adjust the minutes if you know better.</p>
            </div>
          </div>

          {/* RIGHT: live analysis */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-6">
              <div className="p-6" style={surface(C.card2)}>
                <div className="mb-5 flex items-center justify-between">
                  <div><Eyebrow>Live analysis</Eyebrow><h2 className="mt-1 text-lg font-semibold">Rental overview</h2></div>
                  <span className="flex items-center gap-1.5 text-[11px]" style={{ color: C.mint }}><span className="h-2 w-2 rounded-full" style={{ background: C.mint }} />Live</span>
                </div>

                {/* true cost */}
                <p className="text-xs" style={{ color: C.sub }}>True monthly cost</p>
                <p className="text-4xl font-bold tracking-tight sm:text-5xl">{cur(a.monthly)}<span className="text-base font-normal" style={{ color: C.sub }}>/mo</span></p>
                <p className="mt-1 text-xs" style={{ color: C.sub }}>Estimated total after recurring expenses</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-lg px-2.5 py-1 text-xs" style={{ background: "rgba(79,140,255,0.12)", color: C.blue }}>Rent {cur(a.rent)}</span>
                  <span className="rounded-lg px-2.5 py-1 text-xs" style={{ background: "rgba(101,240,200,0.12)", color: C.mint }}>Transport {cur(a.transport)}</span>
                  <span className="rounded-lg px-2.5 py-1 text-xs" style={{ background: "rgba(248,191,90,0.12)", color: C.amber }}>Utilities {cur(a.utilities)}</span>
                </div>

                {/* score ring + insight */}
                <div className="mt-6 flex items-center gap-5">
                  <Ring score={a.rent ? a.score : 0} color={a.tier.color} />
                  <div>
                    <p className="font-semibold" style={{ color: a.tier.color }}>{a.tier.msg}</p>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: C.sub }}>{a.tier.note}</p>
                  </div>
                </div>

                {/* market position */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-sm"><span className="flex items-center gap-1.5"><TrendingUp className="h-4 w-4" style={{ color: C.mint }} />Market position</span><span style={{ color: a.marketStatus === "Expensive" ? C.red : a.marketStatus === "Good value" ? C.mint : C.teal }}>{a.marketStatus}</span></div>
                  <MarketBar min={a.min} max={a.max} rent={a.rent} />
                </div>

                {/* commute analysis */}
                <div className="mt-6 rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}` }}>
                  <p className="mb-3 flex items-center gap-1.5 text-sm font-semibold"><Train className="h-4 w-4" style={{ color: C.mint }} />Commute to {form.dest}</p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div><p className="text-xl font-bold">{a.commute}</p><p className="text-[11px]" style={{ color: C.sub }}>min each way</p></div>
                    <div><p className="text-xl font-bold">{cur(a.transport)}</p><p className="text-[11px]" style={{ color: C.sub }}>transport/mo</p></div>
                    <div><p className="text-xl font-bold">{a.hours}h</p><p className="text-[11px]" style={{ color: C.sub }}>commuting/mo</p></div>
                  </div>
                </div>

                {/* summary cards */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}` }}>
                    <p className="flex items-center gap-1.5 text-xs" style={{ color: C.sub }}><Wallet className="h-3.5 w-3.5" />Upfront payment</p>
                    <p className="mt-1 text-xl font-bold">{cur(a.upfront)}</p>
                    <p className="text-[11px]" style={{ color: C.sub }}>1st month + deposit + agent</p>
                  </div>
                  <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}` }}>
                    <p className="text-xs" style={{ color: C.sub }}>Deposit</p>
                    <p className="mt-1 text-xl font-bold">{cur(a.depositAmt)}</p>
                    <p className="text-[11px]" style={{ color: C.sub }}>{a.deposit} month(s)</p>
                  </div>
                </div>

                {/* breakdown */}
                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: C.sub }}>Monthly breakdown</p>
                  {[["Rent", a.rent, C.blue], ["Transport", a.transport, C.mint], ["Utilities", a.utilities, C.amber]].map(([l, v, col]) => (
                    <div key={l} className="flex items-center justify-between py-1.5 text-sm">
                      <span className="flex items-center gap-2" style={{ color: C.sub }}><span className="h-2 w-2 rounded-full" style={{ background: col }} />{l}</span>
                      <span style={{ fontVariantNumeric: "tabular-nums" }}>{cur(v)}</span>
                    </div>
                  ))}
                  <div className="mt-1 flex items-center justify-between border-t py-2 text-sm font-semibold" style={{ borderColor: C.border }}><span>Total</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{cur(a.monthly)}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* saved rentals */}
        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2"><h2 className="font-semibold">Your places</h2><span className="rounded-full px-2 py-0.5 text-xs" style={{ background: "rgba(255,255,255,0.06)", color: C.sub }}>{rooms.length}</span></div>
          {rooms.length === 0 ? (
            <div className="p-8 text-center text-sm" style={{ ...surface(), color: C.sub, borderStyle: "dashed" }}>Add a rental above to see its true cost and fairness check.</div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((r) => {
                const best = rooms.length > 1 && r.monthly === minMonthly;
                return (
                  <div key={r.id} className="relative p-5" style={{ ...surface(), border: `1px solid ${best ? C.mint : C.border}` }}>
                    {best && <span className="absolute -top-3 left-4 rounded-full px-3 py-1 text-xs font-semibold text-black" style={{ background: C.mint }}>Best value</span>}
                    <div className="flex items-start justify-between">
                      <div><h3 className="font-semibold leading-tight">{r.name}</h3><p className="mt-0.5 flex items-center gap-1 text-xs" style={{ color: C.sub }}><MapPin className="h-3 w-3" />{r.area} · {r.type}</p></div>
                      <button onClick={() => remove(r.id)} style={{ color: C.sub }} className="hover:opacity-70"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <p className="mt-3 text-2xl font-bold">{cur(r.monthly)}<span className="text-sm font-normal" style={{ color: C.sub }}>/mo</span></p>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span style={{ color: C.sub }}>Deal score</span>
                      <span className="rounded-lg px-2 py-0.5 font-semibold" style={{ background: "rgba(255,255,255,0.05)", color: r.tier.color }}>{r.score} · {r.tier.msg}</span>
                    </div>
                    <p className="mt-2 flex items-center gap-1 text-[11px]" style={{ color: C.sub }}><Clock className="h-3 w-3" />{r.commute} min to {r.dest} · {r.hours}h/mo</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <p className="mt-5 flex items-start gap-1.5 text-xs" style={{ color: C.sub }}><Info className="mt-0.5 h-3 w-3 shrink-0" /> Prices & commute times are rough 2024-25 estimates for guidance only. Always verify with current listings and a maps app.</p>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("landing");
  const go = (p) => setPage(p);
  if (page === "landing") return <Landing go={go} />;
  if (page === "login") return <Login go={go} onAuth={() => go("app")} />;
  return <RentTool go={go} />;
}
