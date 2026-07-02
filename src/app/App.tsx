import React, { useState, useEffect } from "react";
import { 
  Search, Sliders, Database, Activity, Check, AlertCircle, HelpCircle, 
  Settings, User, Target, ChevronRight, Eye, RefreshCw, Info, Lock, 
  TrendingUp, TrendingDown, Plus, X, Loader2, Award, ShieldCheck, ArrowLeft
} from "lucide-react";

// Tokens — shadcn/ui clean neutral Zinc scale
const INK    = "#09090B";       // Zinc-950 (primary text / buttons)
const WHITE  = "#FFFFFF";       // white (cards / background)
const CANVAS = "#F4F4F5";       // Zinc-100 (secondary surfaces)
const PAGE   = "#FAFAFA";       // Zinc-50 (page backdrop)
const DARK   = "#18181B";       // Zinc-900 (navigation / dark panels)
const MID    = "#71717A";       // Zinc-500 (body text)
const DIM    = "#A1A1AA";       // Zinc-400 (muted labels)
const LINE   = "#E4E4E7";       // Zinc-200 (crisp borders)
const YELLOW = "#09090B";       // black checked indicators / alerts

// Border radii — soft high curvature with pill buttons (matching reference screenshots)
const R2  = 4;    // inputs, tags
const R4  = 4;    // cards, dialogs, main wrappers
const R6  = 4;    // consistent containers
const R8  = 4;    // layout wrappers
const R99 = 9999; // fully rounded pill buttons / select states

const SANS  = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const SERIF = SANS; // eliminate serif styling for clean grotesque sans typography
const MONO  = "'Geist Mono', 'Fira Code', 'Roboto Mono', monospace";

// Elegant serif numerals for hero metric numbers
const NUM = SERIF;

// Helper to auto detect company type
function detectCompanyType(name: string): "Product" | "Service" | "Startup" {
  const serviceKeywords = ["infosys", "tcs", "wipro", "cognizant", "accenture", "capgemini", "tech mahindra", "hcl", "l&t", "cts", "services", "consulting"];
  const productKeywords = ["google", "microsoft", "amazon", "razorpay", "cred", "meta", "netflix", "stripe", "uber", "ola", "swiggy", "zomato", "phonepe", "paytm", "flipkart"];
  
  const lower = name.toLowerCase().trim();
  if (serviceKeywords.some(kw => lower.includes(kw))) return "Service";
  if (productKeywords.some(kw => lower.includes(kw))) return "Product";
  return "Startup";
}

// ─── Atoms ────────────────────────────────────────────────────────────────────

function Logo({ light=false }:{ light?:boolean }) {
  const c = light ? WHITE : INK;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8, userSelect:"none" }}>
      <svg width={22} height={22} viewBox="0 0 100 100" fill="none" style={{ color: c }}>
        <g transform="translate(50,50)">
          {[0,45,90,135,180,225,270,315].map(deg => (
            <path 
              key={deg}
              d="M-8,-40 L16,-40 L6,-12 L-14,-12 Z" 
              transform={`rotate(${deg})`} 
              fill="currentColor"
            />
          ))}
        </g>
      </svg>
      <span style={{ fontFamily:SANS, fontWeight:600, fontSize:15.5, color:c, letterSpacing:"-0.03em" }}>Meridian.</span>
    </div>
  );
}

function Chip({ children }:{ children:React.ReactNode }) {
  return <span style={{ display:"inline-block", padding:"3px 9px", borderRadius:R2, background:CANVAS, border: "none", fontFamily:MONO, fontSize:10, color:MID }}>{children}</span>;
}

function Tag({ children, inv=false }:{ children:React.ReactNode; inv?:boolean }) {
  return <span style={{ display:"inline-block", padding:"3px 9px", borderRadius:R4, background:inv?WHITE:INK, color:inv?INK:WHITE, fontFamily:MONO, fontSize:9.5, fontWeight:400, letterSpacing:"0.03em" }}>{children}</span>;
}

// Short, clean section label — no long robotic strings
function Label({ children, light=false }:{ children:React.ReactNode; light?:boolean }) {
  return (
    <p style={{ fontFamily:MONO, fontSize:10, letterSpacing:"0.12em", textTransform:"uppercase", color:light?"rgba(255,255,255,0.35)":DIM, margin:"0 0 14px" }}>
      {children}
    </p>
  );
}

// PageHeader — custom label indicator block
function PageHeader({ label, top, bottom, sub, extra, light=false }:{ label:string; top:string; bottom:string; sub?:string; extra?:React.ReactNode; light?:boolean }) {
  return (
    <div style={{ padding:"40px 48px 30px", borderBottom:`1px solid ${light?"rgba(255,255,255,0.1)":LINE}`, background:light?DARK:WHITE }}>
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:32 }}>
        <div style={{ flex:1 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <Label light={light}>{label}</Label>
          </div>
          <h1 style={{ margin:"0 0 10px", lineHeight:1.2 }}>
            <span style={{ display:"block", fontFamily:SANS, fontWeight:400, fontSize:"clamp(24px,3vw,36px)", color:light?WHITE:INK, letterSpacing:"-0.03em" }}>
              {top}
            </span>
            <span style={{ display:"block", fontFamily:SANS, fontWeight:300, fontSize:"clamp(20px,2.6vw,30px)", color:light?"rgba(255,255,255,0.65)":MID, letterSpacing:"-0.02em", marginTop: 4 }}>
              {bottom}
            </span>
          </h1>
          {sub && <p style={{ fontFamily:SANS, fontSize:13.5, fontWeight:300, color:light?"rgba(255,255,255,0.5)":MID, lineHeight:1.7, margin:0, maxWidth:520 }}>{sub}</p>}
        </div>
        {extra && <div style={{ flexShrink:0, paddingTop:4 }}>{extra}</div>}
      </div>
    </div>
  );
}

function Bar({ pct }:{ pct:number }) {
  return (
    <div style={{ height:4, borderRadius:R4, background:CANVAS }}>
      <div style={{ height:4, width:`${pct}%`, borderRadius:R4, background:INK, transition:"width 0.3s ease" }}/>
    </div>
  );
}

// Consistent card wrapper — matte shadow, warm off-white bg
function Card({ children, style={} }:{ children:React.ReactNode; style?:React.CSSProperties }) {
  return (
    <div style={{ background:CANVAS, borderRadius:R4, ...style }}>
      {children}
    </div>
  );
}

