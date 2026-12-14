export type ScreenView = "workday" | "marketing" | "content" | "ads" | "growth" | "automation";

const V = "#5b3fe6", C = "#ff6b4a", S = "#f5a524", M = "#1fbf9f", INK = "#14122b", LINE = "#e9e3d8", LAV = "#efebff", G = "#cfc9dc";

const bar = (x: number, y: number, w: number, fill = G, h = 4) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;
const Chip = ({ x, y, w, t, fill = V }: { x: number; y: number; w: number; t: string; fill?: string }) => (
  <g><rect x={x} y={y} width={w} height="12" rx="6" fill={fill} /><text x={x + w / 2} y={y + 8.6} fontSize="6.5" fontWeight="700" fill="#fff" textAnchor="middle">{t}</text></g>
);
const Topbar = ({ title }: { title: string }) => (
  <g><rect width="290" height="18" fill="#fff" /><path d="M0 18h290" stroke={LINE} /><circle cx="9" cy="9" r="2.5" fill={C} /><circle cx="17" cy="9" r="2.5" fill={S} /><circle cx="25" cy="9" r="2.5" fill={M} /><text x="36" y="12" fontSize="7" fontWeight="700" fill={INK}>{title}</text></g>
);

function Workday() {
  const mails = [[V, "Client proposal", true], [C, "Invoice reminder", false], [M, "Team standup notes", false], [S, "Webinar follow-up", false]] as const;
  return (<g>
    <Topbar title="Inbox · Calendar" />
    <rect y="18" width="22" height="162" fill="#fff" /><path d="M22 18v162" stroke={LINE} />
    {[0, 1, 2].map((i) => <rect key={i} x="6" y={28 + i * 16} width="10" height="10" rx="3" fill={i === 0 ? V : G} />)}
    <text x="30" y="30" fontSize="7" fontWeight="700" fill={INK}>Email</text>
    {mails.map(([c, t, u], i) => (<g key={t}>
      <rect x="28" y={36 + i * 33} width="140" height="29" rx="6" fill="#fff" stroke={i === 0 ? V : LINE} />
      <circle cx="41" cy={50.5 + i * 33} r="7" fill={c} fillOpacity=".9" />
      <text x="53" y={46 + i * 33} fontSize="6.5" fontWeight="700" fill={INK}>{t}</text>
      {bar(53, 51 + i * 33, 80)}{bar(53, 58 + i * 33, 54, LINE)}
      {u && <circle cx="160" cy="43" r="2.5" fill={C} />}
    </g>))}
    <Chip x={112} y={68} w={52} t="✦ Draft reply" />
    <text x="178" y="30" fontSize="7" fontWeight="700" fill={INK}>Today</text>
    <rect x="176" y="36" width="108" height="136" rx="6" fill="#fff" stroke={LINE} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><text x="181" y={50 + i * 25} fontSize="5.5" fill="#8a85a3">{9 + i} am</text><path d={`M200 ${47 + i * 25}H280`} stroke={LINE} /></g>)}
    <rect x="203" y="39" width="76" height="20" rx="4" fill={LAV} stroke={V} /><text x="208" y="52" fontSize="6.5" fontWeight="700" fill={V}>Client call</text>
    <rect x="203" y="64" width="76" height="22" rx="4" fill="none" stroke={M} strokeDasharray="3 2" /><text x="208" y="77" fontSize="6" fontWeight="700" fill={M}>✦ Focus time</text>
    <rect x="203" y="114" width="76" height="20" rx="4" fill="#ffe8e2" stroke={C} /><text x="208" y="127" fontSize="6.5" fontWeight="700" fill={C}>Review draft</text>
  </g>);
}

function Marketing() {
  const tiers = [["Awareness", 180, V], ["Interest", 140, "#7f66ee"], ["Decision", 100, C], ["Action", 62, S]] as const;
  return (<g>
    <Topbar title="Customer journey" />
    {tiers.map(([t, w, c], i) => (<g key={t}>
      <rect x={20 + (180 - w) / 2} y={30 + i * 34} width={w} height="28" rx="7" fill={c} />
      <text x={110} y={48 + i * 34} fontSize="8" fontWeight="700" fill="#fff" textAnchor="middle">{t}</text>
    </g>))}
    {[0, 1, 2].map((i) => (<g key={i}>
      <rect x="214" y={30 + i * 44} width="68" height="38" rx="6" fill="#fff" stroke={LINE} />
      <circle cx="227" cy={44 + i * 44} r="6" fill={[V, C, M][i]} />{bar(238, 41 + i * 44, 38)}{bar(238, 48 + i * 44, 26, LINE)}{bar(222, 58 + i * 44, 52, LINE)}
    </g>))}
    <Chip x={214} y={160} w={68} t="✦ AI segments" />
  </g>);
}

