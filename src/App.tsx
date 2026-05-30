import { useState, useEffect } from "react";

const C = {
  pink500: "#EC4899", pink600: "#E64980",
  teal500: "#14B8A6", green600: "#12B886",
  purple400: "#A78BFA", slate900: "#1E293B",
  slate600: "#495057", gray500: "#868E96",
  gray300: "#CED4DA", gray200: "#DEE2E6",
  white: "#FFFFFF", offWhite: "#FEFCFF",
  lightTeal: "#F0FDFA",
};

const SH = {
  raised: "rgba(0,0,0,0.05) 0px 1px 3px 0px, rgba(0,0,0,0.1) 0px 1px 2px 0px",
  elevated: "rgba(0,0,0,0.08) 0px 2px 8px 0px",
};

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Comfortaa', sans-serif; }

    .btn-pink {
      background: ${C.pink500}; color: ${C.offWhite};
      font-family: 'Comfortaa', sans-serif; font-size: 18px; font-weight: 600;
      height: 50px; padding: 0 26px; border-radius: 8px; border: none;
      cursor: pointer; white-space: nowrap; line-height: 1;
      transition: background .18s, box-shadow .18s;
    }
    .btn-pink:hover { background: ${C.pink600}; box-shadow: ${SH.elevated}; }
    .btn-pink:disabled { opacity: .5; cursor: not-allowed; }

    .btn-ghost-teal {
      background: transparent; color: ${C.teal500};
      font-family: 'Comfortaa', sans-serif; font-size: 16px; font-weight: 400;
      height: 48px; padding: 0; border: none; border-bottom: 2px solid transparent;
      cursor: pointer; line-height: 1;
      transition: color .18s, border-color .18s;
    }
    .btn-ghost-teal:hover { color: ${C.green600}; border-bottom-color: ${C.green600}; }

    .card-std {
      background: ${C.offWhite}; border-radius: 8px;
      border: 1px solid ${C.gray200}; padding: 20px;
      transition: box-shadow .2s;
    }
    .card-std:hover { box-shadow: ${SH.raised}; }

    .card-raised {
      background: ${C.white}; border-radius: 8px;
      border: 1px solid ${C.gray200}; box-shadow: ${SH.elevated};
      padding: 20px; transition: transform .2s, box-shadow .2s;
    }
    .card-raised:hover { transform: scale(1.02); }

    .input {
      background: ${C.offWhite}; color: ${C.slate900};
      font-family: 'Comfortaa', sans-serif; font-size: 14px;
      padding: 0 12px; height: 44px; border-radius: 8px;
      border: 1px solid ${C.gray300}; width: 100%; outline: none;
      transition: border-color .18s, box-shadow .18s;
    }
    .input::placeholder { color: ${C.gray500}; }
    .input:focus { border-color: ${C.teal500}; box-shadow: 0 0 0 3px rgba(20,184,166,.1); }

    .nav-link {
      font-family: 'Comfortaa', sans-serif; font-size: 16px; font-weight: 400;
      padding: 10px 18px; border-radius: 8px; border: none;
      border-bottom: 2px solid transparent;
      background: transparent; color: ${C.slate900}; cursor: pointer;
      transition: background .15s, color .15s, border-color .15s;
    }
    .nav-link:hover { background: ${C.lightTeal}; }
    .nav-link.active { border-bottom-color: ${C.teal500}; color: ${C.teal500}; }

    .badge-s { background: ${C.lightTeal}; color: ${C.green600}; border: 1px solid ${C.green600}; padding: 4px 12px; border-radius: 16px; font-size: 13px; font-weight: 500; display: inline-block; }
    .badge-i { background: #EFF6FF; color: #1E40AF; border: 1px solid #3B82F6; padding: 4px 12px; border-radius: 16px; font-size: 13px; font-weight: 500; display: inline-block; }
    .badge-w { background: #FEF3C7; color: #92400E; border: 1px solid #F59E0B; padding: 4px 12px; border-radius: 16px; font-size: 13px; font-weight: 500; display: inline-block; }

    @keyframes fadeUp { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }
    .fu   { animation: fadeUp .55s ease both; }
    .d1   { animation-delay: .10s; }
    .d2   { animation-delay: .22s; }
    .d3   { animation-delay: .34s; }
    .d4   { animation-delay: .46s; }

    @keyframes float { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-9px); } }
    .float { animation: float 3.6s ease-in-out infinite; }

    @keyframes pulseDot { 0%,100%{ opacity:1; transform:scale(1); } 50%{ opacity:.6; transform:scale(.82); } }
    .pulse { animation: pulseDot 2s ease-in-out infinite; }

    .ftr-link { font-family:'Comfortaa',sans-serif; font-size:14px; color:${C.gray500}; cursor:pointer; margin-bottom:10px; transition:color .15s; display:block; }
    .ftr-link:hover { color:${C.teal500}; }

    @media(max-width:639px) {
      .hero-grid { grid-template-columns:1fr !important; }
      .g3 { grid-template-columns:1fr !important; }
      .g4 { grid-template-columns:1fr 1fr !important; }
      .gftr { grid-template-columns:1fr 1fr !important; }
      .hero-h1 { font-size:28px !important; line-height:38px !important; }
      .sec-pad { padding:40px 20px !important; }
      .hide-sm { display:none !important; }
      .btn-pink { width:100%; }
      .cta-row { flex-direction:column !important; }
    }
    @media(min-width:640px) and (max-width:1023px) {
      .hero-h1 { font-size:32px !important; line-height:42px !important; }
      .g3 { grid-template-columns:1fr 1fr !important; }
      .gftr { grid-template-columns:1fr 1fr !important; }
      .hero-grid { gap:32px !important; }
    }
  `}</style>
);

function HeroIllustration() {
  return (
    <svg viewBox="0 0 440 320" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="float" style={{ width:"100%", maxWidth:440, height:"auto" }}>
      <ellipse cx="220" cy="185" rx="190" ry="128" fill="#F0FDFA" opacity=".7"/>
      <ellipse cx="220" cy="175" rx="146" ry="96" fill="#FEFCFF" opacity=".9"/>
      <rect x="55" y="56" width="228" height="178" rx="12" fill="white"
        stroke="#DEE2E6" strokeWidth="1.5"
        style={{ filter:"drop-shadow(0 4px 14px rgba(0,0,0,.08))" }}/>
      <rect x="55" y="56" width="228" height="38" rx="12" fill="#EC4899"/>
      <rect x="55" y="82" width="228" height="12" fill="#EC4899"/>
      <text x="169" y="80" textAnchor="middle" fill="white"
        fontFamily="Comfortaa,sans-serif" fontSize="13" fontWeight="600">Request Form</text>
      {[110,136,162].map((y,i) => (
        <g key={i}>
          <rect x="73" y={y} width="194" height="20" rx="5"
            fill="#FEFCFF" stroke="#CED4DA" strokeWidth="1"/>
          <rect x="77" y={y+5} width={58+i*22} height="10" rx="3"
            fill={i===0 ? "#14B8A6" : "#DEE2E6"} opacity=".65"/>
        </g>
      ))}
      <rect x="118" y="196" width="106" height="28" rx="8" fill="#EC4899"/>
      <text x="171" y="214" textAnchor="middle" fill="white"
        fontFamily="Comfortaa,sans-serif" fontSize="11" fontWeight="600">Submit</text>
      <defs>
        <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L0 6 L8 3 z" fill="#14B8A6"/>
        </marker>
      </defs>
      <path d="M294 148 L348 148" stroke="#14B8A6" strokeWidth="2.5"
        strokeDasharray="5 3" markerEnd="url(#arr)"/>
      <rect x="350" y="104" width="62" height="88" rx="10" fill="white"
        stroke="#DEE2E6" strokeWidth="1.5"
        style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,.07))" }}/>
      <circle cx="381" cy="132" r="15" fill="#F0FDFA" stroke="#12B886" strokeWidth="1.5"/>
      <path d="M375 132 L379 136 L388 126" stroke="#12B886" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round"/>
      <text x="381" y="161" textAnchor="middle" fill="#12B886"
        fontFamily="Comfortaa,sans-serif" fontSize="8" fontWeight="600">Approved</text>
      <rect x="84" y="30" width="88" height="22" rx="11" fill="#A78BFA" opacity=".92"/>
      <text x="128" y="44" textAnchor="middle" fill="white"
        fontFamily="Comfortaa,sans-serif" fontSize="10" fontWeight="600">✦ Automated</text>
      <circle cx="278" cy="76" r="9" fill="#EC4899" className="pulse"/>
      <text x="278" y="80" textAnchor="middle" fill="white"
        fontFamily="Comfortaa,sans-serif" fontSize="8" fontWeight="700">1</text>
    </svg>
  );
}

function FeatureCard({ icon, title, desc, badgeType, badgeLabel, delay }) {
  return (
    <div className={`card-raised fu ${delay}`}>
      <div style={{ fontSize:28, marginBottom:12 }}>{icon}</div>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8, flexWrap:"wrap" }}>
        <h3 style={{ fontFamily:"Comfortaa,sans-serif", fontSize:18, fontWeight:700,
          color:C.slate900, lineHeight:"26px" }}>{title}</h3>
        {badgeLabel && <span className={`badge-${badgeType}`}>{badgeLabel}</span>}
      </div>
      <p style={{ fontFamily:"Comfortaa,sans-serif", fontSize:14,
        color:C.slate600, lineHeight:"24px" }}>{desc}</p>
    </div>
  );
}

function StatCard({ value, label, accent }) {
  return (
    <div style={{ textAlign:"center", padding:"20px 16px", borderRadius:8,
      background:C.white, border:`1px solid ${C.gray200}`, boxShadow:SH.raised }}>
      <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:34, fontWeight:700,
        color:accent, lineHeight:"42px" }}>{value}</div>
      <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:13,
        color:C.slate600, marginTop:6 }}>{label}</div>
    </div>
  );
}

function FlowStep({ num, label, status }) {
  const bg = status==="done" ? C.green600 : status==="active" ? C.pink500 : C.gray200;
  const tc = status ? C.white : C.gray500;
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
      <div style={{ width:40, height:40, borderRadius:"50%", background:bg,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:"Comfortaa,sans-serif", fontSize:14, fontWeight:700, color:tc,
        boxShadow: status ? SH.elevated : "none", transition:"all .3s" }}>
        {status==="done" ? "✓" : num}
      </div>
      <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:12, textAlign:"center",
        maxWidth:76, color: status ? C.slate900 : C.gray500,
        fontWeight: status ? 600 : 400 }}>{label}</span>
    </div>
  );
}

function LoginPage({ onBack }) {
  const [lEmail, setLEmail] = useState("");
  const [lPass, setLPass]   = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!lEmail || !lPass) { setError("Please fill in both fields."); return; }
    setError("");
    setLoading(true);
    setTimeout(() => setLoading(false), 1500); // simulate
  };

  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(135deg,${C.offWhite} 0%,${C.lightTeal} 100%)`,
      display:"flex", flexDirection:"column" }}>
      <GlobalStyles />
      {/* Mini nav */}
      <nav style={{ background:C.white, borderBottom:`1px solid ${C.gray200}`, height:64,
        display:"flex", alignItems:"center", padding:"0 40px", gap:16 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}
          onClick={onBack}>
          <div style={{ width:32, height:32, borderRadius:8, background:C.pink500,
            display:"flex", alignItems:"center", justifyContent:"center",
            color:"white", fontWeight:700, fontSize:16 }}>F</div>
          <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:20, fontWeight:700,
            color:C.slate900 }}>FormApprovals</span>
        </div>
      </nav>

      {/* Card */}
      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center",
        padding:"40px 20px" }}>
        <div className="fu" style={{ background:C.white, borderRadius:12,
          border:`1px solid ${C.gray200}`, boxShadow:SH.elevated,
          padding:"48px 40px", width:"100%", maxWidth:420 }}>

          <h2 style={{ fontFamily:"Comfortaa,sans-serif", fontSize:28, fontWeight:700,
            color:C.slate900, marginBottom:8, lineHeight:"36px" }}>Welcome back</h2>
          <p style={{ fontFamily:"Comfortaa,sans-serif", fontSize:14,
            color:C.slate600, marginBottom:32 }}>
            Sign in to your FormApprovals account
          </p>

          {/* Social login */}
          <button style={{ width:"100%", height:44, borderRadius:8,
            border:`1px solid ${C.gray200}`, background:C.white,
            display:"flex", alignItems:"center", justifyContent:"center", gap:10,
            cursor:"pointer", fontFamily:"Comfortaa,sans-serif", fontSize:14,
            color:C.slate900, marginBottom:24, transition:"box-shadow .18s" }}
            onMouseEnter={e => e.currentTarget.style.boxShadow=SH.raised}
            onMouseLeave={e => e.currentTarget.style.boxShadow="none"}>
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/>
              <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
              <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z"/>
              <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
            <div style={{ flex:1, height:1, background:C.gray200 }}/>
            <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:12,
              color:C.gray500 }}>or sign in with email</span>
            <div style={{ flex:1, height:1, background:C.gray200 }}/>
          </div>

          {/* Fields */}
          <div style={{ marginBottom:16 }}>
            <label style={{ fontFamily:"Comfortaa,sans-serif", fontSize:13, fontWeight:600,
              color:C.slate900, display:"block", marginBottom:6 }}>Email address</label>
            <input className="input" type="email" placeholder="you@company.com"
              value={lEmail} onChange={e => { setLEmail(e.target.value); setError(""); }}/>
          </div>

          <div style={{ marginBottom:8 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <label style={{ fontFamily:"Comfortaa,sans-serif", fontSize:13, fontWeight:600,
                color:C.slate900 }}>Password</label>
              <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:12,
                color:C.teal500, cursor:"pointer" }}>Forgot password?</span>
            </div>
            <div style={{ position:"relative" }}>
              <input className="input" type={showPass ? "text" : "password"}
                placeholder="Enter your password"
                value={lPass}
                onChange={e => { setLPass(e.target.value); setError(""); }}
                onKeyDown={e => e.key==="Enter" && handleLogin()}
                style={{ paddingRight:44 }}/>
              <button onClick={() => setShowPass(p => !p)}
                style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
                  background:"none", border:"none", cursor:"pointer",
                  color:C.gray500, fontSize:14, fontFamily:"Comfortaa,sans-serif" }}>
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div style={{ background:"#FFF0F3", border:"1px solid #FDA7C0", borderRadius:8,
              padding:"10px 14px", marginBottom:16,
              fontFamily:"Comfortaa,sans-serif", fontSize:13, color:"#C0112F" }}>
              {error}
            </div>
          )}

          <button className="btn-pink" style={{ width:"100%", marginTop:8, marginBottom:24,
            display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}
            onClick={handleLogin} disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>

          <p style={{ fontFamily:"Comfortaa,sans-serif", fontSize:13, textAlign:"center",
            color:C.slate600 }}>
            No account yet?{" "}
            <span style={{ color:C.pink500, cursor:"pointer", fontWeight:600 }}
              onClick={onBack}>
              Get started free
            </span>
          </p>
        </div>
      </div>

      {/* Footer note */}
      <div style={{ textAlign:"center", padding:"20px", fontFamily:"Comfortaa,sans-serif",
        fontSize:12, color:C.gray500 }}>
        Protected by FormApprovals Security · Privacy Policy · Terms
      </div>
    </div>
  );
}