function Gauge({ pct }:{ pct:number }) {
  const cx=80,cy=65,r=52;
  const pt=(d:number)=>{ const a=((d-90)*Math.PI)/180; return[cx+r*Math.cos(a),cy+r*Math.sin(a)]; };
  const arc=(s:number,sw:number)=>{ const[sx,sy]=pt(s),[ex,ey]=pt(s+sw); return`M${sx.toFixed(1)} ${sy.toFixed(1)} A${r} ${r} 0 ${sw>180?1:0} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`; };
  const S=215,T=290,F=T*(pct/100);
  return (
    <svg width={160} height={100} viewBox="0 0 160 100" overflow="visible">
      <path d={arc(S,T)} fill="none" stroke={CANVAS} strokeWidth={7} strokeLinecap="round"/>
      {F>1&&<path d={arc(S,F)} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round"/>}
      <text x={cx} y={cy-6} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={INK} letterSpacing="-0.04em">{pct}<tspan fontSize={14} fontWeight={500}>th</tspan></text>
      <text x={cx} y={cy+14} textAnchor="middle" fontFamily={MONO} fontSize={9} fill={DIM} letterSpacing="0.1em">PERCENTILE</text>
    </svg>
  );
}

function EvidenceScreen({ back, totalProfiles=700 }:{ back:()=>void; totalProfiles?:number }) {
  // Matched sample size scales based on admin database slider
  const matchedSample = Math.round((totalProfiles / 700) * 312);
  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Evidence" top="Behind the Prediction." bottom="What Data Backs This?" sub="Full transparency on every simulation: cohorts, observed effects, and what we do not claim."/>
      <div style={{ padding:"36px 48px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
          <div style={{ borderRadius: R4, padding: "22px 24px", background: CANVAS, border: "none" }}>
            <Label>Trajectories used</Label>
            <p style={{ fontFamily:NUM, fontWeight:400, fontSize:42, color:INK, letterSpacing:"-0.05em", lineHeight:1, margin:"0 0 6px" }}>{matchedSample}</p>
            <p style={{ fontFamily:SANS, fontSize:13, color:MID, lineHeight:1.65, margin:0 }}>Anonymized trajectories matching your cohort filters, tracked 2021 to 2025.</p>
          </div>
          <div style={{ borderRadius: R4, padding: "22px 24px", background: CANVAS, border: "none" }}>
            <Label>Cohort filters applied</Label>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:12 }}>
              {["Tier-2/3 CS","CGPA 7-8","0-1 internships","2021-2025 cohorts"].map(t=><Chip key={t}>{t}</Chip>)}
            </div>
            <p style={{ fontFamily:SANS, fontSize:12.5, color:MID, lineHeight:1.6, margin:0 }}>Narrowed from {Math.round(matchedSample * 3.8)} total profiles. Similarity threshold 78% or above.</p>
          </div>
        </div>
        <div style={{ borderRadius: R4, padding: "22px 24px", background: CANVAS, border: "none", marginBottom:14 }}>
          <Label>Observed effects</Label>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:24 }}>
            {[{ n:"3.2x", l:"higher promotion to Product SDE by Year 3 in product vs service cohort" },{ n:"2.1x", l:"more likely to reach goal within 3 years with a product-first offer" },{ n:"68%", l:"of similar profiles who chose product roles reported above-median growth" }].map((s,i)=>(
              <div key={i}>
                <p style={{ fontFamily:NUM, fontWeight:400, fontSize:30, color:INK, letterSpacing:"-0.04em", lineHeight:1, margin:"0 0 6px" }}>{s.n}</p>
                <p style={{ fontFamily:SANS, fontSize:12, color:MID, lineHeight:1.55, margin:0 }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <div style={{ borderRadius: R4, padding: "22px 24px", background: CANVAS, border: "none" }}>
            <Label>Data sources</Label>
            {["Campus placement outcome logs","Job change feeds (LinkedIn, Naukri)","Partner HR retention data","Redrob Career Evolution Graph"].map((s,i)=>(
              <div key={i} style={{ display:"flex", gap:10, marginBottom:i<3?10:0 }}>
                <span style={{ fontFamily:MONO, fontSize:10, color:DIM, flexShrink:0, marginTop:2 }}>{String(i+1).padStart(2,"0")}</span>
                <p style={{ fontFamily:SANS, fontSize:13, color:MID, margin:0 }}>{s}</p>
              </div>
            ))}
          </div>
          <div style={{ borderRadius: R4, padding: "22px 24px", background: CANVAS, border: "none" }}>
            <Label>Confidence level</Label>
            <Tag>High confidence</Tag>
            <p style={{ fontFamily:SANS, fontSize:13, color:MID, lineHeight:1.65, margin:"12px 0 0" }}>
              High confidence requires n above 200 matched trajectories, below 30% missing outcomes, and 3 or more independent data sources. This simulation meets all three.
            </p>
            <p style={{ fontFamily:MONO, fontSize:10, color:DIM, margin:"12px 0 0" }}>Probabilities, not guarantees. Protected attributes are never used.</p>
          </div>
        </div>
        <button onClick={back} className="btn-secondary" style={{ marginTop:28, padding:"10px 20px", border:"none" }}>
          Back to results
        </button>
      </div>
    </div>
  );
}

// ─── Global screens ────────────────────────────────────────────────────────────

interface HomeScreenProps {
  role: Role;
  goalText: string;
  startFlow: () => void;
  startFlowAtStep: (r: Role, step: number) => void;
  goNav: (n: any) => void;
}

function HomeScreen({ role, goalText, startFlow, startFlowAtStep, goNav }: HomeScreenProps) {
  const [simInput, setSimInput] = useState("");
  const names:Record<Role,string> = { student:"Aarav", professional:"Rahul", employer:"Priya" };
  
  const getDecisionString = () => {
    if (role === "student") return "Offer A vs Offer B, in progress";
    if (role === "professional") return "Internal move vs stay, in progress";
    return "Candidate A vs Candidate B, pending";
  };

  const getActionString = () => {
    if (role === "student") return "Complete Pre-Decision Action Plan";
    if (role === "professional") return "Assess Trajectory Health & Benchmarks";
    return "Perform Candidate A vs B Simulation";
  };

  const handleStartSim = () => {
    const text = simInput.trim().toLowerCase();
    if (role === "student") {
      if (text.includes("offer") || text.includes("compare")) {
        startFlowAtStep("student", 2); // Offer Entry
      } else {
        startFlowAtStep("student", 0); // Onboarding
      }
    } else if (role === "professional") {
      if (text.includes("move") || text.includes("stay") || text.includes("internal")) {
        startFlowAtStep("professional", 1); // Move Setup
      } else {
        startFlowAtStep("professional", 0); // Trajectory health
      }
    } else {
      if (text.includes("candidate") || text.includes("final")) {
        startFlowAtStep("employer", 1); // Candidate comparison setup
      } else {
        startFlowAtStep("employer", 0); // Attrition Dashboard
      }
    }
  };

  const ctaMap:Record<Role,{ label:string; step:number }[]> = {
    student: [
      { label: "What should I learn next?", step: 0 },
      { label: "Compare two offers", step: 2 },
      { label: "Skills ROI & Market Trends", step: 1 }
    ],
    professional: [
      { label: "Simulate a move", step: 1 },
      { label: "Check trajectory health", step: 0 },
      { label: "Explore external options", step: 1 }
    ],
    employer: [
      { label: "Compare final candidates", step: 1 },
      { label: "Retention risk overview", step: 0 },
      { label: "Internal move recommender", step: 1 }
    ],
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Dashboard" top={names[role] === "Aarav" ? "Aarav S." : names[role] === "Rahul" ? "Rahul S." : "Priya G."} bottom="Career Evolution Summary."/>
      <div style={{ padding:"32px 48px" }}>

        {/* Snapshot cards */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14, marginBottom:28 }}>
          {[
            { label:"Current Goal", value: goalText, action:"Edit goal", fn: () => goNav("profile") },
            { 
              label:"Active Decision", 
              value: getDecisionString(), 
              action:"Resume", 
              fn: () => {
                if (role === "student") startFlowAtStep("student", 2);
                else if (role === "professional") startFlowAtStep("professional", 1);
                else startFlowAtStep("employer", 1);
              } 
            },
            { 
              label:"Next Suggested Action", 
              value: getActionString(), 
              action:"Start", 
              fn: () => {
                if (role === "student") startFlowAtStep("student", 0);
                else if (role === "professional") startFlowAtStep("professional", 0);
                else startFlowAtStep("employer", 0);
              } 
            },
          ].map((c,i)=>(
            <div key={i} style={{ borderRadius:R4, padding:"22px 24px", background:CANVAS, display:"flex", flexDirection:"column" }}>
              <Label>{c.label}</Label>
              <p style={{ fontFamily:SANS, fontWeight:500, fontSize:14.5, color:INK, letterSpacing:"-0.01em", margin:"0 0 16px", lineHeight:1.4, flex:1 }}>{c.value}</p>
              <button 
                onClick={c.fn} 
                className="btn-primary"
                style={{ alignSelf:"flex-start", padding:"8px 18px", borderRadius:R99, border:"none", fontSize:13, fontWeight:500 }}
              >
                {c.action}
              </button>
            </div>
          ))}
        </div>

        {/* Simulate panel */}
        <div style={{ background:CANVAS, borderRadius:R6, padding:"28px 30px" }}>
          <Label>Start a Decision Simulation</Label>
          <p style={{ fontFamily:SANS, fontWeight:500, fontSize:17, color:INK, letterSpacing:"-0.02em", margin:"0 0 16px" }}>
            Select a pathway or input a custom query to model probable career outcomes.
          </p>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:18 }}>
            {ctaMap[role].map((t,i)=>(
              <button key={i} onClick={() => startFlowAtStep(role, t.step)} className="sim-button">
                {t.label}
              </button>
            ))}
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18 }}>
            <div style={{ flex:1, height:1, background:LINE }}/>
            <span style={{ fontFamily:MONO, fontSize:10, color:DIM, letterSpacing:"0.06em" }}>OR QUERY ENGINE</span>
            <div style={{ flex:1, height:1, background:LINE }}/>
          </div>

          <div style={{ display:"flex", alignItems:"center", borderRadius:R99, overflow:"hidden", background:WHITE, padding:"2px 4px" }}>
            <input
              value={simInput}
              onChange={e=>setSimInput(e.target.value)}
              placeholder="Query Meridian graph (e.g. razorpay offer, promotion odds)..."
              style={{ flex:1, padding:"10px 16px", background:"transparent", border:"none", color:INK, fontFamily:SANS, fontSize:13.5, outline:"none" }}
              onKeyDown={e=>e.key==="Enter" && handleStartSim()}
            />
            <button onClick={handleStartSim} className="btn-primary"
              style={{ padding:"10px 24px", border:"none", fontSize:13, fontWeight:500 }}
            >
              Go
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MeridianHub({ role, startFlow }:{ role:Role; startFlow:(r:Role)=>void }) {
  const tiles = [
    { key:"student" as Role, title:"Student & Early Career", sub:"Pre-decision planning, skill ROI, and offer comparison for campus and the first 3 years.", tags:["Action Plan","Offer Simulation","Skill Market"] },
    { key:"professional" as Role, title:"Professional Moves", sub:"Stay, move internally, or go external. Simulate your next career step with real trajectory data.", tags:["Move Simulation","Trajectory Health","Path Analysis"] },
    { key:"employer" as Role, title:"Hiring & HR", sub:"Compare final candidates, predict retention, and make data-backed people decisions.", tags:["Candidate Comparison","Retention Risk","Internal Moves"] },
  ];
  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Meridian Hub" top="All Meridian Tools." bottom="Pick a Path."/>
      <div style={{ padding:"32px 48px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14, marginBottom:32 }}>
          {tiles.map(t=>{
            const active = t.key === role;
            return (
              <div key={t.key} style={{ borderRadius:R4, overflow:"hidden", background:WHITE, display:"flex", flexDirection:"column", boxShadow:"0 4px 20px rgba(0,0,0,0.04)", transition: "all 0.15s ease" }}>
                <div style={{ padding:"10px 20px", background:active?INK:CANVAS, borderBottom:`1px solid ${active?"rgba(255,255,255,0.08)":LINE}` }}>
                  <span style={{ fontFamily:MONO, fontSize:9.5, fontWeight:400, color:active?WHITE:DIM, letterSpacing:"0.05em" }}>{active?"Your current role":"Available"}</span>
                </div>
                <div style={{ padding:"20px 20px 0", flex:1, display:"flex", flexDirection:"column" }}>
                  <p style={{ fontFamily:SANS, fontWeight:700, fontSize:16, color:INK, letterSpacing:"-0.02em", margin:"0 0 8px" }}>{t.title}</p>
                  <p style={{ fontFamily:SANS, fontSize:13, color:MID, lineHeight:1.65, margin:"0 0 14px", flex:1 }}>{t.sub}</p>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:18 }}>
                    {t.tags.map(tag=><Chip key={tag}>{tag}</Chip>)}
                  </div>
                </div>
                <div style={{ padding:"0 20px 20px" }}>
                  <button onClick={()=>startFlow(t.key)}
                    className={active ? "btn-primary" : "btn-secondary"}
                    style={{ width:"100%", padding:"11px 0", fontSize:13, border:"none" }}
                  >
                    Start
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ background:CANVAS, borderRadius:R6, padding:"24px 28px", border:"none" }}>
          <Label>Methodology Overview</Label>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:20 }}>
            {["We build the Career Evolution Graph from anonymized telemetry across 700M+ profiles.","We match your parameters—including tech stack, education, and tenure—against graph nodes.","We trace historical trajectories of similar cohorts over a 3-to-5 year window.","We compile relative improvement ratios and match scores for candidate options."].map((t,i)=>(
              <div key={i} style={{ display:"flex", gap:10 }}>
                <span style={{ fontFamily:MONO, fontSize:11, color:DIM, flexShrink:0, marginTop:2 }}>{String(i+1).padStart(2,"0")}</span>
                <p style={{ fontFamily:SANS, fontSize:13, color:MID, lineHeight:1.65, margin:0 }}>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProfileScreenProps {
  education: string[][];
  setEducation: React.Dispatch<React.SetStateAction<string[][]>>;
  skills: string[][];
  setSkills: React.Dispatch<React.SetStateAction<string[][]>>;
  goalText: string;
  setGoalText: (t: string) => void;
  goalSubText: string;
  setGoalSubText: (t: string) => void;
  timeHorizonMin: number;
  setTimeHorizonMin: (h: number) => void;
  timeHorizonMax: number;
  setTimeHorizonMax: (h: number) => void;
  rangeMode: boolean;
  setRangeMode: (m: boolean) => void;
}

function ProfileScreen({ education, setEducation, skills, setSkills, goalText, setGoalText, goalSubText, setGoalSubText, timeHorizonMin, setTimeHorizonMin, timeHorizonMax, setTimeHorizonMax, rangeMode, setRangeMode }: ProfileScreenProps) {
  const [tab, setTab] = useState<"background"|"goals">("background");
  
  const [localEdu, setLocalEdu] = useState([...education]);
  const [localSkills, setLocalSkills] = useState([...skills]);
  const [localGoal, setLocalGoal] = useState(goalText);
  const [localSubGoal, setLocalSubGoal] = useState(goalSubText);
  const [localHorizonMin, setLocalHorizonMin] = useState(timeHorizonMin);
  const [localHorizonMax, setLocalHorizonMax] = useState(timeHorizonMax);
  const [localRangeMode, setLocalRangeMode] = useState(rangeMode);
  const [msg, setMsg] = useState("");

  const handleSaveBackground = () => {
    setEducation(localEdu);
    setSkills(localSkills);
    setMsg("Background details synced successfully!");
    setTimeout(() => setMsg(""), 3000);
  };

  const handleSaveGoal = () => {
    setGoalText(localGoal);
    setGoalSubText(localSubGoal);
    setTimeHorizonMin(localHorizonMin);
    setTimeHorizonMax(localHorizonMax);
    setRangeMode(localRangeMode);
    setMsg("Goal configuration updated!");
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Profile" top="Profile Parameters" bottom="Target Goal Configuration." sub="Maintain accurate parameters to align the trajectory engine projections."/>
      <div style={{ padding:"0 48px", borderBottom: "none", display:"flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex" }}>
          {[{ k:"background",l:"Active Trajectory Inputs" },{ k:"goals",l:"Target Goals" }].map(t=>(
            <button key={t.k} onClick={()=>setTab(t.k as any)} style={{ padding:"13px 18px", background:"transparent", border:"none", borderBottom:`2px solid ${tab===t.k?INK:"transparent"}`, fontFamily:SANS, fontSize:13.5, fontWeight:tab===t.k?600:400, color:tab===t.k?INK:MID, cursor:"pointer" }}>
              {t.l}
            </button>
          ))}
        </div>
        {msg && <span style={{ fontFamily: SANS, fontSize: 13, color: "green", fontWeight: 500, marginRight: 16 }}>{msg}</span>}
      </div>
      <div style={{ padding:"32px 48px" }}>
        {tab==="background"?(
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
            <div>
              <Label>Education Parameters</Label>
              {localEdu.map(([k,v], i)=>(
                <div key={k} style={{ marginBottom:14 }}>
                  <p style={{ fontFamily:MONO,fontSize:9.5,color:DIM,letterSpacing:"0.08em",margin:"0 0 5px" }}>{k.toUpperCase()}</p>
                  <input 
                    value={v}
                    onChange={e => {
                      const updated = [...localEdu];
                      updated[i] = [k, e.target.value];
                      setLocalEdu(updated);
                    }}
                    style={{ width: "100%", padding:"9px 12px",borderRadius:R4,border: "none",background:WHITE,fontFamily:SANS,fontSize:13.5,color:INK, outline: "none" }}
                  />
                </div>
              ))}
            </div>
            <div>
              <Label>Skills & Telemetry</Label>
              {localSkills.map(([k,v], i)=>(
                <div key={k} style={{ marginBottom:14 }}>
                  <p style={{ fontFamily:MONO,fontSize:9.5,color:DIM,letterSpacing:"0.08em",margin:"0 0 5px" }}>{k.toUpperCase()}</p>
                  <input 
                    value={v}
                    onChange={e => {
                      const updated = [...localSkills];
                      updated[i] = [k, e.target.value];
                      setLocalSkills(updated);
                    }}
                    style={{ width: "100%", padding:"9px 12px",borderRadius:R4,border: "none",background:WHITE,fontFamily:SANS,fontSize:13.5,color:INK, outline: "none" }}
                  />
                </div>
              ))}
            </div>
            <button 
              onClick={handleSaveBackground} 
              className="btn-primary"
              style={{ gridColumn: "span 2", padding:"13px 24px", border:"none", marginTop: 12 }}
            >
              Save Background Details
            </button>
          </div>
        ):(
          <div style={{ maxWidth:560 }}>
            <Label>Configure Primary goal</Label>
            <div style={{ padding:"14px 16px",borderRadius:R4,border: "none",background:WHITE,marginBottom:24 }}>
              <input 
                value={localGoal}
                onChange={e => setLocalGoal(e.target.value)}
                style={{ width: "100%", border: "none", outline: "none", fontFamily:SANS,fontWeight:500,fontSize:15,color:INK,margin:"0 0 6px" }}
              />
              <input 
                value={localSubGoal}
                onChange={e => setLocalSubGoal(e.target.value)}
                style={{ width: "100%", border: "none", outline: "none", fontFamily:SANS,fontSize:13,color:MID,margin:0 }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <Label>Time Horizon Timeline</Label>
              <div style={{ display: "flex", gap: 6 }}>
                <button 
                  type="button"
                  onClick={() => setLocalRangeMode(false)} 
                  style={{ padding: "3px 8px", borderRadius: R2, background: !localRangeMode ? INK : CANVAS, color: !localRangeMode ? WHITE : MID, fontSize: 10.5, fontFamily: MONO, border: "none", cursor: "pointer" }}
                >
                  SINGLE
                </button>
                <button 
                  type="button"
                  onClick={() => setLocalRangeMode(true)} 
                  style={{ padding: "3px 8px", borderRadius: R2, background: localRangeMode ? INK : CANVAS, color: localRangeMode ? WHITE : MID, fontSize: 10.5, fontFamily: MONO, border: "none", cursor: "pointer" }}
                >
                  RANGE
                </button>
              </div>
            </div>
            
            <div style={{ marginBottom: 24, padding: "14px 16px", background: CANVAS, borderRadius: R4, border: "none" }}>
              {!localRangeMode ? (
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <input 
                    type="range" 
                    min={1} 
                    max={10} 
                    step={0.5}
                    value={localHorizonMin}
                    onChange={e => setLocalHorizonMin(parseFloat(e.target.value))}
                    style={{ flex: 1, accentColor: INK, cursor: "pointer" }}
                  />
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <input 
                      type="number" 
                      min={1} 
                      max={10} 
                      step={0.5}
                      value={localHorizonMin}
                      onChange={e => setLocalHorizonMin(Math.max(1, Math.min(10, parseFloat(e.target.value) || 1)))}
                      style={{ width: 65, padding: "5px 8px", borderRadius: R4, border: "none", background: WHITE, fontFamily: MONO, fontSize: 13, outline: "none", textAlign: "center" }}
                    />
                    <span style={{ fontFamily: SANS, fontSize: 13, color: MID }}>years</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", gap: 20 }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontFamily: MONO, fontSize: 9.5, color: DIM, display: "block", marginBottom: 6 }}>MIN TIMELINE</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input 
                        type="range" 
                        min={1} 
                        max={10} 
                        step={0.5}
                        value={localHorizonMin}
                        onChange={e => {
                          const val = parseFloat(e.target.value);
                          setLocalHorizonMin(val);
                          if (val > localHorizonMax) setLocalHorizonMax(val);
                        }}
                        style={{ flex: 1, accentColor: INK, cursor: "pointer" }}
                      />
                      <input 
                        type="number" 
                        min={1} 
                        max={10} 
                        step={0.5}
                        value={localHorizonMin}
                        onChange={e => {
                          const val = Math.max(1, Math.min(10, parseFloat(e.target.value) || 1));
                          setLocalHorizonMin(val);
                          if (val > localHorizonMax) setLocalHorizonMax(val);
                        }}
                        style={{ width: 55, padding: "4px 6px", borderRadius: R4, border: "none", background: WHITE, fontFamily: MONO, fontSize: 12, textAlign: "center" }}
                      />
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontFamily: MONO, fontSize: 9.5, color: DIM, display: "block", marginBottom: 6 }}>MAX TIMELINE</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input 
                        type="range" 
                        min={1} 
                        max={10} 
                        step={0.5}
                        value={localHorizonMax}
                        onChange={e => {
                          const val = parseFloat(e.target.value);
                          setLocalHorizonMax(val);
                          if (val < localHorizonMin) setLocalHorizonMin(val);
                        }}
                        style={{ flex: 1, accentColor: INK, cursor: "pointer" }}
                      />
                      <input 
                        type="number" 
                        min={1} 
                        max={10} 
                        step={0.5}
                        value={localHorizonMax}
                        onChange={e => {
                          const val = Math.max(1, Math.min(10, parseFloat(e.target.value) || 1));
                          setLocalHorizonMax(val);
                          if (val < localHorizonMin) setLocalHorizonMin(val);
                        }}
                        style={{ width: 55, padding: "4px 6px", borderRadius: R4, border: "none", background: WHITE, fontFamily: MONO, fontSize: 12, textAlign: "center" }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            <button 
              onClick={handleSaveGoal} 
              className="btn-primary"
              style={{ padding:"13px 24px", border:"none" }}
            >
              Save Goal Settings
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface HistoryScreenProps {
  history: any[];
  onRerun: (sim: any) => void;
}

function HistoryScreen({ history, onRerun }: HistoryScreenProps) {
  const [selectedRow, setSelectedRow] = useState<any>(null);
  
  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="History" top="Simulation History" bottom="Decision Log." sub="Re-run past trajectory runs or examine logged outcomes."/>
      <div style={{ padding:"32px 48px" }}>
        
        {selectedRow ? (
          <div style={{ borderRadius: R4, background: CANVAS, border: "none", overflow:"hidden", animation: "fadeIn 0.2s" }}>
            <div style={{ padding: "16px 24px", background: CANVAS, borderBottom: "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 14, color: INK }}>Simulation Details</span>
              <button 
                onClick={() => setSelectedRow(null)}
                style={{ padding: "5px 12px", borderRadius: R4, border: "none", background: WHITE, fontFamily: SANS, fontSize: 12, color: MID, cursor: "pointer" }}
              >
                Back to History
              </button>
            </div>
            <div style={{ padding: "24px 28px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div>
                  <Label>DATE RUN</Label>
                  <p style={{ fontFamily: MONO, fontSize: 13, color: INK, margin: 0 }}>{selectedRow.date}</p>
                </div>
                <div>
                  <Label>TYPE</Label>
                  <p style={{ fontFamily: SANS, fontSize: 13.5, fontWeight: 500, color: INK, margin: 0 }}>{selectedRow.type}</p>
                </div>
                <div>
                  <Label>STATUS</Label>
                  <Tag inv={selectedRow.status === "Completed"}>{selectedRow.status}</Tag>
                </div>
              </div>
              <div style={{ border: "none", borderRadius: R4, padding: "20px 22px", background: CANVAS, marginBottom: 20 }}>
                <Label>COMPARED SCENARIOS</Label>
                <h4 style={{ fontFamily: SANS, fontWeight: 600, fontSize: 15, color: INK, margin: "0 0 6px" }}>{selectedRow.options}</h4>
                <p style={{ fontFamily: SANS, fontSize: 13, color: MID, margin: 0 }}>
                  This simulation analyzed company graph parameters, evaluating historical transitions. 
                  Model version: v2.4. Trajectory depth: 3-5 years.
                </p>
              </div>
              <button 
                onClick={() => { onRerun(selectedRow); setSelectedRow(null); }}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 18px", borderRadius: R4, background: INK, color: WHITE, fontFamily: SANS, fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer" }}
              >
                <RefreshCw size={14}/> Re-run this Simulation
              </button>
            </div>
          </div>
        ) : (
          <div style={{ border: "none",borderRadius:R4,overflow:"hidden" }}>
            <div style={{ display:"grid",gridTemplateColumns:"1.2fr 2fr 2fr 1.5fr 1fr",padding:"10px 22px",background:CANVAS,borderBottom: "none" }}>
              {["Date","Type","Options compared","Status",""].map(h=><span key={h} style={{ fontFamily:MONO,fontSize:9.5,color:DIM,letterSpacing:"0.08em" }}>{h.toUpperCase()}</span>)}
            </div>
            {history.map((r,i)=>(
              <div 
                key={i} 
                style={{ display:"grid",gridTemplateColumns:"1.2fr 2fr 2fr 1.5fr 1fr",padding:"15px 22px",borderBottom:i<history.length-1?`1px solid ${LINE}`:"none",background:CANVAS,alignItems:"center", cursor: "pointer" }}
                onClick={() => setSelectedRow(r)}
              >
                <span style={{ fontFamily:MONO,fontSize:12,color:MID }}>{r.date}</span>
                <span style={{ fontFamily:SANS,fontWeight:500,fontSize:13.5,color:INK }}>{r.type}</span>
                <span style={{ fontFamily:SANS,fontSize:13,color:MID }}>{r.options}</span>
                <div>
                  <Tag inv={r.status==="Completed"}>{r.status}</Tag>
                </div>
                <button 
                  onClick={(e)=>{ e.stopPropagation(); onRerun(r); }}
                  style={{ padding:"6px 12px",borderRadius:R4,border: "none",background:WHITE,fontFamily:MONO,fontSize:10,color:MID,cursor:"pointer", transition: "all 0.1s" }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = INK; e.currentTarget.style.color = WHITE; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = WHITE; e.currentTarget.style.color = MID; }}
                >
                  Re-run
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function HowItWorksScreen() {
  const [subtab, setSubtab] = useState<"pipeline" | "methodology">("pipeline");

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="System Architecture" top="Simulation Engine" bottom="Data Pipelines & Methodology." sub="An inside look at our query pipeline, statistical matching logic, and architectural design."/>
      <div style={{ padding:"0 48px", borderBottom: "none", display:"flex", marginBottom: 20 }}>
        {[{ k:"pipeline",l:"Graph Pipeline" },{ k:"methodology",l:"Methodology & Sourcing" }].map(t=>(
          <button key={t.k} onClick={()=>setSubtab(t.k as any)} style={{ padding:"13px 18px", background:"transparent", border:"none", borderBottom:`2px solid ${subtab===t.k?INK:"transparent"}`, fontFamily:SANS, fontSize:13.5, fontWeight:subtab===t.k?600:400, color:subtab===t.k?INK:MID, cursor:"pointer" }}>
            {t.l}
          </button>
        ))}
      </div>
      <div style={{ padding:"16px 48px 36px" }}>
        {subtab === "pipeline" ? (
          <div>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14 }}>
              {[{ n:"01",t:"Career Evolution Graph",b:"We map career data across 700M+ profiles, compiling transitions, role shifts, promotions, and retention metrics." },{ n:"02",t:"Profile Parameter Matching",b:"We parse your active trajectory inputs: education tier, core tech stack, tenure, and current path position." },{ n:"03",t:"Trajectory Slicing",b:"We filter matched historical paths over 2 to 5 years, calculating relative outcomes across stay, move, and transfer categories." },{ n:"04",t:"Statistical Reporting",b:"We output relative fitting ratios and confidence intervals backed by cohort sample sizes." }].map(c=>(
                <div key={c.n} style={{ borderRadius: R4, padding: "22px 24px", background: CANVAS, border: "none" }}>
                  <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:12 }}>
                    <span style={{ fontFamily:MONO,fontSize:11,color:DIM }}>{c.n}</span>
                    <p style={{ fontFamily:SANS,fontWeight:500,fontSize:15,color:INK,margin:0,letterSpacing:"-0.01em" }}>{c.t}</p>
                  </div>
                  <p style={{ fontFamily:SANS,fontSize:13.5,color:MID,lineHeight:1.7,margin:0 }}>{c.b}</p>
                </div>
              ))}
            </div>
            <div style={{ background:DARK,borderRadius:R6,padding:"28px 32px" }}>
              <Label light>What we explicitly do not do</Label>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:20 }}>
                {["We do not use protected attributes (gender, caste, religion, disability) in any model.","We do not auto-decide. Every output is a decision aid and the human always chooses.","We do not guarantee outcomes. All outputs are probabilities with explicit uncertainty."].map((t,i)=>(
                  <div key={i} style={{ display:"flex",gap:10 }}>
                    <span style={{ fontFamily:MONO,fontSize:11,color:"rgba(255,255,255,0.3)",flexShrink:0,marginTop:2 }}>{String(i+1).padStart(2,"0")}</span>
                    <p style={{ fontFamily:SANS,fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.65,margin:0 }}>{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ background: WHITE, border: "none", borderRadius: R4, padding: "26px 28px" }}>
            <Label>Data Sourcing and Confidence Math</Label>
            <h3 style={{ fontFamily: SANS, fontWeight: 600, fontSize: 16, color: INK, margin: "0 0 10px" }}>Confidence Index Criteria</h3>
            <p style={{ fontFamily: SANS, fontSize: 13.5, color: MID, lineHeight: 1.6, marginBottom: 20 }}>
              The confidence tags (HIGH, MEDIUM, LOW) displayed next to simulations are calculated dynamically using three mathematical thresholds:
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
              {[
                { title: "Matched Sample Size (N)", desc: "HIGH confidence requires N >= 200 matched trajectories. MEDIUM requires N >= 100. Below 100 drops score to LOW." },
                { title: "Outcome Completion %", desc: "We track how many matched nodes in our database completed the timeline (e.g. stayed 3 full years). Must exceed 75% for high rating." },
                { title: "Sourcing Diversification", desc: "Requires nodes from at least 3 distinct source buckets (campus records, public registries, and integrated HRMS logs)." }
              ].map((item, idx) => (
                <div key={idx} style={{ background: CANVAS, padding: "14px 16px", borderRadius: R4 }}>
                  <p style={{ fontFamily: SANS, fontWeight: 600, fontSize: 13.5, color: INK, margin: "0 0 6px" }}>{item.title}</p>
                  <p style={{ fontFamily: SANS, fontSize: 12, color: MID, lineHeight: 1.5, margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
            <h3 style={{ fontFamily: SANS, fontWeight: 600, fontSize: 16, color: INK, margin: "0 0 10px" }}>Algorithmic Fairness & Bias Controls</h3>
            <p style={{ fontFamily: SANS, fontSize: 13.5, color: MID, lineHeight: 1.6, margin: 0 }}>
              To control college-tier and brand bias, the Meridian simulator performs background-relative normalization. Rather than evaluating absolute outcomes, the engine focuses on relative improvement rates. For instance, we compare how much Tier-3 graduates improved their goal attainment rates by selecting option A over option B. This focuses the advice on actionable decisions rather than immutable credentials.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function HelpCenterScreen() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const faqs = [
    { id: "1", q: "How does the Meridian Engine guarantee data privacy?", a: "All career outcomes used in the Career Evolution Graph are completely anonymized and aggregated. Personally identifiable information (PII) is stripped out during extraction, and we strictly ignore protected attributes such as gender, race, or religion in our modeling process." },
    { id: "2", q: "Why is a product startup offer calculated to have higher goal attainment than a high-CTC service role?", a: "Based on 312+ historical trajectories of Tier-2/3 CS students between 2021 and 2025, starting in a product startup role exposes freshers to end-to-end stack ownership, rapid shipping cycles, and modern system architectures. This leads to a 3.2x higher rate of transitioning into SDE-2 or Tech Lead roles at premium product firms within 3 years compared to service cohorts, even if the initial salary is slightly lower." },
    { id: "3", q: "What variables drive the stay vs move simulation forecasts?", a: "We analyze team-level transition paths, your tech stack's market momentum, tenure levels, and average promotion cycle times inside your current company. For external moves, we also overlay current market window trends (e.g., funding cycles, hiring freezes) to model variance in compensation growth and early attrition risk." },
    { id: "4", q: "How are candidate ramp-up speeds computed?", a: "We reference the candidate's previous employers, their sizes, their core tech stacks, and their average tenure with historical telemetry of similar hires in your specific team. A candidate transitioning from a fast-paced environment with a matching stack historically achieves full productivity 20-30% faster." }
  ];

  const filtered = faqs.filter(
    item => item.q.toLowerCase().includes(search.toLowerCase()) || item.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Support Documentation" top="Frequently Asked Questions" bottom="System Clarifications." sub="Technical answers regarding model confidence, data pipeline privacy, and trajectory metrics."/>
      <div style={{ padding: "32px 48px" }}>
        <div style={{ display: "flex", alignItems: "center", borderRadius: R4, background: CANVAS, border: "none", padding: "2px 14px", marginBottom: 20 }}>
          <Search size={18} color={DIM} style={{ marginRight: 10 }}/>
          <input 
            type="text" 
            placeholder="Search FAQs (e.g., privacy, startup, sample size)..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, padding: "12px 0", border: "none", background: "transparent", outline: "none", fontFamily: SANS, fontSize: 14, color: INK }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.length > 0 ? (
            filtered.map(faq => {
              const isExpanded = expandedId === faq.id;
              return (
                <div key={faq.id} style={{ borderRadius: R4, background: CANVAS, border: "none", overflow: "hidden" }}>
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : faq.id)}
                    style={{ width: "100%", padding: "18px 22px", background: "transparent", border: "none", outline: "none", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left" }}
                  >
                    <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 14.5, color: INK }}>{faq.q}</span>
                    <span style={{ fontSize: 18, color: DIM }}>{isExpanded ? "−" : "+"}</span>
                  </button>
                  {isExpanded && (
                    <div style={{ padding: "0 22px 20px", borderTop: `1px solid ${LINE}`, background: CANVAS }}>
                      <p style={{ fontFamily: SANS, fontSize: 13.5, color: MID, lineHeight: 1.7, margin: "14px 0 0" }}>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div style={{ textAlign: "center", padding: "40px 0", border: `1px dashed ${LINE}`, borderRadius: R4, background: WHITE }}>
              <p style={{ fontFamily: SANS, fontSize: 14, color: MID, margin: 0 }}>No FAQs matched your search query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface AdminConsoleProps {
  latency: number;
  setLatency: (l: number) => void;
  graphProfiles: number;
  setGraphProfiles: (p: number) => void;
}

function AdminConsole({ latency, setLatency, graphProfiles, setGraphProfiles }: AdminConsoleProps) {
  const [success, setSuccess] = useState(false);
  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Administration Console" top="Global Engine Parameters" bottom="Simulation Configuration." sub="Adjust graph size thresholds, network latencies, and mock server state parameters."/>
      <div style={{ padding: "32px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ borderRadius: R4, padding: "22px 24px", background: CANVAS, border: "none" }}>
              <Label>Synthetic Data Volume</Label>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: "center" }}>
                <span style={{ fontFamily: SANS, fontSize: 13, color: MID }}>Minimum (100M)</span>
                <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: INK }}>{graphProfiles} Million Profiles</span>
                <span style={{ fontFamily: SANS, fontSize: 13, color: MID }}>Maximum (1B)</span>
              </div>
              <input 
                type="range" 
                min={100} 
                max={1000} 
                step={50}
                value={graphProfiles} 
                onChange={e => setGraphProfiles(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: INK, cursor: "pointer" }}
              />
            </div>
            <div style={{ borderRadius: R4, padding: "22px 24px", background: CANVAS, border: "none" }}>
              <Label>API Model Latency Simulation</Label>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: "center" }}>
                <span style={{ fontFamily: SANS, fontSize: 13, color: MID }}>Instant (0ms)</span>
                <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: INK }}>{latency} ms Delay</span>
                <span style={{ fontFamily: SANS, fontSize: 13, color: MID }}>High (1500ms)</span>
              </div>
              <input 
                type="range" 
                min={0} 
                max={1500} 
                step={100}
                value={latency} 
                onChange={e => setLatency(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: INK, cursor: "pointer" }}
              />
            </div>
            <button 
              onClick={() => { setSuccess(true); setTimeout(() => setSuccess(false), 2000); }}
              style={{ width: "fit-content", padding: "12px 24px", borderRadius: R4, background: INK, color: WHITE, fontFamily: SANS, fontSize: 13.5, fontWeight: 600, border: "none", cursor: "pointer" }}
            >
              Apply Changes
            </button>
            {success && <span style={{ color: "green", fontSize: 13, fontFamily: SANS }}>Settings updated!</span>}
          </div>
          <div>
            <div style={{ border: "none", borderRadius: R4, padding: "20px 22px", background: CANVAS }}>
              <Label>Engine Status</Label>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { k: "Graph Engine", v: "ONLINE", c: "green" },
                  { k: "Entity Resolver", v: "IDLE", c: "blue" },
                  { k: "Telemetry Sync", v: "ONLINE", c: "green" }
                ].map((s, idx) => (
                  <div key={idx} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: SANS, fontSize: 13, color: MID }}>{s.k}</span>
                    <span style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 700, color: s.c === "green" ? "#2E7D32" : "#1565C0" }}>{s.v}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 24, borderTop: `1px solid ${LINE}`, paddingTop: 20 }}>
                <Label>Pulsing Graph Nodes</Label>
                <div style={{ height: 100, background: WHITE, borderRadius: R4, border: "none", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <svg width="100%" height="100%">
                    <line x1="20%" y1="50%" x2="50%" y2="20%" stroke={LINE} strokeWidth={1.5}/>
                    <line x1="20%" y1="50%" x2="50%" y2="80%" stroke={LINE} strokeWidth={1.5}/>
                    <line x1="50%" y1="20%" x2="80%" y2="50%" stroke={LINE} strokeWidth={1.5}/>
                    <line x1="50%" y1="80%" x2="80%" y2="50%" stroke={LINE} strokeWidth={1.5}/>
                    <circle cx="20%" cy="50%" r="5" fill={INK}/>
                    <circle cx="50%" cy="20%" r="5" fill={INK}/>
                    <circle cx="50%" cy="80%" r="5" fill={INK}/>
                    <circle cx="80%" cy="50%" r="5" fill={INK}/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Student flow ──────────────────────────────────────────────────────────────

function S_Onboarding({ next, prevStep, goalText, goalSubText, selectedInterests, setSelectedInterests }:{ next:()=>void; prevStep:()=>void; goalText:string; goalSubText:string; selectedInterests:string[]; setSelectedInterests:React.Dispatch<React.SetStateAction<string[]>> }) {
  const [customInput,setCustomInput]=useState("");
  const [showCustom,setShowCustom]=useState(false);
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalVal, setGoalVal] = useState(goalText);

  const toggle=(t:string)=> setSelectedInterests(s=>s.includes(t)?s.filter(x=>x!==t):[...s,t]);
  const addCustom=()=>{
    const v=customInput.trim();
    if(v&&!selectedInterests.includes(v)){ setSelectedInterests(s=>[...s,v]); }
    setCustomInput(""); setShowCustom(false);
  };
  const presets=["Backend / Systems","Data / ML","Frontend / Product","Infrastructure / DevOps","Full Stack"];
  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Trajectory Configuration" top="Profile Customization" bottom="Interests & Roadmap Targets." sub="Aligning interests and goal parameters to seed the cohort trajectory generator."/>
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to NextMove Hub</button>
        <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:28 }}>
          <div>
            <Label>Quick interest selection</Label>
            <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginBottom:28 }}>
              {presets.map(t=>{
                const on=selectedInterests.includes(t);
                return (
                  <button key={t} onClick={()=>toggle(t)} style={{ padding:"6px 14px", borderRadius:R99, border:"none", background:on?INK:CANVAS, color:on?WHITE:MID, fontFamily:SANS, fontSize:13, cursor:"pointer", fontWeight:500 }}>
                    {t}
                  </button>
                );
              })}

              {/* Custom option slot */}
              {showCustom ? (
                <div style={{ display:"flex",alignItems:"center",gap:0,borderRadius:R99,overflow:"hidden",background:CANVAS }}>
                  <input
                    autoFocus
                    value={customInput}
                    onChange={e=>setCustomInput(e.target.value)}
                    onKeyDown={e=>{ if(e.key==="Enter") addCustom(); if(e.key==="Escape"){ setShowCustom(false); setCustomInput(""); } }}
                    placeholder="e.g. Product Design"
                    style={{ flex:1,padding:"6px 12px",border:"none",background:"transparent",fontFamily:SANS,fontSize:13,color:INK,outline:"none" }}
                  />
                  <button onClick={addCustom} style={{ padding:"6px 12px",background:INK,border:"none",color:WHITE,fontFamily:SANS,fontSize:12,fontWeight:500,cursor:"pointer",flexShrink:0 }}>
                    Add
                  </button>
                </div>
              ) : (
                <button onClick={()=>setShowCustom(true)} style={{ padding:"6px 14px",borderRadius:R99,border:"none",background:CANVAS,color:MID,fontFamily:SANS,fontSize:13,fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:6 }}>
                  <span style={{ fontSize:16,lineHeight:1,color:DIM,fontWeight:300 }}>+</span>
                  Add custom
                </button>
              )}
            </div>

            {/* Custom tags added by user */}
            {selectedInterests.filter(s=>!presets.includes(s)).length>0&&(
              <div style={{ display:"flex",flexWrap:"wrap",gap:6,marginBottom:16 }}>
                {selectedInterests.filter(s=>!presets.includes(s)).map(t=>(
                  <button key={t} onClick={()=>setSelectedInterests(s=>s.filter(x=>x!==t))} style={{ display:"flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:99,background:INK,color:WHITE,fontFamily:SANS,fontSize:12.5,fontWeight:500,border:"none",cursor:"pointer" }}>
                    {t}<span style={{ opacity:0.6,fontSize:14,lineHeight:1 }}>×</span>
                  </button>
                ))}
              </div>
            )}

            <div style={{ border: "none",borderRadius:4,padding:"16px 20px",background:CANVAS,marginBottom:22 }}>
              <Label>Confirm your goal</Label>
              {editingGoal ? (
                <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                  <input 
                    value={goalVal} 
                    onChange={e => setGoalVal(e.target.value)} 
                    style={{ flex: 1, padding: "5px 10px", borderRadius: 4, border: "none", fontFamily: SANS, fontSize: 13.5 }}
                  />
                  <button onClick={() => setEditingGoal(false)} style={{ padding: "5px 10px", background: INK, color: WHITE, borderRadius: R99, border: "none", cursor: "pointer" }}>Save</button>
                </div>
              ) : (
                <p style={{ fontFamily:SANS,fontWeight:500,fontSize:15,color:INK,margin:"0 0 4px" }}>{goalVal}</p>
              )}
              <p style={{ fontFamily:SANS,fontSize:13,color:MID,margin:"0 0 12px" }}>{goalSubText}</p>
              <button onClick={() => setEditingGoal(!editingGoal)} style={{ padding:"5px 12px",borderRadius:R99,border: "none",background:WHITE,fontFamily:MONO,fontSize:10,color:MID,cursor:"pointer" }}>
                {editingGoal ? "Close" : "Edit goal"}
              </button>
            </div>
            <button onClick={next} disabled={selectedInterests.length===0} style={{ padding:"10px 20px",borderRadius:R99,background:selectedInterests.length>0?INK:"#D1D5DB",color:WHITE,fontFamily:SANS,fontWeight:500,fontSize:14,border:"none",cursor:selectedInterests.length>0?"pointer":"not-allowed" }}>
              Start My Plan
            </button>
          </div>

          {/* Right col padded down to align with first option button, not the label */}
          <div style={{ paddingTop:28 }}>
            <div style={{ border: "none",borderRadius:4,padding:"20px 22px",background:CANVAS }}>
              <Label>How this works</Label>
              {["We find students with your profile, goal, and constraints.","We trace their real trajectories over 2-5 years.","We surface what actions led to your goal, ranked by impact.","Sample sizes are always shown. No black boxes."].map((t,i)=>(
                <div key={i} style={{ display:"flex",gap:10,marginBottom:i<3?14:0 }}>
                  <span style={{ fontFamily:MONO,fontSize:10,color:DIM,flexShrink:0,marginTop:2 }}>{i+1}</span>
                  <p style={{ fontFamily:SANS,fontSize:12.5,color:MID,lineHeight:1.65,margin:0 }}>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SActionPlanProps {
  next: () => void;
  prevStep: () => void;
  actions: any[];
  setActions: React.Dispatch<React.SetStateAction<any[]>>;
}

function S_ActionPlan({ next, prevStep, actions, setActions }: SActionPlanProps) {
  const [subTab, setSubTab] = useState<"plan" | "market" | "tracker">("plan");
  const [customLink, setCustomLink] = useState("");
  const [verified, setVerified] = useState(false);

  const toggleCheck = (id: string) => {
    setActions(prev => prev.map(a => a.id === id ? { ...a, done: !a.done } : a));
  };

  const addAction = (title: string, impact: string) => {
    const id = `act-${Date.now()}`;
    if (!actions.some(a => a.text === title)) {
      setActions(prev => [...prev, { id, text: title, done: false, detail: "Standard preparations item", time: "Dynamic", impact, confidence: "HIGH" }]);
    }
    setSubTab("tracker");
  };

  const completed = actions.filter(a => a.done).length;
  const pct = actions.length > 0 ? Math.round((completed / actions.length) * 100) : 0;

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Pre-Decision Action Plan" top="Your 90-Day Ranked Plan." bottom="What Actually Moves the Needle."
        extra={<div style={{ display:"flex",gap:20,padding:"12px 18px",borderRadius:R4,background:CANVAS }}><div><p style={{ fontFamily:MONO,fontSize:9,color:DIM,margin:"0 0 3px",letterSpacing:"0.08em" }}>PROFILE</p><p style={{ fontFamily:SANS,fontWeight:500,fontSize:13,color:INK,margin:0 }}>Aarav S. · Tier-3 CS · Pune</p></div><div style={{ width:1,background:LINE }}/><div><p style={{ fontFamily:MONO,fontSize:9,color:DIM,margin:"0 0 3px",letterSpacing:"0.08em" }}>GOAL</p><p style={{ fontFamily:SANS,fontWeight:500,fontSize:13,color:INK,margin:0 }}>Product Backend SDE · 2-3yr</p></div></div>}
      />
      <div style={{ padding:"0 48px", borderBottom: "none", display:"flex", marginBottom: 20 }}>
        {[{ k:"plan",l:"Ranked Preparations" },{ k:"market",l:"Skill Market Trends" },{ k:"tracker",l:`Progress Tracker (${pct}%)` }].map(t=>(
          <button key={t.k} onClick={()=>setSubTab(t.k as any)} style={{ padding:"13px 18px", background:"transparent", border:"none", borderBottom:`2px solid ${subTab===t.k?INK:"transparent"}`, fontFamily:SANS, fontSize:13.5, fontWeight:subTab===t.k?600:400, color:subTab===t.k?INK:MID, cursor:"pointer" }}>
            {t.l}
          </button>
        ))}
      </div>
      <div style={{ padding:"16px 48px 32px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Onboarding</button>
        {subTab === "plan" && (
          <div>
            <div style={{ display:"flex",flexDirection:"column",gap:12,marginBottom:24 }}>
              {actions.map(a=>(
                <div key={a.id} style={{ borderRadius:R4,padding:"20px 24px", background: CANVAS }}>
                  <div style={{ display:"flex",gap:16,alignItems:"flex-start" }}>
                    <span style={{ fontFamily:MONO,fontSize:11,color:DIM,flexShrink:0,marginTop:3 }}>0{a.id.slice(-1) || "1"}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16,marginBottom:12 }}>
                        <div><p style={{ fontFamily:SANS,fontWeight:500,fontSize:15,color:INK,letterSpacing:"-0.01em",margin:"0 0 3px" }}>{a.text}</p><p style={{ fontFamily:SANS,fontSize:12.5,color:MID,margin:0 }}>{a.detail}</p></div>
                        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                          <Tag>Confidence: {a.confidence}</Tag>
                          <button 
                            onClick={() => toggleCheck(a.id)}
                            style={{ padding: "5px 14px", border: "none", borderRadius: R99, background: a.done ? INK : CANVAS, color: a.done ? WHITE : INK, fontFamily: SANS, fontSize: 11.5, cursor: "pointer", fontWeight: 500 }}
                          >
                            {a.done ? "Completed ✓" : "Add to tracker"}
                          </button>
                        </div>
                      </div>
                      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,borderTop:`1px solid ${LINE}`,paddingTop:14 }}>
                        <div><p style={{ fontFamily:MONO,fontSize:9,color:DIM,letterSpacing:"0.08em",margin:"0 0 4px" }}>TIME</p><p style={{ fontFamily:SANS,fontSize:12.5,color:INK,fontWeight:500,margin:0 }}>{a.time}</p></div>
                        <div><p style={{ fontFamily:MONO,fontSize:9,color:DIM,letterSpacing:"0.08em",margin:"0 0 4px" }}>EXPECTED IMPACT</p><p style={{ fontFamily:SANS,fontSize:12.5,color:INK,fontWeight:500,margin:0 }}>{a.impact}</p></div>
                        <div><p style={{ fontFamily:MONO,fontSize:9,color:DIM,letterSpacing:"0.08em",margin:"0 0 4px" }}>EVIDENCE</p><p style={{ fontFamily:MONO,fontSize:11,color:MID,margin:0 }}>{a.n}</p></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display:"flex",gap:12 }}>
              <button onClick={next} style={{ padding:"10px 20px",borderRadius:R99,background:INK,color:WHITE,fontFamily:SANS,fontWeight:500,fontSize:14,border:"none",cursor:"pointer" }}>Compare Offers</button>
            </div>
          </div>
        )}

        {subTab === "market" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            {[
              { title: "Node.js & fastify APIs", trend: "+42%", rate: "Rising", desc: "Standard REST APIs implementation in fintech stacks. High starting base multiplier.", impact: "3.2x higher offer rate" },
              { title: "Kafka Event Queues", trend: "+31%", rate: "Rising", desc: "Data streaming and ledger updates. Key differentiator for high-end SDE positions.", impact: "+110% SDE offer conversion" },
              { title: "Generic Blockchain Certs", trend: "-28%", rate: "Declining", desc: "Low corporate retention ROI. Waning market demand since Q1 2025.", impact: "Minimal career leverage" }
            ].map((item, idx) => (
              <div key={idx} style={{ borderRadius: R4, padding: "18px 20px", background: CANVAS, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 14 }}>{item.title}</span>
                    <span style={{ fontFamily: MONO, fontSize: 11, fontWeight: 700, color: item.rate === "Rising" ? "green" : "red" }}>{item.trend}</span>
                  </div>
                  <p style={{ fontFamily: SANS, fontSize: 12.5, color: MID, lineHeight: 1.5, marginBottom: 14 }}>{item.desc}</p>
                </div>
                {item.rate === "Rising" ? (
                  <button 
                    onClick={() => addAction(`Build project with: ${item.title}`, item.impact)}
                    style={{ padding: "6px 12px", border: "none", background: CANVAS, color: INK, fontFamily: MONO, fontSize: 9.5, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}
                  >
                    ADD TO PLAN CHECKLIST
                  </button>
                ) : (
                  <div style={{ background: CANVAS, padding: "6px 0", borderRadius: 4, color: DIM, fontFamily: MONO, fontSize: 9.5, textAlign: "center" }}>LOW DEMAND WINDOW</div>
                )}
              </div>
            ))}
          </div>
        )}

        {subTab === "tracker" && (
          <div style={{ maxWidth: 600 }}>
            <div style={{ background: CANVAS, borderRadius: R4, padding: "20px 22px", marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, alignItems: "center" }}>
                <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 14.5 }}>Actions Completed</span>
                <span style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700 }}>{pct}% Done</span>
              </div>
              <div style={{ height: 6, background: CANVAS, borderRadius: 99, overflow: "hidden", marginBottom: 20 }}>
                <div style={{ width: `${pct}%`, height: "100%", background: "green", transition: "width 0.3s ease" }}/>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {actions.map(a => (
                  <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", background: WHITE, borderRadius: R2 }}>
                    <input 
                      type="checkbox" 
                      checked={a.done}
                      onChange={() => toggleCheck(a.id)}
                      style={{ width: 16, height: 16, cursor: "pointer", accentColor: INK }}
                    />
                    <div>
                      <span style={{ fontFamily: SANS, fontSize: 13, fontWeight: 500, textDecoration: a.done ? "line-through" : "none" }}>{a.text}</span>
                      <span style={{ display: "block", fontFamily: MONO, fontSize: 9.5, color: DIM }}>IMPACT: {a.impact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: CANVAS, borderRadius: R4, padding: "20px 22px", marginTop: 20 }}>
              <Label>Submit GitHub repository for verification</Label>
              <div style={{ display: "flex", borderRadius: R99, overflow: "hidden", background: WHITE }}>
                <input 
                  placeholder="e.g. https://github.com/aaravs/payments-ledger-fastify"
                  value={customLink}
                  onChange={e => setCustomLink(e.target.value)}
                  style={{ flex: 1, padding: "10px 14px", border: "none", outline: "none", fontFamily: SANS, fontSize: 13.5 }}
                />
                <button 
                  onClick={() => { if(customLink.trim()) { setVerified(true); setCustomLink(""); } }}
                  style={{ padding: "0 18px", border: "none", background: INK, color: WHITE, fontFamily: SANS, fontSize: 12.5, cursor: "pointer" }}
                >
                  Verify URL
                </button>
              </div>
              {verified && <span style={{ color: "green", fontSize: 12, fontFamily: SANS, display: "block", marginTop: 8 }}>GitHub repository verified and matched against stack signature! ✓</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface SOfferEntryProps {
  next: () => void;
  prevStep: () => void;
  offerA: any;
  setOfferA: any;
  offerB: any;
  setOfferB: any;
  offerC: any;
  setOfferC: any;
  hasOfferC: boolean;
  setHasOfferC: (c: boolean) => void;
}

function S_OfferEntry({ next, prevStep, offerA, setOfferA, offerB, setOfferB, offerC, setOfferC, hasOfferC, setHasOfferC }: SOfferEntryProps) {
  const [localOfferA, setLocalOfferA] = useState({ ...offerA });
  const [localOfferB, setLocalOfferB] = useState({ ...offerB });
  const [localOfferC, setLocalOfferC] = useState({ ...offerC });

  const handleSimulate = () => {
    setOfferA(localOfferA);
    setOfferB(localOfferB);
    setOfferC(localOfferC);
    next();
  };

  const handleCoChangeA = (co: string) => {
    const type = detectCompanyType(co);
    setLocalOfferA({ ...localOfferA, co, type });
  };

  const handleCoChangeB = (co: string) => {
    const type = detectCompanyType(co);
    setLocalOfferB({ ...localOfferB, co, type });
  };

  const handleCoChangeC = (co: string) => {
    const type = detectCompanyType(co);
    setLocalOfferC({ ...localOfferC, co, type });
  };

  const renderOfferForm = (label: string, fields: any, setFields: any, onCoChange: (co: string) => void, borderStyle = LINE, darkHeader = false) => {
    return (
      <div style={{ borderRadius: R4, background: CANVAS, overflow: "hidden" }}>
        <div style={{ padding: "12px 20px", background: darkHeader ? INK : CANVAS, borderBottom: "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: MONO, fontSize: 10, color: darkHeader ? "rgba(255,255,255,0.4)" : DIM, letterSpacing: "0.08em" }}>{label}</span>
          <Tag inv={darkHeader}>{fields.type.toUpperCase()}</Tag>
        </div>
        <div style={{ padding: "20px" }}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontFamily: MONO, fontSize: 9.5, color: DIM, display: "block", marginBottom: 4 }}>COMPANY</label>
            <input 
              value={fields.co} 
              onChange={e => onCoChange(e.target.value)} 
              style={{ width: "100%", padding: "8px 10px", borderRadius: R2, border: "none", background: WHITE, fontFamily: SANS, fontSize: 13.5, outline: "none" }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontFamily: MONO, fontSize: 9.5, color: DIM, display: "block", marginBottom: 4 }}>ROLE</label>
            <input 
              value={fields.role} 
              onChange={e => setFields({ ...fields, role: e.target.value })} 
              style={{ width: "100%", padding: "8px 10px", borderRadius: R2, border: "none", background: WHITE, fontFamily: SANS, fontSize: 13.5, outline: "none" }}
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontFamily: MONO, fontSize: 9.5, color: DIM, display: "block", marginBottom: 4 }}>CTC (LPA)</label>
              <input 
                value={fields.ctc} 
                onChange={e => setFields({ ...fields, ctc: e.target.value })} 
                style={{ width: "100%", padding: "8px 10px", borderRadius: R2, border: "none", background: WHITE, fontFamily: SANS, fontSize: 13.5, outline: "none" }}
              />
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontFamily: MONO, fontSize: 9.5, color: DIM, display: "block", marginBottom: 4 }}>LOCATION</label>
              <input 
                value={fields.loc} 
                onChange={e => setFields({ ...fields, loc: e.target.value })} 
                style={{ width: "100%", padding: "8px 10px", borderRadius: R2, border: "none", background: WHITE, fontFamily: SANS, fontSize: 13.5, outline: "none" }}
              />
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontFamily: MONO, fontSize: 9.5, color: DIM, display: "block", marginBottom: 4 }}>COMPANY TYPE</label>
            <select 
              value={fields.type} 
              onChange={e => setFields({ ...fields, type: e.target.value })} 
              style={{ width: "100%", padding: "8px 10px", borderRadius: R2, border: "none", background: WHITE, fontFamily: SANS, fontSize: 13.5, outline: "none" }}
            >
              <option value="Product">Product Tech</option>
              <option value="Service">IT Services</option>
              <option value="Startup">Early Startup</option>
            </select>
          </div>
          <div>
            <label style={{ fontFamily: MONO, fontSize: 9.5, color: DIM, display: "block", marginBottom: 4 }}>TECH STACK</label>
            <input 
              value={fields.stack} 
              onChange={e => setFields({ ...fields, stack: e.target.value })} 
              style={{ width: "100%", padding: "8px 10px", borderRadius: R2, border: "none", background: WHITE, fontFamily: SANS, fontSize: 13.5, outline: "none" }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Offer Entry" top="Offer Comparative Analytics" bottom="Simulated Career Paths." sub="We match against Meridian's company graph to auto-tag employer type and stack."/>
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Action Plan</button>
        
        <div style={{ display:"grid", gridTemplateColumns: hasOfferC ? "1fr 1fr 1fr" : "1fr 1fr", gap:20, marginBottom:22 }}>
          {renderOfferForm("OFFER A", localOfferA, setLocalOfferA, handleCoChangeA, LINE, false)}
          {renderOfferForm("OFFER B", localOfferB, setLocalOfferB, handleCoChangeB, INK, true)}
          {hasOfferC && renderOfferForm("OFFER C", localOfferC, setLocalOfferC, handleCoChangeC, LINE, false)}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ padding:"13px 18px", borderRadius:4, background:CANVAS, border: "none", flex: 1, marginRight: 16 }}>
            <span style={{ fontFamily:SANS, fontSize:13, color:INK, fontWeight:500 }}>Goal confirmed: </span>
            <span style={{ fontFamily:SANS, fontSize:13, color:MID }}>Product Backend SDE in 2-3 years · Aarav S. · Tier-3 CSE, Pune</span>
          </div>
          {!hasOfferC && (
            <button 
              onClick={() => setHasOfferC(true)}
              style={{ padding: "12px 18px", borderRadius: 4, border: `1px dashed ${LINE}`, background: WHITE, color: MID, fontFamily: SANS, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}
            >
              <Plus size={16}/> Add third offer
            </button>
          )}
        </div>

        <button onClick={handleSimulate} style={{ padding:"10px 20px", borderRadius:R99, background:INK, color:WHITE, fontFamily:SANS, fontWeight:500, fontSize:14, border:"none", cursor:"pointer" }}>
          Simulate Outcomes
        </button>
      </div>
    </div>
  );
}

interface SOfferResultsProps {
  next: () => void;
  prevStep: () => void;
  showEvidence: () => void;
  onChoose: (o: "a" | "b" | "c") => void;
  offerA: any;
  offerB: any;
  offerC: any;
  hasOfferC: boolean;
}

function S_OfferResults({ next, prevStep, showEvidence, onChoose, offerA, offerB, offerC, hasOfferC }: SOfferResultsProps) {
  const [sel,setSel]=useState<"a"|"b"|"c">("b");

  // Dynamic simulation equations
  const sim = (o: any) => {
    const num = parseFloat(o.ctc.replace(/[^0-9.]/g, "")) || 4.5;
    const isProd = o.type === "Product";
    const isStartup = o.type === "Startup";
    
    let attain = isProd ? 46 : isStartup ? 35 : 22;
    if (o.stack.toLowerCase().includes("node") || o.stack.toLowerCase().includes("go") || o.stack.toLowerCase().includes("python")) attain += 5;
    
    let ret = isProd ? 45 : isStartup ? 30 : 65;
    if (num < 5) ret -= 10;
    
    let exitRisk = isProd ? 12 : isStartup ? 18 : 8;
    let promo = isProd ? 35 : isStartup ? 50 : 14;
    let sal = `Rs. ${(num * 1.5).toFixed(1)}-${(num * 2.2).toFixed(1)}L`;
    
    return {
      attain: `${attain}%`,
      ret: `${ret}%`,
      exitRisk: `${exitRisk}%`,
      promo: `${promo}%`,
      sal,
      score: attain * 0.5 + promo * 0.3 + ret * 0.2
    };
  };

  const resA = sim(offerA);
  const resB = sim(offerB);
  const resC = hasOfferC ? sim(offerC) : null;
  
  let best = "b";
  let maxScore = resB.score;
  if (resA.score > maxScore) {
    best = "a";
    maxScore = resA.score;
  }
  if (resC && resC.score > maxScore) {
    best = "c";
  }

  const getAttain = (id: "a" | "b" | "c") => {
    if (id === "a") return parseFloat(resA.attain);
    if (id === "b") return parseFloat(resB.attain);
    return resC ? parseFloat(resC.attain) : 0;
  };

  const getCo = (id: "a" | "b" | "c") => {
    if (id === "a") return offerA.co;
    if (id === "b") return offerB.co;
    return offerC.co;
  };

  const mult = (getAttain(best) / getAttain(best === "b" ? "a" : "b") || 1.0).toFixed(1);

  const offersList = [
    { id: "a" as const, label: `OFFER A · ${offerA.type.toUpperCase()}`, co: offerA.co, ctc: `Rs. ${offerA.ctc} LPA · ${offerA.loc}`, metrics: [{ k: "Goal attainment (3yr)", v: resA.attain }, { k: "Retention 2+ years", v: resA.ret }, { k: "SDE-2 promotion odds", v: resA.promo }, { k: "3yr median salary", v: resA.sal }, { k: "Early-exit risk", v: resA.exitRisk }] },
    { id: "b" as const, label: `OFFER B · ${offerB.type.toUpperCase()}`, co: offerB.co, ctc: `Rs. ${offerB.ctc} LPA · ${offerB.loc}`, metrics: [{ k: "Goal attainment (3yr)", v: resB.attain }, { k: "Retention 2+ years", v: resB.ret }, { k: "SDE-2 promotion odds", v: resB.promo }, { k: "3yr median salary", v: resB.sal }, { k: "Early-exit risk", v: resB.exitRisk }] },
    ...(hasOfferC && resC ? [{ id: "c" as const, label: `OFFER C · ${offerC.type.toUpperCase()}`, co: offerC.co, ctc: `Rs. ${offerC.ctc} LPA · ${offerC.loc}`, metrics: [{ k: "Goal attainment (3yr)", v: resC.attain }, { k: "Retention 2+ years", v: resC.ret }, { k: "SDE-2 promotion odds", v: resC.promo }, { k: "3yr median salary", v: resC.sal }, { k: "Early-exit risk", v: resC.exitRisk }] }] : [])
  ];

  const currentSelection = offersList.find(o => o.id === sel);

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <div style={{ padding:"12px 48px",borderBottom: "none",background:CANVAS,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
        <span style={{ fontFamily:SANS,fontSize:13,color:INK }}><strong>Goal:</strong> Product Backend SDE in 3 years</span>
        <span style={{ fontFamily:MONO,fontSize:11,color:DIM }}>312 similar trajectories</span>
      </div>
      <PageHeader label="Offer Simulation Results" top="Comparative Results" bottom="Predictive Cohort Projections." sub="Analyzing transition odds, retention ratios, and salary bands against similar historical trajectories."/>
      <div style={{ padding:"32px 48px 32px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Offer Entry</button>
        <div style={{ display:"grid",gridTemplateColumns: hasOfferC ? "1fr 1fr 1fr" : "1fr 1fr",gap:16,marginBottom:22 }}>
          {offersList.map(o=>{
            const on=sel===o.id;
            const isRec = best === o.id;
            return (
              <div key={o.id} onClick={()=>setSel(o.id)} style={{ borderRadius:R4,border: "none",background:on?INK:CANVAS,cursor:"pointer",boxShadow:on?"0 4px 12px rgba(0,0,0,0.1)":"none",transition:"all 0.18s" }}>
                {isRec && <div style={{ padding:"7px 18px",background:on?WHITE:CANVAS,textAlign:"center", borderBottom: "none" }}><span style={{ fontFamily:MONO,fontSize:9.5,fontWeight:600,color:on?INK:DIM,letterSpacing:"0.04em" }}>{mult}x more likely to reach your goal</span></div>}
                <div style={{ padding:"22px 22px" }}>
                  <p style={{ fontFamily:MONO,fontSize:9.5,color:on?"rgba(255,255,255,0.6)":DIM,letterSpacing:"0.08em",margin:"0 0 10px" }}>{o.label}</p>
                  <p style={{ fontFamily:SANS,fontWeight:600,fontSize:26,color:on?WHITE:INK,letterSpacing:"-0.035em",lineHeight:1,margin:"0 0 5px" }}>{o.co}</p>
                  <p style={{ fontFamily:MONO,fontSize:12.5,color:on?"rgba(255,255,255,0.7)":MID,margin:"0 0 20px" }}>{o.ctc}</p>
                  <div style={{ borderTop:`1px solid ${on?"rgba(255,255,255,0.2)":LINE}` }}>
                    {o.metrics.map((m,i)=>(
                      <div key={i} style={{ display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:i<o.metrics.length-1?`1px solid ${on?"rgba(255,255,255,0.1)":LINE}`:"none" }}>
                        <span style={{ fontFamily:SANS,fontSize:12.5,color:on?"rgba(255,255,255,0.7)":MID }}>{m.k}</span>
                        <span style={{ fontFamily:NUM,fontWeight:400,fontSize:16,color:on?WHITE:INK,letterSpacing:"-0.01em" }}>{m.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ background:CANVAS,borderRadius:4,padding:"24px 28px",marginBottom:20, border: "none" }}>
          <Label>Simulation summary</Label>
          <p style={{ fontFamily:SANS,fontSize:14.5,color:INK,lineHeight:1.72,margin:0 }}>
            For your goal, choosing <strong>Offer {best.toUpperCase()} ({getCo(best)})</strong> has a <strong>~{mult}x higher probability of success</strong> compared to other options. Based on historical outcomes, selecting a {best === "b" ? "product" : "startup"} context provides superior promotion velocity and SDE-2 exit optionality, despite minor variance in short-term attrition risk.
          </p>
        </div>
        <div style={{ display:"flex",gap:12 }}>
          <button onClick={showEvidence} className="btn-secondary" style={{ padding:"10px 20px", border:"none" }}>See Evidence</button>
          <button onClick={()=>{ onChoose(sel); next(); }} className="btn-primary" style={{ padding:"10px 20px", border:"none" }}>Choose and Confirm</button>
        </div>
      </div>
    </div>
  );
}

function S_Outcome({ next, prevStep, chosen, offerA, offerB, offerC, hasOfferC, onConfirmChoice }:{ next:()=>void; prevStep:()=>void; chosen:"a"|"b"|"c"; offerA:any; offerB:any; offerC:any; hasOfferC:boolean; onConfirmChoice:(co:string)=>void }) {
  const getConfirmedCo = () => {
    if (chosen === "a") return offerA.co;
    if (chosen === "b") return offerB.co;
    return offerC.co;
  };
  const getConfirmedCtc = () => {
    if (chosen === "a") return `Rs. ${offerA.ctc} LPA · ${offerA.loc}`;
    if (chosen === "b") return `Rs. ${offerB.ctc} LPA · ${offerB.loc}`;
    return `Rs. ${offerC.ctc} LPA · ${offerC.loc}`;
  };

  const handleLogChoice = () => {
    onConfirmChoice(getConfirmedCo());
    next();
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Outcome Confirmation" top="Decision Confirmation" bottom="Outcome Tracking Initiated." sub="Your choice has been logged to the trajectory verification queue for longitudinal cohort tracking."/>
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Results</button>
        <div style={{ display:"flex", alignItems:"center", gap:16, padding:"20px 24px", borderRadius:R4, background:WHITE, marginBottom:22, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <div style={{ flex:1 }}>
            <p style={{ fontFamily:MONO, fontSize:9.5, color:DIM, letterSpacing:"0.08em", margin:"0 0 6px" }}>CONFIRMED SELECTION</p>
            <p style={{ fontFamily:SANS, fontWeight:600, fontSize:18, color:INK, margin:"0 0 3px", letterSpacing:"-0.02em" }}>{getConfirmedCo()}</p>
            <p style={{ fontFamily:MONO, fontSize:12, color:MID, margin:0 }}>{getConfirmedCtc()}</p>
          </div>
          <div style={{ width:36, height:36, borderRadius:R99, background:CANVAS, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <ShieldCheck size={20} color={INK}/>
          </div>
        </div>
        <div style={{ borderRadius:R4, padding:"20px 24px", background:CANVAS, marginBottom:22 }}>
          <p style={{ fontFamily:SANS, fontWeight:600, fontSize:14, color:INK, margin:"0 0 8px" }}>Would you let us check in on your progress?</p>
          <p style={{ fontFamily:SANS, fontSize:13, color:MID, lineHeight:1.65, margin:"0 0 16px" }}>
            A 3-question survey at 6, 12, and 24 months. Anonymised and voluntary. Your real outcome is what makes the model smarter.
          </p>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={handleLogChoice} className="btn-primary" style={{ padding:"8px 18px", border:"none" }}>Yes, I am in</button>
            <button onClick={handleLogChoice} className="btn-secondary" style={{ padding:"8px 18px", border:"none" }}>Maybe later</button>
          </div>
        </div>
        <button onClick={handleLogChoice} style={{ padding:"13px 28px", borderRadius:R99, background:INK, color:WHITE, fontFamily:SANS, fontWeight:600, fontSize:14, border:"none", cursor:"pointer" }}>
          Save and Go to Dashboard
        </button>
      </div>
    </div>
  );
}

// ─── Professional flow ─────────────────────────────────────────────────────────

function P_Trajectory({ next, prevStep }:{ next:(step?: number)=>void; prevStep:()=>void }) {
  const [metricDetail, setMetricDetail] = useState<string | null>(null);
  
  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Trajectory Health" top="Cohort Benchmarks" bottom="Active Trajectory Evaluation." sub="Comparing tenure cycles, base compensation percentiles, and role evolution maps."/>
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Meridian Hub</button>
        
        {metricDetail ? (
          <div style={{ border: "none", borderRadius:R4, padding:"20px 24px", background:WHITE, marginBottom: 28, animation: "fadeIn 0.2s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 14.5 }}>Cohort breakdown: {metricDetail}</span>
              <button onClick={() => setMetricDetail(null)} className="btn-secondary" style={{ padding: "3px 14px", border: "none", fontSize: 12 }}>Close detail</button>
            </div>
            <p style={{ fontFamily: SANS, fontSize: 13, color: MID, lineHeight: 1.5, margin: "0 0 16px" }}>
              Comparing your telemetry against 189 matched professionals in the graph. Standard deviation in base compensation: +/- 12%.
            </p>
            <div style={{ background: CANVAS, padding: "14px 16px", borderRadius: R4, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <p style={{ fontFamily: MONO, fontSize: 10, color: DIM, margin: "0 0 8px" }}>YOUR PATH POSITION</p>
                <p style={{ fontFamily: SANS, fontSize: 14, fontWeight: 500, color: INK, margin: 0 }}>
                  {metricDetail === "Comp band" ? "Rs. 24L Base (Median)" : metricDetail === "Years in level" ? "2.2 Years (82nd percentile)" : "SDE-2 Core Backend"}
                </p>
              </div>
              <div>
                <p style={{ fontFamily: MONO, fontSize: 10, color: DIM, margin: "0 0 8px" }}>PEER PATH DENSITY</p>
                <p style={{ fontFamily: SANS, fontSize: 14, fontWeight: 500, color: INK, margin: 0 }}>
                  {metricDetail === "Comp band" ? "Rs. 24-30L (Interquartile range)" : metricDetail === "Years in level" ? "1.8 Years average transition window" : "74% transitioned to SDE-3 / Lead by Year 3"}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:14,marginBottom:28 }}>
          {[
            { m:"Role level",self:"SDE-2",peers:"SDE-2/3",s:"On par" },
            { m:"Comp band",self:"Rs. 22-26L",peers:"Rs. 24-30L",s:"Slightly below" },
            { m:"Years in level",self:"2.2yr",peers:"1.8yr",s:"Slightly behind" },
            { m:"Impactful moves",self:"1",peers:"1.4",s:"On par" }
          ].map((r,i)=>(
            <div 
              key={i} 
              onClick={() => setMetricDetail(r.m)}
              style={{ borderRadius:R4,padding:"18px 20px", background: CANVAS, cursor: "pointer" }}
            >
              <Label>{r.m}</Label>
              <p style={{ fontFamily:NUM,fontWeight:400,fontSize:26,color:INK,letterSpacing:"-0.01em",margin:"0 0 4px" }}>{r.self}</p>
              <p style={{ fontFamily:SANS,fontSize:12,color:MID,margin:"0 0 12px" }}>Peer median: {r.peers}</p>
              <Tag inv={r.s==="On par"}>{r.s}</Tag>
            </div>
          ))}
        </div>
        <div style={{ background:DARK,borderRadius:R6,padding:"26px 30px" }}>
          <Label light>Suggested next simulations</Label>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
            {[
              { t: "Simulate internal move to Payments team", step: 1 },
              { t: "Evaluate staying in current squad for 12 more months", step: 1 },
              { t: "Explore external moves to Series B startups", step: 1 },
              { t: "Compare senior IC vs tech lead paths", step: 1 }
            ].map((item,i)=>(
              <button key={i} onClick={() => next(item.step)} style={{ padding:"13px 16px",borderRadius:R99,background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.13)",color:WHITE,fontFamily:SANS,fontSize:13,cursor:"pointer",textAlign:"left" }}>
                {item.t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function P_MoveSetup({ next, prevStep }:{ next:()=>void; prevStep:()=>void }) {
  const [sel,setSel]=useState<number|null>(null);
  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Move Decision Setup" top="Decision Modeling" bottom="Scenarios & Transitions."
        extra={<div style={{ padding:"12px 18px",borderRadius:R4,background:CANVAS }}><p style={{ fontFamily:MONO,fontSize:9,color:DIM,margin:"0 0 3px",letterSpacing:"0.08em" }}>CURRENT ROLE</p><p style={{ fontFamily:SANS,fontWeight:500,fontSize:13,color:INK,margin:0 }}>Senior SDE · Fintech · Bangalore · 4yr</p></div>}
      />
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Trajectory Benchmarks</button>
        <div style={{ display:"flex",flexDirection:"column",gap:10,marginBottom:24 }}>
          {["Stay in current team (Infra / Payments infra)","Move internally to Payments product team (new domain and stack)","Explore external, product fintech company"].map((o,i)=>(
            <button key={i} onClick={()=>setSel(i)} style={{ padding:"17px 22px",borderRadius:R99,border:`1.5px solid ${sel===i?INK:LINE}`,background:sel===i?INK:WHITE,color:sel===i?WHITE:INK,fontFamily:SANS,fontSize:14,fontWeight:500,cursor:"pointer",textAlign:"left",transition:"all 0.15s",display:"flex",alignItems:"center",gap:16 }}>
              <span style={{ fontFamily:MONO,fontSize:11,opacity:0.45 }}>{["01","02","03"][i]}</span>
              {o}
            </button>
          ))}
        </div>
        <button onClick={next} disabled={sel===null} className="btn-primary" style={{ padding:"13px 28px", border:"none", background:sel!==null?INK:"#D1D5DB", cursor:sel!==null?"pointer":"not-allowed" }}>
          Simulate All Options
        </button>
      </div>
    </div>
  );
}

function P_MoveResults({ next, prevStep, showEvidence, onConfirmChoice }:{ next:()=>void; prevStep:()=>void; showEvidence:()=>void; onConfirmChoice:(co:string)=>void }) {
  const [sel,setSel]=useState(1);
  const opts=[
    { label:"OPTION A",title:"Stay in current team",tag:"Status quo",metrics:[{ k:"Promotion to Tech Lead (3yr)",v:"18%" },{ k:"Goal attainment",v:"22%" },{ k:"Comp growth (3yr)",v:"+18%" },{ k:"Attrition risk (12mo)",v:"72%" }],sum:"Staying without a domain change shows low promotion velocity for similar profiles at this tenure stage." },
    { label:"OPTION B",title:"Internal move, Payments",tag:"Recommended",metrics:[{ k:"Promotion to Tech Lead (3yr)",v:"54%" },{ k:"Goal attainment",v:"61%" },{ k:"Comp growth (3yr)",v:"+38%" },{ k:"Attrition risk (12mo)",v:"31%" }],sum:"1.7x more likely to reach tech lead path vs staying. Domain shift is the key driver in similar trajectories." },
    { label:"OPTION C",title:"External, Fintech",tag:"High upside / volatile",metrics:[{ k:"Promotion to Tech Lead (3yr)",v:"42%" },{ k:"Goal attainment",v:"48%" },{ k:"Comp growth (3yr)",v:"+55%" },{ k:"Attrition risk (12mo)",v:"44%" }],sum:"High upside on comp. External moves for similar profiles showed wider outcome variance." },
  ];

  const handleConfirm = () => {
    onConfirmChoice(opts[sel].title);
    next();
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Move Simulation Results" top="Comparative Analysis" bottom="Transition Path Projections." sub="Evaluating tech lead promotion velocity, exit risks, and salary growth over 36 months."/>
      <div style={{ padding:"32px 48px 32px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Move Setup</button>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:22 }}>
          {opts.map((o,i)=>{
            const on=sel===i;
            return (
              <div key={i} onClick={()=>setSel(i)} style={{ borderRadius:R4,border: "none",background:on?INK:CANVAS,cursor:"pointer",boxShadow:on?"0 12px 36px rgba(0,0,0,0.16)":"none",transition:"all 0.18s",overflow:"hidden" }}>
                <div style={{ padding:"9px 18px",background:on?WHITE:CANVAS,borderBottom:"none" }}>
                  <span style={{ fontFamily:MONO,fontSize:9.5,fontWeight:600,color:on?INK:DIM,letterSpacing:"0.04em" }}>{o.tag}</span>
                </div>
                <div style={{ padding:"18px 20px" }}>
                  <p style={{ fontFamily:MONO,fontSize:9.5,color:on?"rgba(255,255,255,0.3)":DIM,letterSpacing:"0.08em",margin:"0 0 8px" }}>{o.label}</p>
                  <p style={{ fontFamily:SANS,fontWeight:500,fontSize:17,color:on?WHITE:INK,letterSpacing:"-0.02em",margin:"0 0 16px" }}>{o.title}</p>
                  {o.metrics.map((m,j)=>(
                    <div key={j} style={{ display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:j<o.metrics.length-1?`1px solid ${on?"rgba(255,255,255,0.06)":LINE}`:"none" }}>
                      <span style={{ fontFamily:SANS,fontSize:11.5,color:on?"rgba(255,255,255,0.48)":MID }}>{m.k}</span>
                      <span style={{ fontFamily:NUM,fontWeight:400,fontSize:15,color:on?WHITE:INK,letterSpacing:"-0.01em" }}>{m.v}</span>
                    </div>
                  ))}
                  <p style={{ fontFamily:SANS,fontSize:12,color:on?"rgba(255,255,255,0.45)":MID,lineHeight:1.65,margin:"14px 0 0",borderTop:`1px solid ${on?"rgba(255,255,255,0.06)":LINE}`,paddingTop:12 }}>{o.sum}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display:"flex",gap:12 }}>
          <button onClick={showEvidence} className="btn-secondary" style={{ padding:"12px 22px", border:"none" }}>See Evidence</button>
          <button onClick={handleConfirm} className="btn-primary" style={{ padding:"12px 22px", border:"none" }}>Confirm and Log Decision</button>
        </div>
      </div>
    </div>
  );
}

function P_CheckIn({ prevStep, onSubmitSurvey }:{ prevStep:()=>void; onSubmitSurvey:(answers: string[])=>void }) {
  const [ans, setAns] = useState<Record<number, string>>({});
  const [success, setSuccess] = useState(false);
  const questions = [
    "Are you still in the same role and company?",
    "If you moved, what is your new role and company type?",
    "Any promotion or significant new responsibilities?"
  ];

  const handleSelect = (idx: number, opt: string) => {
    setAns({ ...ans, [idx]: opt });
  };

  const handleSubmit = () => {
    if (Object.keys(ans).length === 3) {
      onSubmitSurvey(Object.values(ans));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      alert("Please answer all three questions first!");
    }
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Outcome Check-In" top="Outcome Check-In" bottom="Trajectory Verification Sync." sub="Triggered at 12 months post-decision to verify role status and align statistical model accuracy."/>
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Results</button>
        
        {success && (
          <div style={{ border: "none", borderRadius: R4, background: "rgba(0,128,0,0.04)", padding: "16px 20px", marginBottom: 20, display: "flex", gap: 10, alignItems: "center" }}>
            <Check size={20} color="green"/>
            <span style={{ fontFamily: SANS, color: "green", fontSize: 14, fontWeight: 500 }}>Survey logged successfully! Graph updated.</span>
          </div>
        )}

        <div style={{ display:"flex",flexDirection:"column",gap:14,maxWidth:560 }}>
          {questions.map((q,i)=>(
            <div key={i} style={{ border: "none",borderRadius:R4,padding:"20px 22px", background: WHITE }}>
              <Label>Question {i+1}</Label>
              <p style={{ fontFamily:SANS,fontWeight:500,fontSize:14,color:INK,margin:"0 0 14px" }}>{q}</p>
              <div style={{ display:"flex",gap:8 }}>
                {["Yes","No","Not applicable"].map(a=>(
                  <button 
                    key={a} 
                    onClick={() => handleSelect(i, a)}
                    style={{ padding:"7px 16px",borderRadius:R4,border:`1.5px solid ${ans[i]===a?INK:LINE}`,background:ans[i]===a?INK:WHITE,color:ans[i]===a?WHITE:INK,fontFamily:SANS,fontSize:13,cursor:"pointer" }}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button onClick={handleSubmit} className="btn-primary" style={{ marginTop:24,padding:"13px 28px",border:"none" }}>Submit Outcomes</button>
      </div>
    </div>
  );
}

// ─── Employer flow ─────────────────────────────────────────────────────────────

interface ERetentionProps {
  next: () => void;
  prevStep: () => void;
  team: any[];
  setTeam: React.Dispatch<React.SetStateAction<any[]>>;
}

function E_Retention({ next, prevStep, team, setTeam }: ERetentionProps) {
  const [intName, setIntName] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState("");
  const rl=(r:number)=>r>=60?"HIGH":r>=35?"MEDIUM":"LOW";

  const applyIntervention = (empName: string, action: string, newRisk: number) => {
    setTeam(prev => prev.map(e => e.name === empName ? { ...e, risk: newRisk } : e));
    setSuccessMsg(`Intervention applied for ${empName}: ${action}! Risk decreased to ${newRisk}%.`);
    setIntName(null);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Retention Dashboard" top="Retention Monitoring" bottom="Predictive Attrition Analysis." sub="Evaluating resignation risk indices across your department based on historical career movement indicators."/>
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Meridian Hub</button>
        
        {successMsg && (
          <div style={{ border: "none", borderRadius: R4, background: "rgba(0,128,0,0.03)", padding: "16px 20px", marginBottom: 20, display: "flex", gap: 10, alignItems: "center" }}>
            <Check size={20} color="green"/>
            <span style={{ fontFamily: SANS, color: "green", fontSize: 14, fontWeight: 500 }}>{successMsg}</span>
          </div>
        )}

        {intName && (
          <div style={{ borderRadius:R4, padding:"20px 22px", background:WHITE, marginBottom:24, animation: "fadeIn 0.15s ease-out", boxShadow:"0 4px 20px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 14.5 }}>Select Intervention Action for {intName}</span>
              <button onClick={() => setIntName(null)} style={{ border: "none", background: "transparent", color: DIM, cursor: "pointer" }}>Cancel</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <button onClick={() => applyIntervention(intName, "15% Retention salary adjustments", 22)} style={{ padding: "12px 14px", border: "none", background: CANVAS, color: INK, fontFamily: SANS, fontSize: 12.5, borderRadius: R99, cursor: "pointer" }}>
                15% Retention salary adjustments (Risk drops to 22%)
              </button>
              <button onClick={() => applyIntervention(intName, "Role fast-track promotion path", 15)} style={{ padding: "12px 14px", border: "none", background: CANVAS, color: INK, fontFamily: SANS, fontSize: 12.5, borderRadius: R99, cursor: "pointer" }}>
                Role fast-track promotion path (Risk drops to 15%)
              </button>
              <button onClick={() => applyIntervention(intName, "Transfer to Payments Platform team", 30)} style={{ padding: "12px 14px", border: "none", background: CANVAS, color: INK, fontFamily: SANS, fontSize: 12.5, borderRadius: R99, cursor: "pointer" }}>
                Transfer to Payments Platform team (Risk drops to 30%)
              </button>
            </div>
          </div>
        )}

        <div style={{ border: "none",borderRadius:R4,overflow:"hidden",marginBottom:28 }}>
          <div style={{ display:"grid",gridTemplateColumns:"2fr 1.5fr 1fr 2fr 1fr",padding:"10px 22px",background:CANVAS,borderBottom: "none" }}>
            {["Employee","Role","Tenure","Attrition risk",""].map(h=><span key={h} style={{ fontFamily:MONO,fontSize:9.5,color:DIM,letterSpacing:"0.08em" }}>{h.toUpperCase()}</span>)}
          </div>
          {team.map((e,i)=>(
            <div key={i} style={{ display:"grid",gridTemplateColumns:"2fr 1.5fr 1fr 2fr 1fr",padding:"14px 22px",borderBottom:i<team.length-1?`1px solid ${LINE}`:"none",background:CANVAS,alignItems:"center" }}>
              <p style={{ fontFamily:SANS,fontWeight:500,fontSize:14,color:INK,margin:0 }}>{e.name}</p>
              <span style={{ fontFamily:SANS,fontSize:13,color:MID }}>{e.role}</span>
              <span style={{ fontFamily:MONO,fontSize:13,color:MID }}>{e.tenure}</span>
              <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                <div style={{ flex:1 }}><Bar pct={e.risk}/></div>
                <span style={{ fontFamily:MONO,fontSize:12,fontWeight:400,color:INK,width:30,textAlign:"right" }}>{e.risk}%</span>
                <Tag>{rl(e.risk)}</Tag>
              </div>
              <button onClick={() => setIntName(e.name)} className="btn-secondary" style={{ padding:"6px 14px", border:"none", fontSize:10 }}
              >
                Intervene
              </button>
            </div>
          ))}
        </div>
        <div style={{ background:DARK,borderRadius:R6,padding:"24px 28px" }}>
          <Label light>Actions</Label>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
            <button onClick={next} style={{ padding:"13px 16px",borderRadius:R99,background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.13)",color:WHITE,fontFamily:SANS,fontSize:13,cursor:"pointer",textAlign:"left" }}>Compare final candidates for Backend SDE role</button>
            <button onClick={() => setIntName("Rahul S.")} style={{ padding:"13px 16px",borderRadius:R99,background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.13)",color:WHITE,fontFamily:SANS,fontSize:13,cursor:"pointer",textAlign:"left" }}>Simulate retention intervention for Rahul S.</button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ECandidateSetupProps {
  next: () => void;
  prevStep: () => void;
  w: { ramp: number; retention: number; growth: number };
  setW: React.Dispatch<React.SetStateAction<{ ramp: number; retention: number; growth: number }>>;
  candA: any;
  setCandA: any;
  candB: any;
  setCandB: any;
}

function E_CandidateSetup({ next, prevStep, w, setW, candA, setCandA, candB, setCandB }: ECandidateSetupProps) {
  
  // Auto balances weights dynamically to ensure total sum is always 100%
  const handleWeightChange = (key: "ramp" | "retention" | "growth", newVal: number) => {
    const keys: ("ramp" | "retention" | "growth")[] = ["ramp", "retention", "growth"];
    const otherKeys = keys.filter(k => k !== key);
    const remaining = 100 - newVal;
    
    const sumOthers = w[otherKeys[0]] + w[otherKeys[1]];
    let val0 = 0;
    let val1 = 0;
    
    if (sumOthers > 0) {
      val0 = Math.round((w[otherKeys[0]] / sumOthers) * remaining);
      val1 = remaining - val0;
    } else {
      val0 = Math.round(remaining / 2);
      val1 = remaining - val0;
    }
    
    setW({
      [key]: newVal,
      [otherKeys[0]]: val0,
      [otherKeys[1]]: val1
    } as any);
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Candidate Comparison Setup" top="Candidate Fit Evaluation" bottom="Alignment Criteria Setup." sub="Configure weight distributions across ramp-up, retention, and growth vectors."/>
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Attrition Dashboard</button>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:24 }}>
          <div>
            <Label>Role context</Label>
            {([["Job / Role","Backend Engineer, Payments"],["Level","SDE-2"],["Team","Payments Platform"],["Stack","Node.js / Go / Kafka"]] as [string,string][]).map(([k,v])=>(
              <div key={k} style={{ marginBottom:14 }}>
                <p style={{ fontFamily:MONO,fontSize:9.5,color:DIM,letterSpacing:"0.08em",margin:"0 0 5px" }}>{k.toUpperCase()}</p>
                <div style={{ padding:"9px 12px",borderRadius:R4,border:"none",background:CANVAS,fontFamily:SANS,fontSize:13.5,color:INK }}>{v}</div>
              </div>
            ))}
          </div>
          <div>
            <Label>Success criteria weights (Auto-balancing)</Label>
            <p style={{ fontFamily:SANS,fontSize:12.5,color:MID,marginBottom:16,lineHeight:1.6 }}>Adjust priorities. Total will always auto-balance to 100%.</p>
            
            <div style={{ marginBottom:18 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                <span style={{ fontFamily:SANS,fontSize:13,color:INK }}>Ramp-up speed</span>
                <span style={{ fontFamily:MONO,fontSize:13,fontWeight:600,color:INK }}>{w.ramp}%</span>
              </div>
              <input type="range" min={10} max={70} value={w.ramp} onChange={e=>handleWeightChange("ramp", +e.target.value)} style={{ width:"100%",accentColor:INK, cursor: "pointer" }}/>
            </div>
            
            <div style={{ marginBottom:18 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                <span style={{ fontFamily:SANS,fontSize:13,color:INK }}>Retention horizon</span>
                <span style={{ fontFamily:MONO,fontSize:13,fontWeight:600,color:INK }}>{w.retention}%</span>
              </div>
              <input type="range" min={10} max={70} value={w.retention} onChange={e=>handleWeightChange("retention", +e.target.value)} style={{ width:"100%",accentColor:INK, cursor: "pointer" }}/>
            </div>

            <div style={{ marginBottom:18 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                <span style={{ fontFamily:SANS,fontSize:13,color:INK }}>Growth and promotion potential</span>
                <span style={{ fontFamily:MONO,fontSize:13,fontWeight:600,color:INK }}>{w.growth}%</span>
              </div>
              <input type="range" min={10} max={70} value={w.growth} onChange={e=>handleWeightChange("growth", +e.target.value)} style={{ width:"100%",accentColor:INK, cursor: "pointer" }}/>
            </div>

            <div style={{ padding:"11px 14px",borderRadius:R4,background:CANVAS,border:"none" }}>
              <p style={{ fontFamily:MONO,fontSize:11,color:MID,margin:0 }}>Total Summed Weights: {w.ramp + w.retention + w.growth}%</p>
            </div>
          </div>
        </div>
        <div style={{ marginTop:24 }}>
          <Label>Finalists from ATS pipeline (Editable)</Label>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:22 }}>
            <div style={{ borderRadius:R4,padding:"16px 18px",background:CANVAS }}>
              <input 
                value={candA.name} 
                onChange={e => setCandA({ ...candA, name: e.target.value })}
                style={{ width: "100%", border: "none", outline: "none", fontFamily:SANS,fontWeight:500,fontSize:14,color:INK, background: "transparent", marginBottom: 4 }}
              />
              <input 
                value={candA.bg} 
                onChange={e => setCandA({ ...candA, bg: e.target.value })}
                style={{ width: "100%", border: "none", outline: "none", fontFamily:SANS,fontSize:12,color:MID, background: "transparent" }}
              />
            </div>
            <div style={{ borderRadius:R4,padding:"16px 18px",background:INK }}>
              <input 
                value={candB.name} 
                onChange={e => setCandB({ ...candB, name: e.target.value })}
                style={{ width: "100%", border: "none", outline: "none", fontFamily:SANS,fontWeight:500,fontSize:14,color:WHITE, background: "transparent", marginBottom: 4 }}
              />
              <input 
                value={candB.bg} 
                onChange={e => setCandB({ ...candB, bg: e.target.value })}
                style={{ width: "100%", border: "none", outline: "none", fontFamily:SANS,fontSize:12,color:"rgba(255,255,255,0.45)", background: "transparent" }}
              />
            </div>
          </div>
          <button onClick={next} className="btn-primary" style={{ padding:"13px 28px",border:"none" }}>Run Simulation</button>
        </div>
      </div>
    </div>
  );
}

interface ECandidateResultsProps {
  next: () => void;
  prevStep: () => void;
  showEvidence: () => void;
  w: { ramp: number; retention: number; growth: number };
  candA: any;
  candB: any;
}

function E_CandidateResults({ next, prevStep, showEvidence, w, candA, candB }: ECandidateResultsProps) {
  const [sel,setSel]=useState(1);

  // Dynamic weights evaluation math
  const wRamp = w.ramp / 100;
  const wRet = w.retention / 100;
  const wGro = w.growth / 100;

  const scoreA = Math.round((0.85 * wRamp + 0.65 * wRet + 0.35 * wGro) * 100);
  const scoreB = Math.round((0.75 * wRamp + 0.80 * wRet + 0.54 * wGro) * 100);

  const recommendedIndex = scoreB >= scoreA ? 1 : 0;
  const recommendedName = recommendedIndex === 1 ? "Sneha R." : "Aryan M.";

  const cands=[
    { label:"CANDIDATE A",name: candA.name.split(",")[1]?.trim() || "Aryan M.",bg: candA.bg,metrics:[{ k:"Ramp-up, full productivity in 3mo",v:"85%" },{ k:"Retention at 12 months",v:"71%" },{ k:"Retention at 24 months",v:"58%" },{ k:"Promotion likelihood (2yr)",v:"35%" }],risk:"Moderate market demand, poach risk exists. Strong ramp-up profile.", score: scoreA },
    { label:"CANDIDATE B",name: candB.name.split(",")[1]?.trim() || "Sneha R.",bg: candB.bg,metrics:[{ k:"Ramp-up, full productivity in 3mo",v:"75%" },{ k:"Retention at 12 months",v:"83%" },{ k:"Retention at 24 months",v:"74%" },{ k:"Promotion likelihood (2yr)",v:"54%" }],risk:"High demand profile, BITS fintech alumni show strong org loyalty.",rec:true, score: scoreB },
  ];

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <div style={{ padding:"11px 48px",borderBottom: "none",background:CANVAS,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
        <span style={{ fontFamily:SANS,fontSize:13,color:INK }}><strong>Role:</strong> Backend Engineer, Payments · SDE-2</span>
        <span style={{ fontFamily:MONO,fontSize:11,color:DIM }}>Weighted: {w.ramp}% ramp / {w.retention}% retention / {w.growth}% growth</span>
      </div>
      <PageHeader label="Candidate Simulation Results" top="Predictive Fit Analysis" bottom="Weighted Match Results." sub="Aggregated matching indices based on success profiles in payments platform teams."/>
      <div style={{ padding:"32px 48px 32px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Candidate Setup</button>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:22 }}>
          {cands.map((c,i)=>{
            const on=sel===i;
            const isRec = i === recommendedIndex;
            return (
              <div key={i} onClick={()=>setSel(i)} style={{ borderRadius:R4,border: "none",background:on?INK:WHITE,cursor:"pointer",boxShadow:on?"0 12px 36px rgba(0,0,0,0.16)":"none",overflow:"hidden",transition:"all 0.18s" }}>
                {isRec && <div style={{ padding:"7px 18px",background:on?WHITE:INK,textAlign:"center" }}><span style={{ fontFamily:MONO,fontSize:9.5,fontWeight:600,color:on?INK:WHITE,letterSpacing:"0.04em" }}>{c.score}% Weighted Fit Alignment</span></div>}
                <div style={{ padding:"20px 22px" }}>
                  <p style={{ fontFamily:MONO,fontSize:9.5,color:on?"rgba(255,255,255,0.3)":DIM,letterSpacing:"0.08em",margin:"0 0 8px" }}>{c.label} · FIT: {c.score}%</p>
                  <p style={{ fontFamily:SANS,fontWeight:600,fontSize:24,color:on?WHITE:INK,letterSpacing:"-0.03em",margin:"0 0 3px" }}>{c.name}</p>
                  <p style={{ fontFamily:MONO,fontSize:12,color:on?"rgba(255,255,255,0.42)":MID,margin:"0 0 18px" }}>{c.bg}</p>
                  <div style={{ borderTop:`1px solid ${on?"rgba(255,255,255,0.09)":LINE}` }}>
                    {c.metrics.map((m,j)=>(
                      <div key={j} style={{ display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:j<c.metrics.length-1?`1px solid ${on?"rgba(255,255,255,0.06)":LINE}`:"none" }}>
                        <span style={{ fontFamily:SANS,fontSize:12,color:on?"rgba(255,255,255,0.48)":MID }}>{m.k}</span>
                        <span style={{ fontFamily:NUM,fontWeight:400,fontSize:16,color:on?WHITE:INK,letterSpacing:"-0.01em" }}>{m.v}</span>
                      </div>
                    ))}
                  </div>
                  <p style={{ fontFamily:SANS,fontSize:12,color:on?"rgba(255,255,255,0.42)":MID,lineHeight:1.65,margin:"13px 0 0",borderTop:`1px solid ${on?"rgba(255,255,255,0.06)":LINE}`,paddingTop:11 }}>{c.risk}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ background:DARK,borderRadius:R6,padding:"22px 26px",marginBottom:20 }}>
          <Label light>Recommendation</Label>
          <p style={{ fontFamily:SANS,fontSize:14.5,color:WHITE,lineHeight:1.7,margin:0 }}>
            Based on your success weighting constraints, <strong>Candidate {recommendedIndex === 1 ? "B" : "A"} ({recommendedName}) aligns better</strong>. Aryan M. offers slightly faster ramp-up velocity (85% vs 75%), but Sneha R. exhibits superior 24-month retention probabilities (74% vs 58%) and higher long-term growth potential in fintech teams.
          </p>
        </div>
        <div style={{ display:"flex",gap:12 }}>
          <button onClick={showEvidence} className="btn-secondary" style={{ padding:"12px 22px", border:"none" }}>See Evidence</button>
          <button onClick={next} className="btn-primary" style={{ padding:"12px 22px", border:"none" }}>Select Candidate and Log</button>
        </div>
      </div>
    </div>
  );
}

function E_LogOutcome({ prevStep, onConfirmChoice }:{ prevStep:()=>void; onConfirmChoice:(name:string)=>void }) {
  const [logged, setLogged] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  const handleLog = (name: string) => {
    setLogged([...logged, name]);
  };

  const handleSave = () => {
    if (logged.length > 0) {
      onConfirmChoice(logged.join(", "));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div style={{ animation: "fadeIn 0.2s ease" }}>
      <PageHeader label="Employer Outcome Logging" top="Recruiting Outcome Sync" bottom="Close the Loop." sub="Log onboarding status and actual hires to verify predictive precision metrics."/>
      <div style={{ padding:"32px 48px" }}>
        <button onClick={prevStep} style={{ display:"flex", alignItems:"center", gap:6, background:"transparent", border:"none", cursor:"pointer", color:MID, fontSize:13, marginBottom:16, padding:0 }}><ArrowLeft size={16}/> Back to Results</button>
        
        {success && (
          <div style={{ border: "none", borderRadius: R4, background: "rgba(0,128,0,0.03)", padding: "16px 20px", marginBottom: 20, display: "flex", gap: 10, alignItems: "center" }}>
            <Check size={20} color="green"/>
            <span style={{ fontFamily: SANS, color: "green", fontSize: 14, fontWeight: 500 }}>Hire outcome logged successfully in History!</span>
          </div>
        )}

        <div style={{ border: "none",borderRadius:R4,overflow:"hidden",marginBottom:22,maxWidth:720 }}>
          <div style={{ display:"grid",gridTemplateColumns:"2fr 2fr 1fr 1fr 1.5fr",padding:"10px 22px",background:CANVAS,borderBottom: "none" }}>
            {["Employee","Role hired","Joined","Still here","Action"].map(h=><span key={h} style={{ fontFamily:MONO,fontSize:9.5,color:DIM,letterSpacing:"0.08em" }}>{h.toUpperCase()}</span>)}
          </div>
          {[
            { name:"Sneha R.",role:"Backend Eng, Payments",join:"Mar 2025" },
            { name:"Aryan M.",role:"Not selected",join:"N/A" }
          ].map((e,i)=>(
            <div key={i} style={{ display:"grid",gridTemplateColumns:"2fr 2fr 1fr 1fr 1.5fr",padding:"14px 22px",borderBottom:i<1?`1px solid ${LINE}`:"none",background:CANVAS,alignItems:"center" }}>
              <p style={{ fontFamily:SANS,fontWeight:500,fontSize:14,color:INK,margin:0 }}>{e.name}</p>
              <span style={{ fontFamily:SANS,fontSize:13,color:MID }}>{e.role}</span>
              <span style={{ fontFamily:MONO,fontSize:12,color:MID }}>{e.join}</span>
              <span style={{ fontFamily: SANS, fontSize: 13 }}>{e.join !== "N/A" ? "Yes" : "No"}</span>
              {e.join !== "N/A" ? (
                <button 
                  disabled={logged.includes(e.name)}
                  onClick={() => handleLog(e.name)}
                  style={{ width: "fit-content", padding:"6px 14px",borderRadius:R99,border:logged.includes(e.name)? "none" : `1px solid ${LINE}`,background:logged.includes(e.name) ? "green" : WHITE, color:logged.includes(e.name) ? WHITE : INK, fontFamily:MONO,fontSize:10,cursor:logged.includes(e.name)? "default" : "pointer" }}
                >
                  {logged.includes(e.name) ? "Logged ✓" : "Log outcome"}
                </button>
              ) : <span style={{ fontFamily: MONO, fontSize: 10, color: DIM }}>N/A</span>}
            </div>
          ))}
        </div>
        <button onClick={handleSave} style={{ padding:"13px 28px",borderRadius:R99,background:INK,color:WHITE,fontFamily:SANS,fontWeight:500,fontSize:14,border:"none",cursor:"pointer" }}>Save Outcomes</button>
      </div>
    </div>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────────

type NavSection = "dashboard"|"hub"|"profile"|"history"|"settings"|"how-it-works"|"help"|"admin";

// Helper to parse state from URL hash
const parseHash = (hash: string) => {
  const defaultState = { nav: "dashboard" as NavSection, inFlow: false, flowRole: "student" as Role, step: 0 };
  if (!hash || hash === "#" || hash === "#/") return defaultState;
  const parts = hash.slice(2).split("/");
  if (parts[0] === "flow" && parts[1] && parts[2] !== undefined) {
    return {
      nav: "hub" as NavSection,
      inFlow: true,
      flowRole: parts[1] as Role,
      step: parseInt(parts[2], 10) || 0
    };
  }
  return {
    nav: parts[0] as NavSection,
    inFlow: false,
    flowRole: "student" as Role,
    step: 0
  };
};

export default function App() {
  const [role,setRole]       = useState<Role>("student");
  const [nav,setNav]         = useState<NavSection>("dashboard");
  const [inFlow,setInFlow]   = useState(false);
  const [flowRole,setFlowRole] = useState<Role>("student");
  const [step,setStep]       = useState(0);

  // Sync state from Hash on mount and popstate (back/forward)
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseHash(window.location.hash);
      setNav(parsed.nav);
      setInFlow(parsed.inFlow);
      setFlowRole(parsed.flowRole);
      setStep(parsed.step);
      if (parsed.inFlow) {
        setRole(parsed.flowRole);
      }
    };

    handlePopState();

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Sync state changes back to Hash
  useEffect(() => {
    let expectedHash = "";
    if (inFlow) {
      expectedHash = `#/flow/${flowRole}/${step}`;
    } else {
      expectedHash = `#/${nav}`;
    }
    if (window.location.hash !== expectedHash) {
      window.history.pushState({ nav, inFlow, flowRole, step }, "", expectedHash);
    }
  }, [nav, inFlow, flowRole, step]);

  const [showEv,setShowEv]   = useState(false);
  const [roleOpen,setRoleOpen] = useState(false);
  const [stuOffer,setStuOffer] = useState<"a"|"b"|"c">("b"); // offer confirmed in S_OfferResults
  
  // Custom global variables bounds
  const [goalText, setGoalText] = useState("Product Backend SDE");
  const [goalSubText, setGoalSubText] = useState("Entry level to SDE-2, product or fintech company");
  const [timeHorizonMin, setTimeHorizonMin] = useState(2);
  const [timeHorizonMax, setTimeHorizonMax] = useState(3.5);
  const [rangeMode, setRangeMode] = useState(true);
  
  const [education, setEducation] = useState([
    ["College", "Tier-3 Engineering College, Pune"],
    ["Branch", "Computer Science"],
    ["Graduation year", "2025"],
    ["CGPA band", "7.0 to 7.9"]
  ]);

  const [skills, setSkills] = useState([
    ["Primary stack", "Node.js, PostgreSQL, basic AWS"],
    ["Secondary", "Python (basic), REST APIs"],
    ["Internships", "0 (in progress)"],
    ["Projects", "1 personal project"]
  ]);

  const [offerA, setOfferA] = useState({ co: "Infosys", role: "Systems Engineer", ctc: "4.5", loc: "Pune", type: "Service" as any, stack: "Java / Spring Boot" });
  const [offerB, setOfferB] = useState({ co: "Razorpay", role: "Backend Engineer", ctc: "12", loc: "Bangalore", type: "Product" as any, stack: "Node.js / Go" });
  const [offerC, setOfferC] = useState({ co: "GrowthStartup", role: "SDE Intern", ctc: "6", loc: "Remote", type: "Startup" as any, stack: "Python / FastAPI" });
  const [hasOfferC, setHasOfferC] = useState(false);

  const [history, setHistory] = useState([
    { date:"Jun 2026",type:"Offer Simulation",options:"Infosys vs Razorpay",status:"Awaiting outcome" },
    { date:"Apr 2026",type:"Pre-Decision Plan",options:"Backend SDE, 90-day plan",status:"Completed" },
    { date:"Jan 2026",type:"Offer Simulation",options:"TCS vs Wipro",status:"Outcome confirmed" },
  ]);

  // Employer States
  const [w, setW] = useState({ ramp: 40, retention: 40, growth: 20 });
  const [candA, setCandA] = useState({ name: "Candidate A, Aryan M.", bg: "4yr · B.Tech NIT · ex-Swiggy Backend" });
  const [candB, setCandB] = useState({ name: "Candidate B, Sneha R.", bg: "3.5yr · B.E. BITS · ex-Cred Product Eng" });
  const [team, setTeam] = useState([
    { name:"Rahul S.",role:"Senior SDE",risk:72,tenure:"4yr" },
    { name:"Meera K.",role:"Data Engineer",risk:44,tenure:"2yr" },
    { name:"Arjun P.",role:"Backend SDE",risk:21,tenure:"1.5yr" },
    { name:"Divya R.",role:"SDE-2",risk:55,tenure:"3yr" }
  ]);

  // Student Checklist Actions
  const [actions, setActions] = useState([
    { id: "act-1", text: "Build 2 production-grade backend projects", detail: "Node.js + PostgreSQL, deployed to AWS, not just local or tutorial projects", time: "8-10 weeks @ 10 hrs/week", impact: "3.2x higher product SDE offer rate", n: "287 trajectories, Tier-2/3 CS, 2022-2025", confidence: "HIGH", done: false },
    { id: "act-2", text: "Complete 1 fintech or product internship", detail: "Stipend-only counts equally. Refer Redrob Internship Board.", time: "8-12 weeks", impact: "+110% offer conversion rate", n: "184 trajectories", confidence: "HIGH", done: false },
    { id: "act-3", text: "Solve 300+ LeetCode problems", detail: "Easy/medium mix, timed practice, arrays/trees/DP/graphs focus", time: "10-14 weeks @ 6 hrs/week", impact: "+80% interview clearance rate", n: "291 trajectories", confidence: "MEDIUM", done: false },
  ]);

  // Settings Toggles
  const [consent, setConsent] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [secureSync, setSecureSync] = useState(true);

  // Admin Variables
  const [latency, setLatency] = useState(0);
  const [graphProfiles, setGraphProfiles] = useState(700);

  // Simulating spinner state
  const [simulating, setSimulating] = useState(false);
  
  // Student interests state
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Backend / Systems"]);

  const startFlow = (r:Role) => { 
    setFlowRole(r); 
    setInFlow(true); 
    setStep(0); 
    setShowEv(false); 
    setNav("hub"); 
  };

  const startFlowAtStep = (r: Role, s: number) => {
    setFlowRole(r);
    setRole(r);
    setInFlow(true);
    setStep(s);
    setShowEv(false);
    setNav("hub");
  };

  const startCurrentFlow = () => startFlow(role);

  const next = () => { 
    setShowEv(false); 
    if (latency > 0 && (step === 2 && flowRole === "student" || step === 1 && flowRole === "professional" || step === 1 && flowRole === "employer")) {
      setSimulating(true);
      setTimeout(() => {
        setSimulating(false);
        setStep(s => s + 1);
      }, latency);
    } else {
      setStep(s => s + 1);
    }
  };

  const prevStep = () => {
    setShowEv(false);
    if (step > 0) {
      setStep(s => s - 1);
    } else {
      setInFlow(false);
      setNav("hub");
    }
  };

  const getHorizonText = () => rangeMode ? `${timeHorizonMin}–${timeHorizonMax} yr` : `${timeHorizonMin} yr`;

  const handleAddChoiceToHistory = (optionsName: string, typeName = "Offer Simulation") => {
    const today = new Date();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dateStr = `${months[today.getMonth()]} ${today.getFullYear()}`;
    
    setHistory(prev => [
      { date: dateStr, type: typeName, options: optionsName, status: "Outcome confirmed" },
      ...prev
    ]);
  };

  const handleRerun = (sim: any) => {
    if (sim.type === "Offer Simulation") {
      startFlowAtStep("student", 2);
    } else if (sim.type === "Move Simulation" || sim.type.includes("Move")) {
      startFlowAtStep("professional", 1);
    } else {
      startFlowAtStep("employer", 1);
    }
  };

  const goNav = (n:NavSection) => { setNav(n); if(n!=="hub") setInFlow(false); };

  const navItems:{key:NavSection;label:string}[] = [
    { key:"dashboard", label:"Dashboard" },
    { key:"hub", label:"Meridian Hub" },
    { key:"profile", label:"My Profile & Goals" },
    { key:"history", label:"History" },
    { key:"settings", label:"Settings" },
    { key:"how-it-works", label:"How It Works" },
    { key:"help", label:"Help & FAQ" },
    { key:"admin", label:"Admin Settings" }
  ];

  const roleLabels:Record<Role,string> = { student:"Student", professional:"Professional", employer:"Employer / HR" };
  const roleInitials:Record<Role,string> = { student:"AS", professional:"RS", employer:"PG" };

  let content:React.ReactNode;

  if (simulating) {
    content = (
      <div style={{ height: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <Loader2 size={36} className="animate-spin" style={{ color: INK, marginBottom: 12 }}/>
        <p style={{ fontFamily: SANS, fontSize: 15, fontWeight: 500, color: INK }}>Querying Meridian Evolution Graph...</p>
        <span style={{ fontFamily: MONO, fontSize: 10.5, color: DIM }}>Evaluating {graphProfiles} Million nodes...</span>
      </div>
    );
  } else if (showEv) {
    content = <EvidenceScreen back={()=>setShowEv(false)} totalProfiles={graphProfiles}/>;
  } else if (inFlow && nav==="hub") {
    if (flowRole==="student") {
      const screens=[
        <S_Onboarding key={0} next={next} prevStep={prevStep} goalText={goalText} goalSubText={goalSubText} selectedInterests={selectedInterests} setSelectedInterests={setSelectedInterests}/>,
        <S_ActionPlan key={1} next={next} prevStep={prevStep} actions={actions} setActions={setActions}/>,
        <S_OfferEntry key={2} next={next} prevStep={prevStep} offerA={offerA} setOfferA={setOfferA} offerB={offerB} setOfferB={setOfferB} offerC={offerC} setOfferC={setOfferC} hasOfferC={hasOfferC} setHasOfferC={setHasOfferC}/>,
        <S_OfferResults key={3} next={next} prevStep={prevStep} showEvidence={()=>setShowEv(true)} onChoose={setStuOffer} offerA={offerA} offerB={offerB} offerC={offerC} hasOfferC={hasOfferC}/>,
        <S_Outcome key={4} chosen={stuOffer} next={()=>{ setInFlow(false); setNav("dashboard"); }} prevStep={prevStep} offerA={offerA} offerB={offerB} offerC={offerC} hasOfferC={hasOfferC} onConfirmChoice={(co) => handleAddChoiceToHistory(co)}/>,
      ];
      content = screens[Math.min(step,screens.length-1)];
    } else if (flowRole==="professional") {
      const screens=[
        <P_Trajectory key={0} next={next} prevStep={prevStep}/>,
        <P_MoveSetup key={1} next={next} prevStep={prevStep}/>,
        <P_MoveResults key={2} next={next} prevStep={prevStep} showEvidence={()=>setShowEv(true)} onConfirmChoice={(co) => handleAddChoiceToHistory(co, "Move Simulation")}/>,
        <P_CheckIn key={3} prevStep={prevStep} onSubmitSurvey={(ans) => { handleAddChoiceToHistory(`Survey outcome: ${ans[0]}`, "Check-In Outcome"); setInFlow(false); setNav("dashboard"); }}/>,
      ];
      content = screens[Math.min(step,screens.length-1)];
    } else {
      const screens=[
        <E_Retention key={0} next={next} prevStep={prevStep} team={team} setTeam={setTeam}/>,
        <E_CandidateSetup key={1} next={next} prevStep={prevStep} w={w} setW={setW} candA={candA} setCandA={setCandA} candB={candB} setCandB={setCandB}/>,
        <E_CandidateResults key={2} next={next} prevStep={prevStep} showEvidence={()=>setShowEv(true)} w={w} candA={candA} candB={candB}/>,
        <E_LogOutcome key={3} prevStep={prevStep} onConfirmChoice={(name) => { handleAddChoiceToHistory(`Hired: ${name}`, "Recruiting Outcome"); setInFlow(false); setNav("dashboard"); }}/>,
      ];
      content = screens[Math.min(step,screens.length-1)];
    }
  } else {
    switch(nav) {
      case "dashboard": content=<HomeScreen role={role} goalText={`${goalText}, ${getHorizonText()}`} startFlow={startCurrentFlow} startFlowAtStep={startFlowAtStep} goNav={goNav}/>; break;
      case "hub":       content=<MeridianHub role={role} startFlow={startFlow}/>; break;
      case "profile":   content=<ProfileScreen education={education} setEducation={setEducation} skills={skills} setSkills={setSkills} goalText={goalText} setGoalText={setGoalText} goalSubText={goalSubText} setGoalSubText={setGoalSubText} timeHorizonMin={timeHorizonMin} setTimeHorizonMin={setTimeHorizonMin} timeHorizonMax={timeHorizonMax} setTimeHorizonMax={setTimeHorizonMax} rangeMode={rangeMode} setRangeMode={setRangeMode}/>; break;
      case "history":   content=<HistoryScreen history={history} onRerun={handleRerun}/>; break;
      case "how-it-works": content=<HowItWorksScreen/>; break;
      case "help": content=<HelpCenterScreen/>; break;
      case "admin": content=<AdminConsole latency={latency} setLatency={setLatency} graphProfiles={graphProfiles} setGraphProfiles={setGraphProfiles}/>; break;
      case "settings":
        content=(
          <div style={{ animation: "fadeIn 0.2s ease" }}>
            <PageHeader label="Settings" top="System Preferences" bottom="Data Sharing & Security." sub="Manage trajectory sharing consent, survey timings, and synchronization configurations."/>
            <div style={{ padding:"32px 48px" }}>
              {[
                { s: "Data sharing and tracking consent", d: "Allows Meridian to log your anonymized career outcomes to train future statistical projection models.", val: consent, setter: setConsent },
                { s: "Email Check-in survey notifications", d: "Opt-in to voluntary 3-question survey check-ins at 6, 12, and 24 months post-simulation.", val: emailAlerts, setter: setEmailAlerts },
                { s: "Secure Profile Synchronization", d: "Ensures secure sync between Meridian Campus, Professional, and integrated HRMS pipelines.", val: secureSync, setter: setSecureSync }
              ].map((item,i)=>(
                <div key={i} style={{ border: "none",borderRadius:R4,padding:"20px 24px",marginBottom:12,display:"flex",alignItems:"center",justifyContent:"space-between", background: WHITE }}>
                  <div>
                    <span style={{ fontFamily:SANS,fontSize:14.5,color:INK,fontWeight:600, display: "block", marginBottom: 3 }}>{item.s}</span>
                    <span style={{ fontFamily:SANS,fontSize:12,color:MID }}>{item.d}</span>
                  </div>
                  <button 
                    onClick={() => item.setter(!item.val)}
                    style={{ border: "none", width: 44, height: 22, borderRadius: R99, background: item.val ? INK : "#C4C4BE", display: "flex", alignItems: "center", padding: 2, cursor: "pointer", transition: "background-color 0.2s" }}
                  >
                    <div style={{ width: 18, height: 18, borderRadius: R99, background: WHITE, transform: item.val ? "translateX(22px)" : "translateX(0px)", transition: "transform 0.2s" }}/>
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
        break;
      default: content=<HomeScreen role={role} goalText={goalText} startFlow={startCurrentFlow} startFlowAtStep={startFlowAtStep} goNav={goNav}/>;
    }
  }

  return (
    <div style={{ height:"100vh",display:"flex",flexDirection:"column",overflow:"hidden",fontFamily:SANS,background:PAGE }}>
      <style>{`
        .btn-primary {
          background: ${INK} !important;
          color: ${WHITE} !important;
          border-radius: 9999px !important;
          border: none !important;
          font-weight: 500 !important;
          font-family: ${SANS} !important;
          transition: background-color 0.15s ease, opacity 0.15s ease !important;
          box-shadow: none !important;
          cursor: pointer;
        }
        .btn-primary:hover {
          opacity: 0.9 !important;
          background: ${INK} !important;
        }
        .btn-secondary {
          background: ${CANVAS} !important;
          color: ${INK} !important;
          border-radius: 9999px !important;
          border: none !important;
          font-weight: 500 !important;
          font-family: ${SANS} !important;
          transition: background-color 0.15s ease !important;
          box-shadow: none !important;
          cursor: pointer;
        }
        .btn-secondary:hover {
          background: #E4E4E7 !important;
        }
        .nav-btn {
          transition: background-color 0.15s ease !important;
        }
        .nav-btn:hover span {
          color: ${INK} !important;
        }
        .card-hover {
          transition: background-color 0.2s ease, border-color 0.2s ease !important;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03) !important;
        }
        .card-hover:hover {
          background: #FAFAFA !important;
          border-color: ${DIM} !important;
        }
        .sim-button {
          padding: 10px 20px;
          border-radius: 9999px;
          background: ${WHITE};
          border: 1px solid ${LINE};
          color: ${INK};
          font-family: ${SANS};
          font-size: 13.5px;
          font-weight: 500;
          cursor: pointer;
          text-align: left;
          transition: background-color 0.15s ease, border-color 0.15s ease;
        }
        .sim-button:hover {
          background: #F4F4F5;
          border-color: ${DIM};
        }
        .back-btn {
          transition: all 0.15s ease !important;
        }
        .back-btn:hover {
          color: ${INK} !important;
        }
        .pill-selectable {
          transition: all 0.15s ease !important;
        }
        .pill-selectable:hover {
          border-color: ${INK} !important;
          background: ${CANVAS} !important;
        }
      `}</style>
      {/* Nav */}
      <nav style={{ flexShrink:0,height:56,background:WHITE,borderBottom: "none",display:"flex",alignItems:"center",padding:"0 40px",gap:0 }}>
        <div style={{ marginRight:36 }}><Logo light={false}/></div>
        <div style={{ display:"flex",alignItems:"center",flex:1,gap:0 }}>
          {navItems.map(item=>{
            const isActive=(nav===item.key&&(!inFlow||item.key!=="hub"))||(item.key==="hub"&&(nav==="hub"||inFlow));
            return (
              <button key={item.key} className="nav-btn" onClick={()=>goNav(item.key)} style={{ padding:"0 14px",height:56,background:"transparent",border:"none",borderBottom:`2px solid ${isActive?INK:"transparent"}`,cursor:"pointer" }}>
                <span style={{ fontFamily:SANS,fontSize:13.5,fontWeight:isActive?500:400,color:isActive?INK:"#71717A",whiteSpace:"nowrap" }}>{item.label}</span>
              </button>
            );
          })}
        </div>
        <div style={{ display:"flex",alignItems:"center",gap:10,position:"relative" }}>
          <button onClick={()=>setRoleOpen(o=>!o)} style={{ display:"flex",alignItems:"center",gap:6,padding:"6px 16px",borderRadius:R99,border: "none",background:WHITE,cursor:"pointer",fontFamily:SANS,fontSize:13,fontWeight:500,color:INK }}>
            <span>{roleLabels[role]}</span>
            <svg width={10} height={10} viewBox="0 0 10 10" fill="none"><path d="M2 3.5l3 3 3-3" stroke={MID} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          {roleOpen&&(
            <div style={{ position:"absolute",top:"calc(100% + 8px)",right:0,background:WHITE,border: "none",borderRadius:R4,overflow:"hidden",zIndex:100,minWidth:180,boxShadow:"0 16px 40px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.02)" }}>
              {(Object.entries(roleLabels) as [Role,string][]).map(([r,l])=>(
                <button key={r} onClick={()=>{ setRole(r); setRoleOpen(false); setInFlow(false); setNav("dashboard"); }} style={{ display:"block",width:"100%",padding:"11px 16px",background:r===role?CANVAS:WHITE,border:"none",fontFamily:SANS,fontSize:13.5,fontWeight:r===role?600:400,color:INK,cursor:"pointer",textAlign:"left",borderBottom:r!=="employer"?`1px solid ${LINE}`:"none" }}>
                  {l}
                </button>
              ))}
            </div>
          )}
          <div style={{ width:34,height:34,borderRadius:R99,background:CANVAS,border: "none",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <span style={{ fontFamily:MONO,fontSize:11,fontWeight:600,color:INK }}>{roleInitials[role]}</span>
          </div>
        </div>
      </nav>

      <main onClick={()=>roleOpen&&setRoleOpen(false)} style={{ flex:1,overflowY:"auto",overflowX:"hidden",background:PAGE,scrollbarWidth:"thin",scrollbarColor:"#C4C4C4 transparent" }}>
        {content}
      </main>
    </div>
  );
}