function Content() {
  return (<g>
    <Topbar title="Content studio" />
    <rect x="10" y="26" width="150" height="84" rx="6" fill={INK} />
    <rect x="10" y="26" width="150" height="84" rx="6" fill={V} fillOpacity=".35" />
    <circle cx="85" cy="68" r="15" fill="#fff" /><path d="M80 60l14 8-14 8z" fill={V} />
    <rect x="16" y="94" width="138" height="10" rx="3" fill="#000" fillOpacity=".4" /><text x="85" y="101.5" fontSize="6" fontWeight="700" fill="#fff" textAnchor="middle">Hook: stop doing this…</text>
    <text x="170" y="34" fontSize="7" fontWeight="700" fill={INK}>Caption</text>
    {[40, 48, 56, 64].map((y, i) => bar(170, y, i === 3 ? 50 : 110, LINE))}
    <Chip x={170} y={74} w={58} t="✦ Rewrite hook" />
    <rect x="236" y="26" width="46" height="46" rx="6" fill="#fff" stroke={LINE} /><rect x="240" y="30" width="38" height="24" rx="3" fill={C} fillOpacity=".85" />{bar(240, 59, 28)}{bar(240, 65, 18, LINE)}
    <text x="10" y="126" fontSize="7" fontWeight="700" fill={INK}>Timeline</text>
    <rect x="10" y="132" width="272" height="40" rx="6" fill="#fff" stroke={LINE} />
    {[[14, 60, V], [78, 42, C], [124, 70, M], [198, 40, S], [242, 36, V]].map(([x, w, c], i) => <rect key={i} x={x as number} y="138" width={w as number} height="12" rx="3" fill={c as string} />)}
    {[[14, 90, G], [108, 80, LINE], [192, 86, G]].map(([x, w, c], i) => <rect key={i} x={x as number} y="154" width={w as number} height="10" rx="3" fill={c as string} />)}
    <path d="M110 130v40" stroke={C} strokeWidth="1.5" /><circle cx="110" cy="130" r="3" fill={C} />
  </g>);
}

function Ads() {
  const kpis = [["Reach", V], ["Clicks", C], ["Cost / lead", M]] as const;
  return (<g>
    <Topbar title="Campaign manager" />
    {kpis.map(([t, c], i) => (<g key={t}>
      <rect x={10 + i * 70} y="26" width="64" height="32" rx="6" fill="#fff" stroke={LINE} />
      <text x={16 + i * 70} y="37" fontSize="6" fill="#8a85a3">{t}</text>{bar(16 + i * 70, 43, 34, c, 6)}
    </g>))}
    <rect x="10" y="64" width="204" height="58" rx="6" fill="#fff" stroke={LINE} />
    <path d="M18 112l30-14 28 8 32-26 30 10 34-24 34-8" fill="none" stroke={V} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 116l40-6 40-4 44-8 40-6 32-8" fill="none" stroke={C} strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round" />
    {[0, 1, 2].map((i) => (<g key={i}>
      <rect x="10" y={128 + i * 17} width="204" height="14" rx="4" fill="#fff" stroke={LINE} />
      <rect x="16" y={132 + i * 17} width="14" height="6" rx="3" fill={i === 2 ? G : M} />
      {bar(38, 133 + i * 17, 60)}{bar(130, 133 + i * 17, 24 + i * 8, V)}{bar(170, 133 + i * 17, 34, LINE)}
    </g>))}
    <rect x="222" y="26" width="60" height="96" rx="6" fill="#fff" stroke={LINE} />
    <circle cx="233" cy="38" r="5" fill={C} />{bar(242, 36, 30)}
    <rect x="227" y="48" width="50" height="36" rx="4" fill={LAV} /><path d="M232 80l12-14 10 8 8-10 10 16z" fill={V} fillOpacity=".7" />
    {bar(227, 90, 48)}{bar(227, 97, 34, LINE)}<rect x="227" y="106" width="50" height="11" rx="5.5" fill={V} /><text x="252" y="113.6" fontSize="6" fontWeight="700" fill="#fff" textAnchor="middle">Learn more</text>
    <text x="222" y="136" fontSize="6" fill="#8a85a3">Ad preview</text>
  </g>);
}