export default function FormApprovalsLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeNav, setActiveNav] = useState("Product");
  const [demoStep, setDemoStep] = useState(1);
  const [page, setPage] = useState("home"); // "home" | "login"

  useEffect(() => {
    if (page !== "home") return;
    const t = setInterval(() => setDemoStep(s => (s % 4) + 1), 1900);
    return () => clearInterval(t);
  }, [page]);

  if (page === "login") return <LoginPage onBack={() => setPage("home")} />;

  const navItems = ["Product", "Solutions", "Pricing", "Resources"];

  const demoMeta = {
    1: { icon:"📝", title:"Request received — Purchase Order #1042", sub:"Awaiting routing…" },
    2: { icon:"⚡", title:"Routing to Finance Manager & Department Head", sub:"Auto-routing in progress…" },
    3: { icon:"👀", title:"2 of 2 approvers have been notified", sub:"Awaiting decisions…" },
    4: { icon:"✅", title:"✦ Approved by Sarah Chen · 4 min ago", sub:"Requester notified · Audit trail saved" },
  };
  const dm = demoMeta[demoStep];

  return (
    <div style={{ fontFamily:"Comfortaa,sans-serif", background:C.white,
      color:C.slate900, minHeight:"100vh" }}>
      <GlobalStyles />

      {/* NAV */}
      <nav style={{ background:C.white, borderBottom:`1px solid ${C.gray200}`,
        position:"sticky", top:0, zIndex:100 }}>
        <div style={{ maxWidth:1400, margin:"0 auto", padding:"0 40px",
          display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:32, height:32, borderRadius:8, background:C.pink500,
              display:"flex", alignItems:"center", justifyContent:"center",
              color:"white", fontWeight:700, fontSize:16 }}>F</div>
            <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:20, fontWeight:700,
              color:C.slate900 }}>FormApprovals</span>
          </div>
          <div className="hide-sm" style={{ display:"flex", gap:4 }}>
            {navItems.map(item => (
              <button key={item}
                className={`nav-link${activeNav===item ? " active" : ""}`}
                onClick={() => setActiveNav(item)}>{item}</button>
            ))}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <button className="btn-ghost-teal hide-sm" style={{ fontSize:16 }}
              onClick={() => setPage("login")}>Log in</button>
            <button className="btn-pink"
              style={{ fontSize:15, height:42, padding:"0 20px" }}>
              Get started free
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="sec-pad" style={{ padding:"80px 40px",
        background:`linear-gradient(135deg,${C.offWhite} 0%,${C.lightTeal} 100%)` }}>
        <div className="hero-grid" style={{ maxWidth:1400, margin:"0 auto",
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
          <div>
            <span className="badge-s fu" style={{ marginBottom:20, display:"inline-block" }}>
              ✦ Now with AI-powered routing
            </span>
            <h1 className="hero-h1 fu d1" style={{ fontFamily:"Comfortaa,sans-serif",
              fontSize:43, fontWeight:600, lineHeight:"52px", color:C.slate900, marginBottom:20 }}>
              Approval workflows that{" "}
              <span style={{ color:C.pink500 }}>actually work</span>
            </h1>
            <p className="fu d2" style={{ fontFamily:"Comfortaa,sans-serif", fontSize:18,
              lineHeight:"30px", color:C.slate600, marginBottom:32, maxWidth:460 }}>
              Build forms, automate approvals, and track decisions—without code.
              Trusted by teams in education, nonprofits, and enterprise.
            </p>
            <div className="fu d3 cta-row"
              style={{ display:"flex", gap:16, alignItems:"center", flexWrap:"wrap" }}>
              <button className="btn-pink">Start for free</button>
              <button className="btn-ghost-teal" style={{ fontSize:17 }}>
                Watch a 2-min demo →
              </button>
            </div>
            <div className="fu d4"
              style={{ marginTop:28, display:"flex", gap:28, flexWrap:"wrap" }}>
              {[{v:"10k+",l:"Teams"},{v:"99.9%",l:"Uptime"},{v:"2 min",l:"Setup"}].map(s => (
                <div key={s.l}>
                  <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:22,
                    fontWeight:700, color:C.slate900 }}>{s.v}</span>
                  <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:13,
                    color:C.slate600, marginLeft:6 }}>{s.l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="fu d2" style={{ display:"flex", justifyContent:"center" }}>
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="sec-pad" style={{ padding:"60px 40px", background:C.white }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div className="g4"
            style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
            <StatCard value="98%"  label="Approval rate accuracy"   accent={C.teal500}  />
            <StatCard value="3×"   label="Faster than email chains"  accent={C.pink500}  />
            <StatCard value="50+"  label="Integrations available"    accent={C.purple400}/>
            <StatCard value="24/7" label="Automated routing"         accent={C.green600} />
          </div>
        </div>
      </section>

      {/* FLOW DEMO */}
      <section className="sec-pad" style={{ padding:"60px 40px", background:C.offWhite }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <h2 style={{ fontFamily:"Comfortaa,sans-serif", fontSize:32, fontWeight:700,
              color:C.slate900, lineHeight:"43px" }}>See it in motion</h2>
            <p style={{ fontFamily:"Comfortaa,sans-serif", fontSize:16,
              color:C.slate600, marginTop:12 }}>
              Every request flows seamlessly from submission to decision.
            </p>
          </div>
          <div className="card-raised"
            style={{ maxWidth:720, margin:"0 auto", padding:"40px 32px" }}>
            <div style={{ display:"flex", alignItems:"flex-start",
              justifyContent:"space-between", position:"relative" }}>
              <div style={{ position:"absolute", top:20, left:"10%", right:"10%",
                height:2, background:C.gray200, zIndex:0 }}/>
              <div style={{ position:"absolute", top:20, left:"10%",
                width:`${((demoStep-1)/3)*80}%`, height:2,
                background:C.teal500, transition:"width .65s ease", zIndex:1 }}/>
              {[
                {n:1,l:"Form Submitted"},{n:2,l:"Auto-routed"},
                {n:3,l:"Under Review"},{n:4,l:"Decision Made"},
              ].map(step => (
                <div key={step.n} style={{ position:"relative", zIndex:2 }}>
                  <FlowStep num={step.n} label={step.l}
                    status={demoStep>step.n ? "done" : demoStep===step.n ? "active" : null}/>
                </div>
              ))}
            </div>
            <div style={{ marginTop:32, padding:20, background:C.lightTeal,
              borderRadius:8, border:`1px solid ${C.teal500}`,
              display:"flex", alignItems:"center", gap:12 }}>
              <span style={{ fontSize:22 }}>{dm.icon}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:14,
                  fontWeight:700, color:C.slate900 }}>{dm.title}</div>
                <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:12,
                  color:C.slate600, marginTop:3 }}>{dm.sub}</div>
              </div>
              {demoStep===4 && <span className="badge-s">Done</span>}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="sec-pad" style={{ padding:"80px 40px", background:C.white }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <h2 style={{ fontFamily:"Comfortaa,sans-serif", fontSize:32, fontWeight:700,
              color:C.slate900, lineHeight:"43px" }}>Everything your team needs</h2>
          </div>
          <div className="g3"
            style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
            <FeatureCard delay="d1" icon="🧩" title="Drag-and-Drop Builder"
              desc="Create custom approval forms in minutes with a no-code visual editor. Conditional logic, attachments, and more."
              badgeType="s" badgeLabel="No-code"/>
            <FeatureCard delay="d2" icon="⚡" title="Smart Auto-Routing"
              desc="Rules-based routing ensures requests reach the right approvers—by department, amount, or type."
              badgeType="i" badgeLabel="AI-powered"/>
            <FeatureCard delay="d3" icon="📊" title="Real-Time Dashboards"
              desc="Track every request from submission to completion. SLA alerts, bottleneck detection, and full audit trails."/>
            <FeatureCard delay="d1" icon="🔗" title="Deep Integrations"
              desc="Connect to Slack, Microsoft Teams, Google Workspace, Salesforce, and 50+ tools your team already uses."/>
            <FeatureCard delay="d2" icon="🔒" title="Enterprise Security"
              desc="SOC 2 Type II, SSO, role-based access control, and end-to-end encryption keep your data safe."
              badgeType="w" badgeLabel="Enterprise"/>
            <FeatureCard delay="d3" icon="📱" title="Mobile Ready"
              desc="Approve on the go from any device. Push notifications and one-tap approvals keep workflows moving."/>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="sec-pad" style={{ padding:"80px 40px",
        background:`linear-gradient(135deg,${C.slate900} 0%,#2D3748 100%)` }}>
        <div className="hero-grid" style={{ maxWidth:1400, margin:"0 auto",
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
          <div>
            <div style={{ color:C.teal500, fontFamily:"Comfortaa,sans-serif",
              fontSize:13, fontWeight:600, marginBottom:16, letterSpacing:"1px",
              textTransform:"uppercase" }}>Customer Story</div>
            <blockquote style={{ fontFamily:"Comfortaa,sans-serif", fontSize:22,
              fontWeight:500, lineHeight:"34px", color:C.white, marginBottom:28 }}>
              "We cut approval cycle time from 5 days to under 4 hours.
              FormApprovals just works."
            </blockquote>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:44, height:44, borderRadius:"50%", background:C.pink500,
                display:"flex", alignItems:"center", justifyContent:"center",
                color:"white", fontWeight:700, fontSize:18 }}>A</div>
              <div>
                <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:15,
                  fontWeight:600, color:C.white }}>Amara Osei</div>
                <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:13,
                  color:C.gray500 }}>COO, Meridian Education Group</div>
              </div>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            {[
              {v:"82%", l:"Reduction in email back-and-forth", a:C.pink500},
              {v:"4h",  l:"Average approval time (was 5 days)", a:C.teal500},
              {v:"100%",l:"Compliance audit pass rate", a:C.green600},
              {v:"3×",  l:"ROI within first quarter", a:C.purple400},
            ].map(s => (
              <div key={s.l} style={{ background:"rgba(255,255,255,.07)",
                border:"1px solid rgba(255,255,255,.12)", borderRadius:8,
                padding:"20px 16px", textAlign:"center" }}>
                <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:30,
                  fontWeight:700, color:s.a }}>{s.v}</div>
                <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:12,
                  color:C.gray500, marginTop:6, lineHeight:"18px" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec-pad" style={{ padding:"80px 40px", background:C.offWhite }}>
        <div style={{ maxWidth:640, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontFamily:"Comfortaa,sans-serif", fontSize:32, fontWeight:700,
            color:C.slate900, lineHeight:"43px", marginBottom:16 }}>
            Ready to streamline approvals?
          </h2>
          <p style={{ fontFamily:"Comfortaa,sans-serif", fontSize:16,
            color:C.slate600, lineHeight:"30px", marginBottom:32 }}>
            Join thousands of teams who have ditched email chains for good.
            Free forever for small teams.
          </p>
          {submitted ? (
            <div style={{ background:C.lightTeal, border:`1px solid ${C.teal500}`,
              borderRadius:8, padding:"20px 32px", color:C.teal500,
              fontFamily:"Comfortaa,sans-serif", fontSize:16, fontWeight:600 }}>
              You are on the list! We will be in touch shortly.
            </div>
          ) : (
            <div style={{ display:"flex", gap:12, maxWidth:480,
              margin:"0 auto", flexWrap:"wrap" }}>
              <input className="input" type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key==="Enter" && email && setSubmitted(true)}
                style={{ flex:1, minWidth:200 }}/>
              <button className="btn-pink"
                onClick={() => email && setSubmitted(true)}>
                Get started
              </button>
            </div>
          )}
          <p style={{ marginTop:16, fontFamily:"Comfortaa,sans-serif",
            fontSize:13, color:C.gray500 }}>
            No credit card required. Setup in under 2 minutes.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:C.slate900, padding:"48px 40px 32px" }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div className="gftr" style={{ display:"grid",
            gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:48 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                <div style={{ width:32, height:32, borderRadius:8, background:C.pink500,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  color:"white", fontWeight:700, fontSize:16 }}>F</div>
                <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:18,
                  fontWeight:700, color:C.white }}>FormApprovals</span>
              </div>
              <p style={{ fontFamily:"Comfortaa,sans-serif", fontSize:14,
                color:C.gray500, lineHeight:"24px", maxWidth:260 }}>
                The approval workflow platform built for modern teams.
                Fast, flexible, and compliant.
              </p>
            </div>
            {[
              { heading:"Product", links:["Features","Integrations","Pricing","Changelog"] },
              { heading:"Company", links:["About","Blog","Careers","Press"] },
              { heading:"Support", links:["Help Center","API Docs","Status","Contact"] },
            ].map(col => (
              <div key={col.heading}>
                <div style={{ fontFamily:"Comfortaa,sans-serif", fontSize:12, fontWeight:700,
                  color:C.white, marginBottom:16, textTransform:"uppercase",
                  letterSpacing:"0.8px" }}>{col.heading}</div>
                {col.links.map(link => (
                  <span key={link} className="ftr-link">{link}</span>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop:"1px solid rgba(255,255,255,.1)", paddingTop:24,
            display:"flex", justifyContent:"space-between",
            alignItems:"center", flexWrap:"wrap", gap:12 }}>
            <span style={{ fontFamily:"Comfortaa,sans-serif", fontSize:13, color:C.gray500 }}>
              2026 FormApprovals, Inc. All rights reserved.
            </span>
            <div style={{ display:"flex", gap:20 }}>
              {["Privacy","Terms","Cookies"].map(l => (
                <span key={l} style={{ fontFamily:"Comfortaa,sans-serif",
                  fontSize:13, color:C.gray500, cursor:"pointer" }}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}