function Growth() {
  const bars = [30, 38, 36, 50, 58, 70, 84];
  return (<g>
    <Topbar title="Business dashboard" />
    {[["Leads", V], ["Sales", M], ["Repeat", S]].map(([t, c], i) => (<g key={t}>
      <rect x={10 + i * 70} y="26" width="64" height="30" rx="6" fill="#fff" stroke={LINE} />
      <text x={16 + i * 70} y="37" fontSize="6" fill="#8a85a3">{t}</text>{bar(16 + i * 70, 43, 30, c, 6)}<path d={`M${52 + i * 70} 47l4-5 3 3 4-6`} stroke={c} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>))}
    <rect x="10" y="62" width="150" height="108" rx="6" fill="#fff" stroke={LINE} />
    {bars.map((h, i) => <rect key={i} x={20 + i * 20} y={160 - h} width="13" height={h} rx="3" fill={i > 4 ? V : "#cfc6f7"} />)}
    <path d="M26 128l20-6 20-4 20-14 20-8 20-10 20-14" stroke={C} strokeWidth="2" fill="none" strokeLinecap="round" /><path d="M150 82l-7 1 4 5" stroke={C} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="168" y="62" width="114" height="108" rx="6" fill="#fff" stroke={LINE} />
    <text x="176" y="75" fontSize="7" fontWeight="700" fill={INK}>Where AI can help</text>
    {[0, 1, 2, 3].map((i) => (<g key={i}>
      <rect x="176" y={84 + i * 20} width="11" height="11" rx="3" fill={i < 2 ? M : "#fff"} stroke={i < 2 ? M : G} />{i < 2 && <path d={`M178.500 ${89.500 + i * 20}l2.500 2.500 4-5`} stroke="#fff" strokeWidth="1.5" fill="none" />}
      {bar(194, 86 + i * 20, 70 - i * 6)}{bar(194, 93 + i * 20, 44, LINE, 3)}
    </g>))}
  </g>);
}

function Automation() {
  const nodes = [[14, 40, "Trigger", "New enquiry", C], [100, 40, "AI step", "Summarise", V], [190, 22, "Action", "Add to sheet", M], [190, 84, "Action", "Notify team", S]] as const;
  return (<g>
    <Topbar title="Workflow builder" />
    <g stroke={G} strokeWidth="2" fill="none" className="animate-dash" strokeDasharray="5 4"><path d="M84 70h16" /><path d="M170 62c12 0 8-24 20-24" /><path d="M170 76c12 0 8 30 20 30" /></g>
    {nodes.map(([x, y, a, b, c]) => (<g key={b}>
      <rect x={x} y={y + 8} width="78" height="46" rx="8" fill="#fff" stroke={c} strokeWidth="1.5" />
      <rect x={x} y={y + 8} width="78" height="14" rx="8" fill={c} /><rect x={x} y={y + 16} width="78" height="6" fill={c} />
      <text x={x + 8} y={y + 18} fontSize="6.5" fontWeight="700" fill="#fff">{a}</text>
      <text x={x + 8} y={y + 38} fontSize="7" fontWeight="700" fill={INK}>{b}</text>{bar(x + 8, y + 44, 40, LINE, 3)}
    </g>))}
    <rect x="10" y="132" width="272" height="38" rx="6" fill="#fff" stroke={LINE} />
    <circle cx="26" cy="151" r="7" fill={M} /><path d="M22.500 151l3 3 5-6" stroke="#fff" strokeWidth="1.6" fill="none" />
    <text x="40" y="149" fontSize="7" fontWeight="700" fill={INK}>Test run passed</text>{bar(40, 156, 90, LINE)}
    <Chip x={216} y={145} w={58} t="✦ Run again" />
  </g>);
}

const map = { workday: Workday, marketing: Marketing, content: Content, ads: Ads, growth: Growth, automation: Automation };
export function Screen({ view }: { view: ScreenView }) {
  const C2 = map[view];
  return <C2 />;
}

export const screenLabels: Record<ScreenView, { tab: string; alt: string }> = {
  workday: { tab: "Email & calendar", alt: "Illustration of an AI-assisted email inbox with draft reply and a calendar with focus time" },
  marketing: { tab: "Marketing", alt: "Illustration of a customer journey funnel with audience segments" },
  content: { tab: "Content", alt: "Illustration of a video and caption editor with a clip timeline" },
  ads: { tab: "Ads", alt: "Illustration of an ad campaign manager with metrics, a chart and an ad preview" },
  growth: { tab: "Business growth", alt: "Illustration of a business dashboard with growth chart and AI opportunity checklist" },
  automation: { tab: "Automation", alt: "Illustration of a workflow with trigger, AI step and actions" },
};
