import { useState, useEffect, useCallback, useRef } from "react";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#0d0f14;--bg2:#13161e;--bg3:#1a1e2a;--surface:#1e2330;--surface2:#252a38;--border:#2e3448;--border2:#3a4060;--text:#eef0f8;--muted:#8891b0;--dim:#5a6380;--gold:#f5c842;--gold2:#e8a800;--teal:#00d4b8;--teal2:#00a896;--coral:#ff6b6b;--violet:#8b6ef5;--green:#3dd68c;--amber:#ffa94d;}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);min-height:100vh;overflow-x:hidden}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--border2);border-radius:4px}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes toastPop{0%{opacity:0;transform:translateY(20px) scale(.95)}100%{opacity:1;transform:translateY(0) scale(1)}}
.card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:1.5rem}
.card-sm{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1rem 1.25rem}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:.6rem 1.4rem;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:.88rem;font-weight:600;cursor:pointer;transition:all .2s;border:none;white-space:nowrap}
.btn-primary{background:var(--teal);color:#0d0f14}.btn-primary:hover{background:var(--teal2);transform:translateY(-1px)}
.btn-gold{background:var(--gold);color:#0d0f14}.btn-gold:hover{background:var(--gold2);transform:translateY(-1px)}
.btn-outline{background:transparent;border:1px solid var(--border2);color:var(--text)}.btn-outline:hover{border-color:var(--teal);color:var(--teal);background:rgba(0,212,184,.06)}
.btn-danger{background:rgba(255,107,107,.12);border:1px solid rgba(255,107,107,.3);color:var(--coral)}.btn-danger:hover{background:rgba(255,107,107,.2)}
.btn-ghost{background:transparent;color:var(--muted);font-size:.82rem;padding:.4rem .8rem}.btn-ghost:hover{color:var(--text)}
.btn-sm{padding:.4rem .9rem;font-size:.8rem;border-radius:8px}
.btn:disabled{opacity:.4;cursor:not-allowed;transform:none!important}
.field{display:flex;flex-direction:column;gap:6px;margin-bottom:1rem}
.field label{font-size:.72rem;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.8px;font-family:'JetBrains Mono',monospace}
.field input,.field select,.field textarea{background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:.7rem 1rem;color:var(--text);font-family:'DM Sans',sans-serif;font-size:.9rem;outline:none;transition:border-color .2s,box-shadow .2s;width:100%}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--teal);box-shadow:0 0 0 3px rgba(0,212,184,.1)}
.field input::placeholder,.field textarea::placeholder{color:var(--dim)}
.field select option{background:var(--bg3);color:var(--text)}
.badge{display:inline-flex;align-items:center;gap:5px;padding:.25rem .7rem;border-radius:50px;font-size:.72rem;font-weight:600;font-family:'JetBrains Mono',monospace}
.badge-teal{background:rgba(0,212,184,.12);color:var(--teal);border:1px solid rgba(0,212,184,.25)}
.badge-gold{background:rgba(245,200,66,.12);color:var(--gold);border:1px solid rgba(245,200,66,.25)}
.badge-coral{background:rgba(255,107,107,.12);color:var(--coral);border:1px solid rgba(255,107,107,.25)}
.badge-violet{background:rgba(139,110,245,.12);color:var(--violet);border:1px solid rgba(139,110,245,.25)}
.badge-green{background:rgba(61,214,140,.12);color:var(--green);border:1px solid rgba(61,214,140,.25)}
.badge-amber{background:rgba(255,169,77,.12);color:var(--amber);border:1px solid rgba(255,169,77,.25)}
.tag{display:inline-flex;align-items:center;gap:4px;background:var(--bg3);border:1px solid var(--border);border-radius:6px;padding:.18rem .55rem;font-size:.72rem;font-family:'JetBrains Mono',monospace;color:var(--muted)}
.score-ring{position:relative;display:inline-flex;align-items:center;justify-content:center}
.score-ring svg{transform:rotate(-90deg)}
.tbl{width:100%;border-collapse:collapse;font-size:.88rem}
.tbl th{padding:.75rem 1rem;text-align:left;font-size:.72rem;font-weight:600;text-transform:uppercase;letter-spacing:.8px;color:var(--dim);font-family:'JetBrains Mono',monospace;border-bottom:1px solid var(--border)}
.tbl td{padding:.85rem 1rem;border-bottom:1px solid var(--border);vertical-align:middle}
.tbl tr:last-child td{border-bottom:none}
.tbl tr:hover td{background:rgba(255,255,255,.02)}
.modal-bg{position:fixed;inset:0;background:rgba(5,7,12,.85);z-index:1000;display:flex;align-items:center;justify-content:center;padding:1rem;backdrop-filter:blur(8px);animation:fadeIn .2s ease}
.modal{background:var(--bg2);border:1px solid var(--border2);border-radius:20px;width:100%;max-width:520px;padding:2rem;position:relative;animation:fadeUp .3s ease;max-height:90vh;overflow-y:auto}
.progress-bar{height:6px;background:var(--bg3);border-radius:3px;overflow:hidden}
.progress-fill{height:100%;border-radius:3px;transition:width .8s cubic-bezier(.4,0,.2,1)}
.toast{position:fixed;bottom:28px;right:28px;z-index:9999;display:flex;align-items:flex-start;gap:12px;background:var(--surface2);border:1px solid var(--border2);border-radius:14px;padding:1rem 1.25rem;min-width:280px;max-width:380px;box-shadow:0 24px 60px rgba(0,0,0,.5);animation:toastPop .35s ease}
.sidebar{width:240px;min-width:240px;background:var(--bg2);border-right:1px solid var(--border);height:100vh;position:fixed;top:0;left:0;display:flex;flex-direction:column;z-index:50}
.nav-item{display:flex;align-items:center;gap:10px;padding:.65rem 1.25rem;border-radius:10px;font-size:.88rem;font-weight:500;cursor:pointer;transition:all .18s;color:var(--muted);margin:1px 8px}
.nav-item:hover{background:var(--surface);color:var(--text)}
.nav-item.active{background:rgba(0,212,184,.1);color:var(--teal);border:1px solid rgba(0,212,184,.2)}
.main-area{margin-left:240px;min-height:100vh;padding:2rem}
`;

const LS = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

const SEED_JOBS = [
  { id:'j1', title:'Frontend Developer', company:'TechCorp India', location:'Hyderabad', salary:'8–12 LPA', type:'Full-time', deadline:'2026-04-30', skills:['React','JavaScript','CSS','HTML','TypeScript'], description:'Build responsive web apps using React and TypeScript. Strong knowledge of CSS and REST APIs required.', minCGPA:7.0, branches:['CSE','IT','ECE'], postedDate:'2026-03-20', applicants:[] },
  { id:'j2', title:'Data Analyst', company:'Infosys BPM', location:'Pune', salary:'6–9 LPA', type:'Full-time', deadline:'2026-05-10', skills:['Python','SQL','Power BI','Excel','Statistics'], description:'Analyze large datasets, build dashboards and provide insights. Experience with Python and SQL mandatory.', minCGPA:6.5, branches:['CSE','IT','EEE','Mech'], postedDate:'2026-03-18', applicants:[] },
  { id:'j3', title:'ML Engineer Intern', company:'Razorpay', location:'Bengaluru', salary:'₹35,000/mo', type:'Internship', deadline:'2026-04-15', skills:['Python','TensorFlow','NumPy','Pandas','scikit-learn'], description:'Work on ML pipelines and model deployment. Strong Python and ML fundamentals required.', minCGPA:7.5, branches:['CSE','IT'], postedDate:'2026-03-22', applicants:[] },
  { id:'j4', title:'Backend Engineer', company:'Swiggy', location:'Bengaluru (Remote)', salary:'10–15 LPA', type:'Full-time', deadline:'2026-05-20', skills:['Node.js','Java','Spring Boot','MySQL','Docker','AWS'], description:'Design and build scalable backend services. Knowledge of microservices and cloud deployment needed.', minCGPA:7.0, branches:['CSE','IT'], postedDate:'2026-03-19', applicants:[] },
];

const SEED_STUDENTS = [
  { id:'s1', name:'Arjun Patel', email:'arjun@student.edu', password:'student123', rollNo:'21CSE001', branch:'CSE', cgpa:8.2, skills:['React','JavaScript','Python','SQL','HTML','CSS'], resume:null, applications:[], phone:'9876543210' },
  { id:'s2', name:'Priya Sharma', email:'priya@student.edu', password:'student123', rollNo:'21CSE002', branch:'CSE', cgpa:7.8, skills:['Python','TensorFlow','NumPy','Pandas','SQL','Power BI'], resume:null, applications:[], phone:'9876543211' },
];

function initData() {
  if (!LS.get('pp_jobs',null)) LS.set('pp_jobs', SEED_JOBS);
  if (!LS.get('pp_students',null)) LS.set('pp_students', SEED_STUDENTS);
  if (!LS.get('pp_emails',null)) LS.set('pp_emails', []);
}

function computeATS(student, job) {
  if (!student || !job) return { score:0, breakdown:{} };
  const sSkills = (student.skills||[]).map(s=>s.toLowerCase().trim());
  const jSkills = (job.skills||[]).map(s=>s.toLowerCase().trim());
  const matched = jSkills.filter(s=>sSkills.includes(s));
  const skillScore = jSkills.length>0 ? Math.round((matched.length/jSkills.length)*100) : 0;
  const cgpaScore = student.cgpa>=job.minCGPA ? 100 : Math.round((student.cgpa/job.minCGPA)*100);
  const branchScore = (job.branches||[]).includes(student.branch) ? 100 : 30;
  const resumeScore = student.resume ? 90 : 40;
  const total = Math.round(skillScore*0.45 + cgpaScore*0.25 + branchScore*0.15 + resumeScore*0.15);
  return {
    score: Math.min(total,100),
    eligible: skillScore>=60 && student.cgpa>=job.minCGPA && (job.branches||[]).includes(student.branch),
    breakdown: {
      skills:{ score:skillScore, matched, total:jSkills.length, weight:45 },
      cgpa:{ score:cgpaScore, value:student.cgpa, required:job.minCGPA, weight:25 },
      branch:{ score:branchScore, value:student.branch, weight:15 },
      resume:{ score:resumeScore, weight:15 },
    }
  };
}

function scoreColor(s){ return s>=80?'#3dd68c':s>=60?'#f5c842':s>=40?'#ffa94d':'#ff6b6b'; }

function Toast({toast}){
  if(!toast) return null;
  const icons={success:'✓',error:'✕',info:'ℹ',warning:'⚠'};
  const colors={success:'#3dd68c',error:'#ff6b6b',info:'#00d4b8',warning:'#ffa94d'};
  return(
    <div className="toast">
      <div style={{width:32,height:32,borderRadius:'50%',background:`${colors[toast.type]}22`,border:`1px solid ${colors[toast.type]}44`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,color:colors[toast.type],flexShrink:0}}>{icons[toast.type]}</div>
      <div>
        <div style={{fontWeight:600,fontSize:'.88rem',marginBottom:2}}>{toast.title}</div>
        {toast.msg&&<div style={{fontSize:'.8rem',color:'var(--muted)'}}>{toast.msg}</div>}
      </div>
    </div>
  );
}

function ScoreRing({score,size=80}){
  const r=(size-10)/2, circ=2*Math.PI*r, fill=(score/100)*circ, col=scoreColor(score);
  return(
    <div className="score-ring" style={{width:size,height:size}}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg3)" strokeWidth={8}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth={8} strokeDasharray={`${fill} ${circ}`} strokeLinecap="round" style={{transition:'stroke-dasharray 1s ease'}}/>
      </svg>
      <div style={{position:'absolute',display:'flex',flexDirection:'column',alignItems:'center'}}>
        <span style={{fontFamily:"'DM Serif Display',serif",fontSize:size>60?'1.4rem':'1rem',color:col,lineHeight:1}}>{score}</span>
        <span style={{fontSize:'.6rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace"}}>ATS</span>
      </div>
    </div>
  );
}

function Modal({open,onClose,title,children,maxWidth=520}){
  if(!open) return null;
  return(
    <div className="modal-bg" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal" style={{maxWidth}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
          <h3 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.3rem'}}>{title}</h3>
          <button onClick={onClose} className="btn btn-ghost" style={{padding:'.3rem .6rem',fontSize:'1rem',lineHeight:1}}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function LoginPage({onLogin}){
  const [role,setRole]=useState('student');
  const [mode,setMode]=useState('login'); // 'login' | 'register'
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [confirmPassword,setConfirmPassword]=useState('');
  const [regName,setRegName]=useState('');
  const [regRoll,setRegRoll]=useState('');
  const [regBranch,setRegBranch]=useState('CSE');
  const [regCgpa,setRegCgpa]=useState('');
  const [regPhone,setRegPhone]=useState('');
  const [err,setErr]=useState('');
  const [success,setSuccess]=useState('');
  const [loading,setLoading]=useState(false);

  const resetForm=()=>{setEmail('');setPassword('');setConfirmPassword('');setRegName('');setRegRoll('');setRegBranch('CSE');setRegCgpa('');setRegPhone('');setErr('');setSuccess('');};

  const switchMode=m=>{setMode(m);resetForm();};
  const switchRole=r=>{setRole(r);resetForm();setMode('login');};

  const handleLogin=()=>{
    if(!email||!password){setErr('Please fill in all fields.');return;}
    setLoading(true);
    setTimeout(()=>{
      setLoading(false);
      if(role==='admin'){
        if(email==='admin@placement.edu'&&password==='admin123'){ onLogin({role:'admin',name:'Placement Officer',email}); }
        else{ setErr('Invalid admin credentials.'); }
      } else {
        const students=LS.get('pp_students',[]);
        const s=students.find(st=>st.email===email&&st.password===password);
        if(s){ onLogin({role:'student',...s}); }
        else{ setErr('Invalid email or password. Please register if you are new.'); }
      }
    },800);
  };

  const handleRegister=()=>{
    if(!regName||!email||!password||!confirmPassword||!regRoll||!regCgpa){setErr('Please fill in all required fields.');return;}
    if(password!==confirmPassword){setErr('Passwords do not match.');return;}
    if(password.length<6){setErr('Password must be at least 6 characters.');return;}
    const cgpa=parseFloat(regCgpa);
    if(isNaN(cgpa)||cgpa<0||cgpa>10){setErr('CGPA must be between 0 and 10.');return;}
    const students=LS.get('pp_students',[]);
    if(students.find(s=>s.email===email)){setErr('An account with this email already exists.');return;}
    if(students.find(s=>s.rollNo===regRoll)){setErr('This roll number is already registered.');return;}
    setLoading(true);
    setTimeout(()=>{
      setLoading(false);
      const newStudent={
        id:`s${Date.now()}`,
        name:regName.trim(),
        email:email.trim().toLowerCase(),
        password,
        rollNo:regRoll.trim().toUpperCase(),
        branch:regBranch,
        cgpa,
        skills:[],
        resume:null,
        applications:[],
        phone:regPhone.trim(),
      };
      const updated=[...students,newStudent];
      LS.set('pp_students',updated);
      setSuccess('Account created successfully! You can now sign in.');
      setMode('login');
      setEmail(newStudent.email);
      setPassword('');
      setErr('');
    },800);
  };

  const adminDemo={label:'Admin',email:'admin@placement.edu',pass:'admin123'};

  return(
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem',background:'var(--bg)',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',width:600,height:600,borderRadius:'50%',background:'radial-gradient(circle,rgba(0,212,184,.06) 0%,transparent 65%)',top:'50%',left:'50%',transform:'translate(-50%,-50%)',pointerEvents:'none'}}/>
      <div style={{position:'absolute',width:300,height:300,borderRadius:'50%',background:'radial-gradient(circle,rgba(139,110,245,.05) 0%,transparent 65%)',top:'20%',right:'20%',pointerEvents:'none'}}/>
      <div style={{width:'100%',maxWidth:440,animation:'fadeUp .5s ease'}}>
        <div style={{textAlign:'center',marginBottom:'2rem'}}>
          <div style={{display:'inline-flex',alignItems:'center',justifyContent:'center',width:60,height:60,borderRadius:18,background:'linear-gradient(135deg,#00d4b8,#00a896)',marginBottom:'1rem',fontSize:'1.8rem'}}>🎓</div>
          <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:'2rem',fontWeight:400,marginBottom:4}}>PlaceIQ</h1>
          <p style={{color:'var(--muted)',fontSize:'.88rem'}}>Smart Student Placement Portal</p>
        </div>
        <div style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:20,padding:'2rem'}}>

          {/* Role Toggle */}
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:'1.25rem',background:'var(--bg3)',borderRadius:12,padding:4}}>
            {['student','admin'].map(r=>(
              <button key={r} onClick={()=>switchRole(r)}
                style={{padding:'.6rem',borderRadius:9,border:'none',fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:'.85rem',cursor:'pointer',transition:'all .2s',background:role===r?'var(--surface2)':'transparent',color:role===r?'var(--text)':'var(--muted)',boxShadow:role===r?'0 1px 4px rgba(0,0,0,.3)':'none'}}>
                {r==='student'?'🎓 Student':'🛡 Admin'}
              </button>
            ))}
          </div>

          {/* Student Mode Toggle (Login / Register) */}
          {role==='student'&&(
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginBottom:'1.5rem'}}>
              {['login','register'].map(m=>(
                <button key={m} onClick={()=>switchMode(m)}
                  style={{padding:'.5rem',borderRadius:8,border:`1px solid ${mode===m?'var(--teal)':'var(--border)'}`,fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:'.82rem',cursor:'pointer',transition:'all .2s',background:mode===m?'rgba(0,212,184,.1)':'transparent',color:mode===m?'var(--teal)':'var(--muted)'}}>
                  {m==='login'?'Sign In':'Create Account'}
                </button>
              ))}
            </div>
          )}

          {success&&<div style={{background:'rgba(61,214,140,.1)',border:'1px solid rgba(61,214,140,.25)',borderRadius:8,padding:'.65rem .9rem',fontSize:'.82rem',color:'var(--green)',marginBottom:'1rem'}}>✓ {success}</div>}

          {/* LOGIN FORM */}
          {mode==='login'&&(
            <>
              <div className="field">
                <label>Email Address</label>
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder={role==='admin'?'admin@placement.edu':'your@email.com'} onKeyDown={e=>e.key==='Enter'&&handleLogin()}/>
              </div>
              <div className="field" style={{marginBottom:'.5rem'}}>
                <label>Password</label>
                <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" onKeyDown={e=>e.key==='Enter'&&handleLogin()}/>
              </div>
              {err&&<div style={{background:'rgba(255,107,107,.1)',border:'1px solid rgba(255,107,107,.25)',borderRadius:8,padding:'.6rem .9rem',fontSize:'.82rem',color:'var(--coral)',marginBottom:'1rem'}}>{err}</div>}
              <button className="btn btn-primary" style={{width:'100%',padding:'.75rem',marginTop:'.5rem',fontSize:'.92rem'}} onClick={handleLogin} disabled={loading}>
                {loading?<span style={{width:18,height:18,border:'2px solid #0d0f14',borderTopColor:'transparent',borderRadius:'50%',display:'inline-block',animation:'spin .7s linear infinite'}}/>:`Sign In as ${role==='admin'?'Admin':'Student'} →`}
              </button>
              {role==='admin'&&(
                <div style={{marginTop:'1.25rem',borderTop:'1px solid var(--border)',paddingTop:'1rem'}}>
                  <p style={{fontSize:'.72rem',color:'var(--dim)',textTransform:'uppercase',letterSpacing:'.8px',fontFamily:"'JetBrains Mono',monospace",marginBottom:'.75rem'}}>Quick Demo Login</p>
                  <button onClick={()=>{setEmail(adminDemo.email);setPassword(adminDemo.pass);setErr('');}}
                    style={{width:'100%',background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:8,padding:'.5rem .75rem',cursor:'pointer',display:'flex',justifyContent:'space-between',alignItems:'center',transition:'border-color .2s',color:'var(--text)'}}
                    onMouseEnter={e=>e.currentTarget.style.borderColor='var(--teal)'}
                    onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'}>
                    <span style={{fontSize:'.82rem',fontWeight:600}}>{adminDemo.label}</span>
                    <span style={{fontSize:'.72rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace"}}>{adminDemo.email}</span>
                  </button>
                </div>
              )}
              {role==='student'&&(
                <p style={{marginTop:'1rem',textAlign:'center',fontSize:'.8rem',color:'var(--dim)'}}>New student? <button onClick={()=>switchMode('register')} style={{background:'none',border:'none',color:'var(--teal)',cursor:'pointer',fontWeight:600,fontSize:'.8rem',fontFamily:"'DM Sans',sans-serif"}}>Create an account →</button></p>
              )}
            </>
          )}

          {/* REGISTER FORM */}
          {mode==='register'&&role==='student'&&(
            <>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0 1rem'}}>
                <div className="field" style={{gridColumn:'1/-1'}}><label>Full Name *</label><input value={regName} onChange={e=>setRegName(e.target.value)} placeholder="e.g. Ravi Kumar"/></div>
                <div className="field"><label>Email Address *</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ravi@college.edu"/></div>
                <div className="field"><label>Phone</label><input value={regPhone} onChange={e=>setRegPhone(e.target.value)} placeholder="10-digit number"/></div>
                <div className="field"><label>Roll Number *</label><input value={regRoll} onChange={e=>setRegRoll(e.target.value)} placeholder="e.g. 22CSE045"/></div>
                <div className="field"><label>Branch *</label>
                  <select value={regBranch} onChange={e=>setRegBranch(e.target.value)}>
                    {['CSE','IT','ECE','EEE','Mech','Civil','Chemical'].map(b=><option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="field" style={{gridColumn:'1/-1'}}><label>CGPA *</label><input type="number" step=".01" min="0" max="10" value={regCgpa} onChange={e=>setRegCgpa(e.target.value)} placeholder="e.g. 8.5"/></div>
                <div className="field"><label>Password *</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Min 6 characters"/></div>
                <div className="field"><label>Confirm Password *</label><input type="password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Repeat password" onKeyDown={e=>e.key==='Enter'&&handleRegister()}/></div>
              </div>
              {err&&<div style={{background:'rgba(255,107,107,.1)',border:'1px solid rgba(255,107,107,.25)',borderRadius:8,padding:'.6rem .9rem',fontSize:'.82rem',color:'var(--coral)',marginBottom:'1rem'}}>{err}</div>}
              <button className="btn btn-primary" style={{width:'100%',padding:'.75rem',fontSize:'.92rem'}} onClick={handleRegister} disabled={loading}>
                {loading?<span style={{width:18,height:18,border:'2px solid #0d0f14',borderTopColor:'transparent',borderRadius:'50%',display:'inline-block',animation:'spin .7s linear infinite'}}/>:'Create Account →'}
              </button>
              <p style={{marginTop:'1rem',textAlign:'center',fontSize:'.8rem',color:'var(--dim)'}}>Already have an account? <button onClick={()=>switchMode('login')} style={{background:'none',border:'none',color:'var(--teal)',cursor:'pointer',fontWeight:600,fontSize:'.8rem',fontFamily:"'DM Sans',sans-serif"}}>Sign in →</button></p>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

function Sidebar({navItems,tab,setTab,user,onLogout,badge}){
  return(
    <div className="sidebar">
      <div style={{padding:'1.5rem 1.25rem',borderBottom:'1px solid var(--border)'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div style={{width:36,height:36,borderRadius:10,background:'linear-gradient(135deg,#00d4b8,#7c5cfc)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem'}}>🎓</div>
          <div>
            <div style={{fontFamily:"'DM Serif Display',serif",fontSize:'1rem'}}>PlaceIQ</div>
            <div style={{fontSize:'.7rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace"}}>{user.role==='admin'?'Admin Panel':'Student Portal'}</div>
          </div>
        </div>
      </div>
      <div style={{flex:1,padding:'1rem 0',overflowY:'auto'}}>
        {navItems.map(n=>(
          <div key={n.id} className={`nav-item ${tab===n.id?'active':''}`} onClick={()=>setTab(n.id)}>
            <span style={{fontSize:'1rem',width:20,textAlign:'center'}}>{n.icon}</span>
            <span>{n.label}</span>
            {badge&&badge[n.id]>0&&<span style={{marginLeft:'auto',background:'var(--teal)',color:'#0d0f14',borderRadius:'50%',width:18,height:18,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.68rem',fontWeight:700}}>{badge[n.id]}</span>}
          </div>
        ))}
      </div>
      <div style={{padding:'1rem',borderTop:'1px solid var(--border)'}}>
        <div style={{display:'flex',alignItems:'center',gap:10,padding:'.75rem',background:'var(--surface)',borderRadius:10,marginBottom:8}}>
          <div style={{width:32,height:32,borderRadius:'50%',background:user.role==='admin'?'rgba(245,200,66,.15)':'rgba(0,212,184,.15)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.9rem',color:user.role==='admin'?'var(--gold)':'var(--teal)',fontWeight:700,flexShrink:0}}>{user.name[0]}</div>
          <div style={{overflow:'hidden'}}>
            <div style={{fontSize:'.82rem',fontWeight:600,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{user.name}</div>
            <div style={{fontSize:'.7rem',color:'var(--dim)',textTransform:'capitalize'}}>{user.role}</div>
          </div>
        </div>
        <button className="btn btn-outline btn-sm" style={{width:'100%'}} onClick={onLogout}>Sign Out</button>
      </div>
    </div>
  );
}

/* ─── ADMIN ─────────────────────────────────────────────── */
function AdminPortal({user,onLogout,showToast}){
  const [tab,setTab]=useState('dashboard');
  const [jobs,setJobs]=useState(()=>LS.get('pp_jobs',SEED_JOBS));
  const [students,setStudents]=useState(()=>LS.get('pp_students',SEED_STUDENTS));
  const [emails,setEmails]=useState(()=>LS.get('pp_emails',[]));
  const [jobModal,setJobModal]=useState(false);
  const [editJob,setEditJob]=useState(null);
  const [studentModal,setStudentModal]=useState(null);

  const refresh=useCallback(()=>{
    setJobs(LS.get('pp_jobs',SEED_JOBS));
    setStudents(LS.get('pp_students',SEED_STUDENTS));
    setEmails(LS.get('pp_emails',[]));
  },[]);

  // Refresh on mount and whenever the window regains focus
  useEffect(()=>{
    refresh();
    window.addEventListener('focus',refresh);
    return ()=>window.removeEventListener('focus',refresh);
  },[refresh]);

  // Poll every 5 seconds so admin sees student updates in the same session
  useEffect(()=>{
    const t=setInterval(refresh,5000);
    return ()=>clearInterval(t);
  },[refresh]);

  const deleteJob=id=>{ const n=jobs.filter(j=>j.id!==id); LS.set('pp_jobs',n); setJobs(n); showToast('success','Job Deleted','Listing removed.'); };

  const sendEmails=jobId=>{
    // Always read freshest data at send time to avoid stale state
    const freshJobs=LS.get('pp_jobs',[]); const freshStudents=LS.get('pp_students',[]);
    const job=freshJobs.find(j=>j.id===jobId); if(!job) return;
    let sent=0; const ne=[...LS.get('pp_emails',[])];
    freshStudents.forEach(s=>{
      const ats=computeATS(s,job);
      if(ats.eligible&&!ne.find(e=>e.studentId===s.id&&e.jobId===jobId)){
        ne.push({id:`e${Date.now()}${Math.random()}`,studentId:s.id,jobId,studentName:s.name,studentEmail:s.email,jobTitle:job.title,company:job.company,atsScore:ats.score,sentAt:new Date().toISOString()});
        sent++;
      }
    });
    LS.set('pp_emails',ne); setEmails(ne);
    setJobs(freshJobs); setStudents(freshStudents);
    showToast(sent>0?'success':'info',sent>0?`${sent} Email(s) Sent`:'No New Eligible Students',sent>0?`Eligible students notified for ${job.title}`:`All eligible students already notified for ${job.title}`);
  };

  const nav=[{id:'dashboard',icon:'⬡',label:'Dashboard'},{id:'jobs',icon:'💼',label:'Manage Jobs'},{id:'students',icon:'👥',label:'Students'},{id:'applications',icon:'📋',label:'Applications'},{id:'emails',icon:'✉',label:'Email Log'}];

  return(
    <div style={{display:'flex',minHeight:'100vh'}}>
      <Sidebar navItems={nav} tab={tab} setTab={t=>{setTab(t);refresh();}} user={user} onLogout={onLogout}/>
      <div className="main-area">
        {tab==='dashboard'&&<AdminDash jobs={jobs} students={students} emails={emails} onSend={sendEmails}/>}
        {tab==='jobs'&&<AdminJobs jobs={jobs} students={students} onEdit={j=>{setEditJob(j);setJobModal(true);}} onDelete={deleteJob} onAdd={()=>{setEditJob(null);setJobModal(true);}} onSend={sendEmails}/>}
        {tab==='students'&&<AdminStudents students={students} jobs={jobs} onView={s=>setStudentModal(s)}/>}
        {tab==='applications'&&<AdminApps students={students} jobs={jobs}/>}
        {tab==='emails'&&<AdminEmails emails={emails}/>}
      </div>
      {jobModal&&<JobModal open={jobModal} onClose={()=>setJobModal(false)} editJob={editJob} onSave={j=>{
        const n=editJob?jobs.map(x=>x.id===j.id?j:x):[...jobs,{...j,id:`j${Date.now()}`,applicants:[],postedDate:new Date().toISOString().slice(0,10)}];
        LS.set('pp_jobs',n);setJobs(n);setJobModal(false);
        showToast('success',editJob?'Job Updated':'Job Posted!',`${j.title} at ${j.company}`);
      }}/>}
      {studentModal&&<StudentDetailModal open={!!studentModal} onClose={()=>setStudentModal(null)} student={studentModal} jobs={jobs}/>}
    </div>
  );
}

function AdminDash({jobs,students,emails,onSend}){
  const stats=[{label:'Active Jobs',value:jobs.length,icon:'💼',color:'#00d4b8'},{label:'Total Students',value:students.length,icon:'🎓',color:'#8b6ef5'},{label:'Applications',value:students.reduce((a,s)=>a+(s.applications?.length||0),0),icon:'📋',color:'#f5c842'},{label:'Emails Sent',value:emails.length,icon:'✉',color:'#3dd68c'}];
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{marginBottom:'2rem'}}><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400,marginBottom:4}}>Admin Dashboard</h2><p style={{color:'var(--muted)',fontSize:'.9rem'}}>Overview of placement activity</p></div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:16,marginBottom:'2rem'}}>
        {stats.map(s=>(
          <div key={s.label} className="card" style={{display:'flex',alignItems:'center',gap:14}}>
            <div style={{width:48,height:48,borderRadius:12,background:`${s.color}18`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.3rem',flexShrink:0}}>{s.icon}</div>
            <div><div style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.7rem',color:s.color,lineHeight:1}}>{s.value}</div><div style={{fontSize:'.75rem',color:'var(--muted)',fontFamily:"'JetBrains Mono',monospace",marginTop:2}}>{s.label}</div></div>
          </div>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:20,flexWrap:'wrap'}}>
        <div className="card">
          <h3 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,marginBottom:'1.25rem'}}>Active Listings</h3>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            {jobs.map(j=>{
              const eligible=students.filter(s=>computeATS(s,j).eligible).length;
              return(
                <div key={j.id} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'.75rem 1rem',background:'var(--bg3)',borderRadius:10,border:'1px solid var(--border)',flexWrap:'wrap',gap:8}}>
                  <div><div style={{fontWeight:600,fontSize:'.9rem',marginBottom:2}}>{j.title}</div><div style={{fontSize:'.78rem',color:'var(--muted)'}}>{j.company} · {j.type}</div></div>
                  <div style={{display:'flex',alignItems:'center',gap:10}}><span className="badge badge-teal">{eligible} eligible</span><button className="btn btn-sm btn-primary" onClick={()=>onSend(j.id)}>✉ Notify</button></div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div className="card">
            <h3 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,marginBottom:'1rem'}}>Top Students</h3>
            {students.map((s,i)=>{
              const maxAts=jobs.length>0?Math.max(...jobs.map(j=>computeATS(s,j).score)):0;
              return(
                <div key={s.id} style={{display:'flex',alignItems:'center',gap:10,padding:'.5rem 0',borderBottom:i<students.length-1?'1px solid var(--border)':'none'}}>
                  <div style={{width:32,height:32,borderRadius:'50%',background:`hsl(${170+i*40},60%,35%)`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.8rem',fontWeight:700,flexShrink:0}}>{s.name[0]}</div>
                  <div style={{flex:1}}><div style={{fontSize:'.85rem',fontWeight:600}}>{s.name}</div><div style={{fontSize:'.72rem',color:'var(--muted)'}}>{s.branch} · CGPA {s.cgpa}</div></div>
                  <ScoreRing score={maxAts} size={44}/>
                </div>
              );
            })}
          </div>
          <div className="card" style={{background:'linear-gradient(135deg,rgba(0,212,184,.08),rgba(139,110,245,.06))',border:'1px solid rgba(0,212,184,.2)'}}>
            <div style={{fontSize:'.72rem',color:'var(--teal)',fontFamily:"'JetBrains Mono',monospace",textTransform:'uppercase',letterSpacing:'.8px',marginBottom:8}}>Email Automation</div>
            <p style={{fontSize:'.85rem',color:'var(--muted)',lineHeight:1.6,marginBottom:'1rem'}}>Click "Notify" on any job to auto-email all eligible students based on ATS score.</p>
            <div style={{fontSize:'.8rem',color:'var(--muted)'}}>✓ {emails.length} emails sent so far</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminJobs({jobs,students,onEdit,onDelete,onAdd,onSend}){
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem',flexWrap:'wrap',gap:12}}>
        <div><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400}}>Manage Jobs</h2><p style={{color:'var(--muted)',fontSize:'.88rem'}}>{jobs.length} active listings</p></div>
        <button className="btn btn-primary" onClick={onAdd}>+ Post New Job</button>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:14}}>
        {jobs.map(j=>{
          const eligible=students.filter(s=>computeATS(s,j).eligible).length;
          return(
            <div key={j.id} className="card" style={{display:'flex',gap:16,alignItems:'flex-start',flexWrap:'wrap'}}>
              <div style={{flex:1,minWidth:260}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
                  <h3 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,fontSize:'1.1rem'}}>{j.title}</h3>
                  <span className={`badge ${j.type==='Internship'?'badge-violet':'badge-teal'}`}>{j.type}</span>
                </div>
                <div style={{fontSize:'.85rem',color:'var(--muted)',marginBottom:10}}>{j.company} · {j.location} · {j.salary}</div>
                <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}}>{j.skills.map(s=><span key={s} className="tag">{s}</span>)}</div>
                <div style={{display:'flex',gap:16,fontSize:'.78rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace",flexWrap:'wrap'}}><span>Min CGPA: {j.minCGPA}</span><span>Branches: {j.branches.join(', ')}</span><span>Deadline: {j.deadline}</span></div>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:8,alignItems:'flex-end'}}>
                <span className="badge badge-green">{eligible} eligible</span>
                <div style={{display:'flex',gap:8}}>
                  <button className="btn btn-sm btn-outline" onClick={()=>onEdit(j)}>✎ Edit</button>
                  <button className="btn btn-sm btn-primary" onClick={()=>onSend(j.id)}>✉ Notify</button>
                  <button className="btn btn-sm btn-danger" onClick={()=>onDelete(j.id)}>✕</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AdminStudents({students,jobs,onView}){
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{marginBottom:'1.5rem'}}><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400}}>Students</h2><p style={{color:'var(--muted)',fontSize:'.88rem'}}>{students.length} registered</p></div>
      <div className="card" style={{padding:0,overflow:'hidden'}}>
        <table className="tbl">
          <thead><tr><th>Student</th><th>Roll No</th><th>Branch / CGPA</th><th>Skills</th><th>Resume</th><th>Best ATS</th><th>Actions</th></tr></thead>
          <tbody>
            {students.map(s=>{
              const bestAts=jobs.length>0?Math.max(...jobs.map(j=>computeATS(s,j).score)):0;
              return(
                <tr key={s.id}>
                  <td><div style={{display:'flex',alignItems:'center',gap:10}}><div style={{width:34,height:34,borderRadius:'50%',background:'rgba(0,212,184,.15)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,color:'var(--teal)',fontSize:'.85rem',flexShrink:0}}>{s.name[0]}</div><div><div style={{fontWeight:600,fontSize:'.88rem'}}>{s.name}</div><div style={{fontSize:'.75rem',color:'var(--muted)'}}>{s.email}</div></div></div></td>
                  <td><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.8rem'}}>{s.rollNo}</span></td>
                  <td><span className="badge badge-violet">{s.branch}</span> <span style={{fontSize:'.8rem',marginLeft:4}}>{s.cgpa}</span></td>
                  <td><div style={{display:'flex',gap:4,flexWrap:'wrap'}}>{s.skills.slice(0,3).map(sk=><span key={sk} className="tag">{sk}</span>)}{s.skills.length>3&&<span className="tag">+{s.skills.length-3}</span>}</div></td>
                  <td>{s.resume?<span className="badge badge-green">✓ Uploaded</span>:<span className="badge badge-coral">✕ Missing</span>}</td>
                  <td><ScoreRing score={bestAts} size={44}/></td>
                  <td><button className="btn btn-sm btn-outline" onClick={()=>onView(s)}>View ATS</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminApps({students,jobs}){
  const allApps=[];
  students.forEach(s=>(s.applications||[]).forEach(a=>{ const job=jobs.find(j=>j.id===a.jobId); if(job) allApps.push({...a,student:s,job,ats:computeATS(s,job)}); }));
  allApps.sort((a,b)=>b.ats.score-a.ats.score);
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{marginBottom:'1.5rem'}}><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400}}>Applications</h2><p style={{color:'var(--muted)',fontSize:'.88rem'}}>{allApps.length} total · sorted by ATS</p></div>
      {allApps.length===0?(
        <div className="card" style={{textAlign:'center',padding:'3rem',color:'var(--muted)'}}><div style={{fontSize:'2.5rem',marginBottom:12}}>📋</div><div>No applications yet.</div></div>
      ):(
        <div className="card" style={{padding:0,overflow:'hidden'}}>
          <table className="tbl">
            <thead><tr><th>Student</th><th>Job</th><th>Company</th><th>ATS Score</th><th>Eligible</th><th>Date</th></tr></thead>
            <tbody>
              {allApps.map((a,i)=>(
                <tr key={i}>
                  <td><div style={{fontWeight:600,fontSize:'.88rem'}}>{a.student.name}</div><div style={{fontSize:'.75rem',color:'var(--muted)'}}>{a.student.rollNo}</div></td>
                  <td style={{fontWeight:500}}>{a.job.title}</td>
                  <td style={{color:'var(--muted)',fontSize:'.85rem'}}>{a.job.company}</td>
                  <td><ScoreRing score={a.ats.score} size={44}/></td>
                  <td>{a.ats.eligible?<span className="badge badge-green">✓ Eligible</span>:<span className="badge badge-coral">✕ Not Eligible</span>}</td>
                  <td style={{fontSize:'.78rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace"}}>{new Date(a.appliedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function AdminEmails({emails}){
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{marginBottom:'1.5rem'}}><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400}}>Email Log</h2><p style={{color:'var(--muted)',fontSize:'.88rem'}}>{emails.length} emails sent</p></div>
      {emails.length===0?(
        <div className="card" style={{textAlign:'center',padding:'3rem',color:'var(--muted)'}}><div style={{fontSize:'2.5rem',marginBottom:12}}>✉</div><div>No emails sent yet. Go to Jobs and click Notify.</div></div>
      ):(
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {[...emails].reverse().map((e,i)=>(
            <div key={i} className="card-sm" style={{display:'flex',alignItems:'center',gap:14,flexWrap:'wrap'}}>
              <div style={{width:36,height:36,borderRadius:10,background:'rgba(61,214,140,.1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',flexShrink:0}}>✉</div>
              <div style={{flex:1}}><div style={{fontWeight:600,fontSize:'.88rem'}}>Shortlist Email → <span style={{color:'var(--teal)'}}>{e.studentName}</span></div><div style={{fontSize:'.78rem',color:'var(--muted)'}}>{e.studentEmail} · {e.jobTitle} at {e.company}</div></div>
              <div style={{display:'flex',alignItems:'center',gap:10}}><ScoreRing score={e.atsScore} size={44}/><div style={{fontSize:'.72rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace",textAlign:'right'}}><div>{new Date(e.sentAt).toLocaleDateString()}</div><div>{new Date(e.sentAt).toLocaleTimeString()}</div></div></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function JobModal({open,onClose,editJob,onSave}){
  const def=editJob?{...editJob,skills:(editJob.skills||[]).join(', '),branches:(editJob.branches||[]).join(', '),minCGPA:String(editJob.minCGPA)}:{title:'',company:'',location:'',salary:'',type:'Full-time',deadline:'',skills:'',description:'',minCGPA:'7.0',branches:'CSE,IT'};
  const [f,setF]=useState(def);
  const set=(k,v)=>setF(x=>({...x,[k]:v}));
  const [err,setErr]=useState('');
  const handle=()=>{
    if(!f.title||!f.company||!f.skills){setErr('Title, company and skills are required.');return;}
    onSave({...f,skills:f.skills.split(',').map(s=>s.trim()).filter(Boolean),branches:f.branches.split(',').map(s=>s.trim()).filter(Boolean),minCGPA:parseFloat(f.minCGPA)||6.0});
  };
  return(
    <Modal open={open} onClose={onClose} title={editJob?'Edit Job':'Post New Job'} maxWidth={560}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0 1rem'}}>
        <div className="field"><label>Job Title *</label><input value={f.title} onChange={e=>set('title',e.target.value)} placeholder="e.g. Frontend Developer"/></div>
        <div className="field"><label>Company *</label><input value={f.company} onChange={e=>set('company',e.target.value)} placeholder="e.g. Razorpay"/></div>
        <div className="field"><label>Location</label><input value={f.location} onChange={e=>set('location',e.target.value)} placeholder="e.g. Bengaluru"/></div>
        <div className="field"><label>Salary / Stipend</label><input value={f.salary} onChange={e=>set('salary',e.target.value)} placeholder="e.g. 8–12 LPA"/></div>
        <div className="field"><label>Type</label><select value={f.type} onChange={e=>set('type',e.target.value)}>{['Full-time','Part-time','Internship','Contract'].map(t=><option key={t}>{t}</option>)}</select></div>
        <div className="field"><label>Deadline</label><input type="date" value={f.deadline} onChange={e=>set('deadline',e.target.value)}/></div>
        <div className="field"><label>Min CGPA</label><input type="number" step=".1" min="0" max="10" value={f.minCGPA} onChange={e=>set('minCGPA',e.target.value)}/></div>
        <div className="field"><label>Branches (comma sep)</label><input value={f.branches} onChange={e=>set('branches',e.target.value)} placeholder="CSE,IT,ECE"/></div>
      </div>
      <div className="field"><label>Required Skills (comma separated) *</label><input value={f.skills} onChange={e=>set('skills',e.target.value)} placeholder="React,JavaScript,CSS"/></div>
      <div className="field"><label>Job Description</label><textarea rows={3} value={f.description} onChange={e=>set('description',e.target.value)} placeholder="Describe the role..."/></div>
      {err&&<div style={{color:'var(--coral)',fontSize:'.82rem',marginBottom:'1rem'}}>{err}</div>}
      <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
        <button className="btn btn-outline" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handle}>{editJob?'Save Changes':'Post Job →'}</button>
      </div>
    </Modal>
  );
}

function StudentDetailModal({open,onClose,student,jobs}){
  return(
    <Modal open={open} onClose={onClose} title={`ATS Report — ${student.name}`} maxWidth={600}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:'1.5rem'}}>
        {[['Roll No',student.rollNo],['Branch',student.branch],['CGPA',student.cgpa],['Email',student.email]].map(([l,v])=>(
          <div key={l} style={{background:'var(--bg3)',borderRadius:8,padding:'.6rem .85rem'}}>
            <div style={{fontSize:'.7rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace",marginBottom:3}}>{l}</div>
            <div style={{fontSize:'.9rem',fontWeight:600}}>{v}</div>
          </div>
        ))}
      </div>
      <h4 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,marginBottom:10}}>ATS Score per Job</h4>
      <div style={{display:'flex',flexDirection:'column',gap:10,maxHeight:340,overflowY:'auto'}}>
        {jobs.map(j=>{
          const ats=computeATS(student,j);
          return(
            <div key={j.id} style={{background:'var(--bg3)',borderRadius:10,padding:'1rem',border:`1px solid ${ats.eligible?'rgba(61,214,140,.2)':'var(--border)'}`}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
                <div><div style={{fontWeight:600,fontSize:'.88rem'}}>{j.title}</div><div style={{fontSize:'.75rem',color:'var(--muted)'}}>{j.company}</div></div>
                <div style={{display:'flex',alignItems:'center',gap:10}}>{ats.eligible?<span className="badge badge-green">Eligible</span>:<span className="badge badge-coral">Not Eligible</span>}<ScoreRing score={ats.score} size={52}/></div>
              </div>
              <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                {j.skills.map(s=>{ const m=(student.skills||[]).map(x=>x.toLowerCase()).includes(s.toLowerCase()); return <span key={s} style={{padding:'.18rem .55rem',borderRadius:6,fontSize:'.7rem',fontFamily:"'JetBrains Mono',monospace",background:m?'rgba(61,214,140,.1)':'rgba(255,107,107,.1)',color:m?'var(--green)':'var(--coral)',border:`1px solid ${m?'rgba(61,214,140,.25)':'rgba(255,107,107,.25)'}`}}>{m?'✓':'✕'} {s}</span>; })}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}

/* ─── STUDENT ───────────────────────────────────────────── */
function StudentPortal({user,onLogout,showToast}){
  const [tab,setTab]=useState('dashboard');
  const [student,setStudent]=useState(user);
  const [jobs,setJobs]=useState(()=>LS.get('pp_jobs',[]));
  const [resumeModal,setResumeModal]=useState(false);
  const [applyModal,setApplyModal]=useState(null);

  const refresh=()=>{ const ss=LS.get('pp_students',[]); const f=ss.find(s=>s.id===user.id); if(f) setStudent(f); setJobs(LS.get('pp_jobs',[])); };

  const updateStudent=updates=>{ const ss=LS.get('pp_students',[]); const i=ss.findIndex(s=>s.id===student.id); if(i>=0){Object.assign(ss[i],updates);LS.set('pp_students',ss);setStudent(p=>({...p,...updates}));} };

  const handleApply=job=>{
    const already=(student.applications||[]).find(a=>a.jobId===job.id);
    if(already){showToast('info','Already Applied','You have already applied for this job.');return;}
    const ats=computeATS(student,job);
    const apps=[...(student.applications||[]),{jobId:job.id,appliedAt:new Date().toISOString(),atsScore:ats.score}];
    updateStudent({applications:apps});
    const allJobs=LS.get('pp_jobs',[]); const ji=allJobs.findIndex(j=>j.id===job.id);
    if(ji>=0){allJobs[ji].applicants=[...(allJobs[ji].applicants||[]),student.id];LS.set('pp_jobs',allJobs);setJobs([...allJobs]);}
    showToast('success','Application Submitted!',`${job.title} · ATS: ${ats.score}`);
    setApplyModal(null);
  };

  const emails=LS.get('pp_emails',[]).filter(e=>e.studentId===student.id);
  const nav=[{id:'dashboard',icon:'⬡',label:'Dashboard'},{id:'jobs',icon:'💼',label:'Browse Jobs'},{id:'applications',icon:'📋',label:'My Applications'},{id:'profile',icon:'👤',label:'My Profile'},{id:'emails',icon:'✉',label:'My Emails'}];
  const badge={emails:emails.length};

  return(
    <div style={{display:'flex',minHeight:'100vh'}}>
      <Sidebar navItems={nav} tab={tab} setTab={t=>{setTab(t);refresh();}} user={student} onLogout={onLogout} badge={badge}/>
      <div className="main-area">
        {tab==='dashboard'&&<StudentDash student={student} jobs={jobs} onUpload={()=>setResumeModal(true)} emails={emails}/>}
        {tab==='jobs'&&<StudentJobs student={student} jobs={jobs} onApply={j=>setApplyModal(j)}/>}
        {tab==='applications'&&<StudentApps student={student} jobs={jobs}/>}
        {tab==='profile'&&<StudentProfile student={student} updateStudent={updateStudent} showToast={showToast}/>}
        {tab==='emails'&&<StudentEmails emails={emails}/>}
      </div>
      {resumeModal&&<ResumeModal open={resumeModal} onClose={()=>setResumeModal(false)} student={student} jobs={jobs} updateStudent={updateStudent} showToast={showToast}/>}
      {applyModal&&<ApplyModal open={!!applyModal} onClose={()=>setApplyModal(null)} job={applyModal} student={student} onApply={handleApply}/>}
    </div>
  );
}

function StudentDash({student,jobs,onUpload,emails}){
  const apps=student.applications||[];
  const bestAts=jobs.length>0?Math.max(...jobs.map(j=>computeATS(student,j).score)):0;
  const eligibleJobs=jobs.filter(j=>computeATS(student,j).eligible).length;
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{background:'linear-gradient(135deg,var(--surface),var(--bg3))',border:'1px solid var(--border)',borderRadius:20,padding:'1.75rem',marginBottom:'1.5rem',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:-20,top:-20,width:180,height:180,borderRadius:'50%',background:'radial-gradient(circle,rgba(0,212,184,.07) 0%,transparent 65%)',pointerEvents:'none'}}/>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:16}}>
          <div>
            <p style={{fontSize:'.78rem',color:'var(--teal)',fontFamily:"'JetBrains Mono',monospace",marginBottom:6}}>// Good {new Date().getHours()<12?'Morning':new Date().getHours()<17?'Afternoon':'Evening'}</p>
            <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.7rem',fontWeight:400,marginBottom:8}}>{student.name}</h2>
            <div style={{display:'flex',gap:10,flexWrap:'wrap'}}><span className="badge badge-teal">{student.branch}</span><span className="badge badge-violet">CGPA {student.cgpa}</span><span className="badge badge-amber">{student.rollNo}</span></div>
          </div>
          <div style={{display:'flex',gap:14,alignItems:'center'}}>
            <div style={{textAlign:'center'}}><ScoreRing score={bestAts} size={72}/><div style={{fontSize:'.7rem',color:'var(--muted)',marginTop:4}}>Best ATS</div></div>
            {!student.resume&&<button className="btn btn-gold" onClick={onUpload}>📄 Upload Resume</button>}
          </div>
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:14,marginBottom:'1.5rem'}}>
        {[{label:'Applications',value:apps.length,icon:'📋',color:'#00d4b8'},{label:'Eligible Jobs',value:eligibleJobs,icon:'✓',color:'#3dd68c'},{label:'Emails',value:emails.length,icon:'✉',color:'#8b6ef5'},{label:'Resume',value:student.resume?'Uploaded':'Missing',icon:'📄',color:student.resume?'#3dd68c':'#ff6b6b'}].map(s=>(
          <div key={s.label} className="card" style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:40,height:40,borderRadius:10,background:`${s.color}18`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.1rem',flexShrink:0}}>{s.icon}</div>
            <div><div style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.4rem',color:s.color,lineHeight:1}}>{s.value}</div><div style={{fontSize:'.7rem',color:'var(--muted)',fontFamily:"'JetBrains Mono',monospace"}}>{s.label}</div></div>
          </div>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 300px',gap:20,flexWrap:'wrap'}}>
        <div className="card">
          <h3 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,marginBottom:'1.25rem'}}>Your ATS Score per Job</h3>
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            {jobs.map(j=>{
              const ats=computeATS(student,j); const applied=(student.applications||[]).find(a=>a.jobId===j.id);
              return(
                <div key={j.id} style={{display:'flex',alignItems:'center',gap:14,padding:'1rem',background:'var(--bg3)',borderRadius:12,border:`1px solid ${ats.eligible?'rgba(61,214,140,.18)':'var(--border)'}`}}>
                  <ScoreRing score={ats.score} size={56}/>
                  <div style={{flex:1}}>
                    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4,flexWrap:'wrap'}}>
                      <span style={{fontWeight:600,fontSize:'.9rem'}}>{j.title}</span>
                      {applied&&<span className="badge badge-teal">Applied</span>}
                      {!applied&&ats.eligible&&<span className="badge badge-green">Eligible</span>}
                      {!ats.eligible&&<span className="badge badge-coral">Not Eligible</span>}
                    </div>
                    <div style={{fontSize:'.78rem',color:'var(--muted)',marginBottom:6}}>{j.company} · {j.salary}</div>
                    <div style={{height:5,background:'var(--bg)',borderRadius:3,overflow:'hidden'}}><div style={{height:'100%',width:`${ats.score}%`,background:scoreColor(ats.score),borderRadius:3,transition:'width 1s ease'}}/></div>
                  </div>
                  <span style={{fontSize:'.8rem',color:scoreColor(ats.score),fontFamily:"'JetBrains Mono',monospace",fontWeight:600}}>{ats.score}%</span>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {!student.resume&&(
            <div className="card" style={{background:'linear-gradient(135deg,rgba(245,200,66,.07),rgba(255,169,77,.05))',border:'1px solid rgba(245,200,66,.2)'}}>
              <div style={{fontSize:'1.5rem',marginBottom:10}}>📄</div>
              <h4 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,marginBottom:8}}>Upload Your Resume</h4>
              <p style={{fontSize:'.82rem',color:'var(--muted)',marginBottom:'1rem',lineHeight:1.6}}>Resume boosts ATS score by 15%. Upload now.</p>
              <button className="btn btn-gold btn-sm" onClick={onUpload}>Upload Resume →</button>
            </div>
          )}
          <div className="card"><h4 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,marginBottom:'1rem'}}>Your Skills</h4><div style={{display:'flex',gap:6,flexWrap:'wrap'}}>{(student.skills||[]).map(s=><span key={s} className="badge badge-violet">{s}</span>)}</div></div>
          <div className="card" style={{background:'linear-gradient(135deg,rgba(0,212,184,.06),rgba(139,110,245,.05))',border:'1px solid rgba(0,212,184,.15)'}}>
            <div style={{fontSize:'.72rem',color:'var(--teal)',fontFamily:"'JetBrains Mono',monospace",marginBottom:6}}>TIP</div>
            <p style={{fontSize:'.82rem',color:'var(--muted)',lineHeight:1.6}}>ATS score ≥ 70 = eligible for shortlisting. Add missing skills in your profile.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentJobs({student,jobs,onApply}){
  const [search,setSearch]=useState('');
  const [filter,setFilter]=useState('all');
  const applied=(student.applications||[]).map(a=>a.jobId);
  const filtered=jobs.filter(j=>{
    const ats=computeATS(student,j);
    const ms=!search||j.title.toLowerCase().includes(search.toLowerCase())||j.company.toLowerCase().includes(search.toLowerCase());
    const mf=filter==='all'||(filter==='eligible'&&ats.eligible)||(filter==='internship'&&j.type==='Internship');
    return ms&&mf;
  });
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{marginBottom:'1.5rem'}}><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400}}>Browse Jobs</h2><p style={{color:'var(--muted)',fontSize:'.88rem'}}>Find and apply for opportunities</p></div>
      <div style={{display:'flex',gap:12,marginBottom:'1.5rem',flexWrap:'wrap'}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by role or company..." style={{flex:1,minWidth:200,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:10,padding:'.65rem 1rem',color:'var(--text)',fontFamily:"'DM Sans',sans-serif",fontSize:'.9rem',outline:'none'}}/>
        <div style={{display:'flex',gap:8}}>
          {['all','eligible','internship'].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} className="btn btn-sm" style={{background:filter===f?'var(--teal)':'var(--surface)',border:`1px solid ${filter===f?'var(--teal)':'var(--border)'}`,color:filter===f?'#0d0f14':'var(--muted)',borderRadius:8}}>{f==='all'?'All':f==='eligible'?'✓ Eligible':'Internships'}</button>
          ))}
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))',gap:16}}>
        {filtered.map(j=>{
          const ats=computeATS(student,j); const isApplied=applied.includes(j.id);
          return(
            <div key={j.id} className="card" style={{display:'flex',flexDirection:'column',gap:12,border:`1px solid ${ats.eligible?'rgba(61,214,140,.2)':'var(--border)'}`,transition:'transform .2s,box-shadow .2s'}}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,.3)';}}
              onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='';}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                <div><h3 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,fontSize:'1.1rem',marginBottom:4}}>{j.title}</h3><div style={{fontSize:'.83rem',color:'var(--muted)'}}>{j.company} · {j.location}</div></div>
                <ScoreRing score={ats.score} size={56}/>
              </div>
              <div style={{display:'flex',gap:6,flexWrap:'wrap'}}><span className={`badge ${j.type==='Internship'?'badge-violet':'badge-teal'}`}>{j.type}</span><span className="badge badge-amber">{j.salary}</span>{ats.eligible&&<span className="badge badge-green">✓ Eligible</span>}</div>
              <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>
                {j.skills.map(s=>{ const has=(student.skills||[]).map(x=>x.toLowerCase()).includes(s.toLowerCase()); return <span key={s} style={{padding:'.18rem .5rem',borderRadius:5,fontSize:'.68rem',fontFamily:"'JetBrains Mono',monospace",background:has?'rgba(61,214,140,.1)':'rgba(255,107,107,.08)',color:has?'var(--green)':'var(--coral)',border:`1px solid ${has?'rgba(61,214,140,.2)':'rgba(255,107,107,.2)'}`}}>{s}</span>; })}
              </div>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:10,borderTop:'1px solid var(--border)',marginTop:'auto'}}>
                <div style={{fontSize:'.75rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace"}}>Deadline: {j.deadline}</div>
                {isApplied?<span className="badge badge-teal">✓ Applied</span>:<button className="btn btn-sm btn-primary" onClick={()=>onApply(j)}>Apply →</button>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StudentApps({student,jobs}){
  const apps=(student.applications||[]).map(a=>{ const job=jobs.find(j=>j.id===a.jobId); return{...a,job,ats:job?computeATS(student,job):null}; }).filter(a=>a.job);
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{marginBottom:'1.5rem'}}><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400}}>My Applications</h2><p style={{color:'var(--muted)',fontSize:'.88rem'}}>{apps.length} total</p></div>
      {apps.length===0?(
        <div className="card" style={{textAlign:'center',padding:'3rem',color:'var(--muted)'}}><div style={{fontSize:'2.5rem',marginBottom:12}}>📋</div><div>No applications yet. Browse jobs and click Apply.</div></div>
      ):(
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {apps.map((a,i)=>(
            <div key={i} className="card" style={{display:'flex',gap:16,alignItems:'center',flexWrap:'wrap',border:`1px solid ${a.ats?.eligible?'rgba(61,214,140,.2)':'var(--border)'}`}}>
              <ScoreRing score={a.ats?.score||0} size={64}/>
              <div style={{flex:1}}>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6,flexWrap:'wrap'}}>
                  <h3 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400}}>{a.job.title}</h3>
                  {a.ats?.eligible?<span className="badge badge-green">✓ Eligible</span>:<span className="badge badge-coral">Low Score</span>}
                </div>
                <div style={{fontSize:'.85rem',color:'var(--muted)',marginBottom:10}}>{a.job.company} · {a.job.location} · {a.job.salary}</div>
                <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>
                  {a.job.skills.map(s=>{ const has=(student.skills||[]).map(x=>x.toLowerCase()).includes(s.toLowerCase()); return <span key={s} className="tag" style={{color:has?'var(--green)':'var(--dim)'}}>{has?'✓':'✕'} {s}</span>; })}
                </div>
              </div>
              <div style={{textAlign:'right'}}><div style={{fontSize:'.75rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace"}}>Applied</div><div style={{fontSize:'.82rem',fontWeight:600}}>{new Date(a.appliedAt).toLocaleDateString()}</div></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StudentProfile({student,updateStudent,showToast}){
  const [skills,setSkills]=useState((student.skills||[]).join(', '));
  const [cgpa,setCgpa]=useState(student.cgpa);
  const [phone,setPhone]=useState(student.phone||'');
  const [saving,setSaving]=useState(false);
  const save=()=>{ setSaving(true); setTimeout(()=>{ const parsed=skills.split(',').map(s=>s.trim()).filter(Boolean); updateStudent({skills:parsed,cgpa:parseFloat(cgpa)||student.cgpa,phone}); setSaving(false); showToast('success','Profile Updated','Your information has been saved.'); },600); };
  return(
    <div style={{animation:'fadeUp .4s ease',maxWidth:680}}>
      <div style={{marginBottom:'1.5rem'}}><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400}}>My Profile</h2><p style={{color:'var(--muted)',fontSize:'.88rem'}}>Update profile to improve ATS matching</p></div>
      <div className="card" style={{marginBottom:16}}>
        <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:'1.5rem'}}>
          <div style={{width:60,height:60,borderRadius:'50%',background:'linear-gradient(135deg,rgba(0,212,184,.3),rgba(139,110,245,.3))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem',fontWeight:700,color:'var(--teal)',fontFamily:"'DM Serif Display',serif"}}>{student.name[0]}</div>
          <div><h3 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.2rem',fontWeight:400}}>{student.name}</h3><div style={{display:'flex',gap:8,marginTop:4,flexWrap:'wrap'}}><span className="badge badge-teal">{student.branch}</span><span className="badge badge-amber">{student.rollNo}</span></div></div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0 1.5rem'}}>
          <div className="field"><label>Full Name</label><input value={student.name} disabled style={{opacity:.6}}/></div>
          <div className="field"><label>Email</label><input value={student.email} disabled style={{opacity:.6}}/></div>
          <div className="field"><label>Roll Number</label><input value={student.rollNo} disabled style={{opacity:.6}}/></div>
          <div className="field"><label>Branch</label><input value={student.branch} disabled style={{opacity:.6}}/></div>
          <div className="field"><label>CGPA (editable)</label><input type="number" step=".1" min="0" max="10" value={cgpa} onChange={e=>setCgpa(e.target.value)}/></div>
          <div className="field"><label>Phone</label><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="9876543210"/></div>
        </div>
        <div className="field">
          <label>Skills (comma separated) — affects ATS score</label>
          <textarea rows={3} value={skills} onChange={e=>setSkills(e.target.value)} placeholder="React, JavaScript, Python, SQL..."/>
          <div style={{fontSize:'.72rem',color:'var(--dim)',marginTop:4}}>{skills.split(',').filter(s=>s.trim()).length} skills listed</div>
        </div>
        <button className="btn btn-primary" onClick={save} disabled={saving}>{saving?'Saving...':'Save Profile →'}</button>
      </div>
    </div>
  );
}

function StudentEmails({emails}){
  return(
    <div style={{animation:'fadeUp .4s ease'}}>
      <div style={{marginBottom:'1.5rem'}}><h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:'1.8rem',fontWeight:400}}>My Emails</h2><p style={{color:'var(--muted)',fontSize:'.88rem'}}>{emails.length} placement notification(s)</p></div>
      {emails.length===0?(
        <div className="card" style={{textAlign:'center',padding:'3rem',color:'var(--muted)'}}><div style={{fontSize:'2.5rem',marginBottom:12}}>✉</div><div>No emails yet. Once admin shortlists you, emails appear here.</div></div>
      ):(
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {[...emails].reverse().map((e,i)=>(
            <div key={i} className="card" style={{border:'1px solid rgba(61,214,140,.2)',background:'linear-gradient(135deg,rgba(61,214,140,.04),var(--surface))'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:12,marginBottom:'1rem'}}>
                <div style={{display:'flex',gap:10,alignItems:'flex-start'}}>
                  <div style={{width:40,height:40,borderRadius:10,background:'rgba(61,214,140,.12)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.1rem',flexShrink:0}}>✉</div>
                  <div><div style={{fontWeight:700,marginBottom:2}}>🎉 You're Shortlisted!</div><div style={{fontSize:'.82rem',color:'var(--muted)'}}>From: PlaceIQ Placement Cell</div><div style={{fontSize:'.75rem',color:'var(--dim)',fontFamily:"'JetBrains Mono',monospace"}}>{new Date(e.sentAt).toLocaleString()}</div></div>
                </div>
                <ScoreRing score={e.atsScore} size={52}/>
              </div>
              <div style={{background:'var(--bg3)',borderRadius:12,padding:'1.25rem',fontSize:'.88rem',lineHeight:1.9,color:'var(--muted)'}}>
                <p>Dear <strong style={{color:'var(--text)'}}>{e.studentName}</strong>,</p><br/>
                <p>We are pleased to inform you that you have been <strong style={{color:'var(--green)'}}>shortlisted</strong> for the position of <strong style={{color:'var(--text)'}}>{e.jobTitle}</strong> at <strong style={{color:'var(--teal)'}}>{e.company}</strong>.</p><br/>
                <p>Your ATS score of <strong style={{color:scoreColor(e.atsScore)}}>{e.atsScore}/100</strong> meets the eligibility criteria. Please log in to the placement portal for next steps.</p><br/>
                <p>Regards,<br/><strong style={{color:'var(--text)'}}>Placement Cell — PlaceIQ</strong></p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ResumeModal({open,onClose,student,jobs,updateStudent,showToast}){
  const [file,setFile]=useState(null);
  const [uploading,setUploading]=useState(false);
  const [done,setDone]=useState(false);
  const fileRef=useRef();

  const handleFile=f=>{
    if(!f) return;
    if(!['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(f.type)){showToast('error','Invalid File','Please upload a PDF or Word document.');return;}
    setFile(f);
  };

  const upload=()=>{
    if(!file) return; setUploading(true);
    setTimeout(()=>{
      updateStudent({resume:{name:file.name,size:file.size,uploadedAt:new Date().toISOString()}});
      setUploading(false); setDone(true);
      showToast('success','Resume Uploaded!','ATS scores have been recalculated.');
    },1500);
  };

  const atsList=jobs.map(j=>({job:j,ats:computeATS({...student,resume:done?{name:file?.name}:student.resume},j)}));

  return(
    <Modal open={open} onClose={onClose} title="Upload Resume & ATS Analysis" maxWidth={560}>
      {!done?(
        <>
          <div style={{border:`2px dashed ${file?'var(--teal)':'var(--border2)'}`,borderRadius:14,padding:'2rem',textAlign:'center',cursor:'pointer',transition:'all .2s',background:file?'rgba(0,212,184,.04)':'var(--bg3)',marginBottom:'1.25rem'}}
            onClick={()=>fileRef.current.click()}
            onDragOver={e=>e.preventDefault()}
            onDrop={e=>{e.preventDefault();handleFile(e.dataTransfer.files[0]);}}>
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" style={{display:'none'}} onChange={e=>handleFile(e.target.files[0])}/>
            <div style={{fontSize:'2.5rem',marginBottom:10}}>{file?'📄':'☁'}</div>
            {file?(<><div style={{fontWeight:700,marginBottom:4}}>{file.name}</div><div style={{fontSize:'.78rem',color:'var(--muted)'}}>{(file.size/1024).toFixed(1)} KB · Click to change</div></>):(<><div style={{fontWeight:600,marginBottom:4}}>Drop your resume here</div><div style={{fontSize:'.82rem',color:'var(--muted)'}}>PDF or Word · Max 5MB</div></>)}
          </div>
          <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
            <button className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={upload} disabled={!file||uploading}>
              {uploading?<><span style={{width:14,height:14,border:'2px solid #0d0f14',borderTopColor:'transparent',borderRadius:'50%',display:'inline-block',animation:'spin .7s linear infinite'}}/> Scanning...</>:'Upload & Analyze →'}
            </button>
          </div>
        </>
      ):(
        <>
          <div style={{background:'rgba(61,214,140,.08)',border:'1px solid rgba(61,214,140,.25)',borderRadius:12,padding:'1rem',marginBottom:'1.5rem',display:'flex',alignItems:'center',gap:12}}>
            <div style={{fontSize:'1.5rem'}}>✅</div>
            <div><div style={{fontWeight:700,color:'var(--green)'}}>Resume Uploaded Successfully!</div><div style={{fontSize:'.8rem',color:'var(--muted)'}}>{file.name}</div></div>
          </div>
          <h4 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,marginBottom:'1rem'}}>Updated ATS Scores</h4>
          <div style={{display:'flex',flexDirection:'column',gap:10,maxHeight:280,overflowY:'auto'}}>
            {atsList.map(({job,ats})=>(
              <div key={job.id} style={{display:'flex',alignItems:'center',gap:12,padding:'.75rem',background:'var(--bg3)',borderRadius:10,border:`1px solid ${ats.eligible?'rgba(61,214,140,.2)':'var(--border)'}`}}>
                <ScoreRing score={ats.score} size={48}/>
                <div style={{flex:1}}><div style={{fontWeight:600,fontSize:'.88rem'}}>{job.title}</div><div style={{fontSize:'.75rem',color:'var(--muted)'}}>{job.company}</div></div>
                {ats.eligible?<span className="badge badge-green">✓ Eligible</span>:<span className="badge badge-coral">Not Eligible</span>}
              </div>
            ))}
          </div>
          <button className="btn btn-primary" style={{width:'100%',marginTop:'1rem'}} onClick={onClose}>Done →</button>
        </>
      )}
    </Modal>
  );
}

function ApplyModal({open,onClose,job,student,onApply}){
  const ats=computeATS(student,job);
  const matched=job.skills.filter(s=>(student.skills||[]).map(x=>x.toLowerCase()).includes(s.toLowerCase()));
  const missing=job.skills.filter(s=>!(student.skills||[]).map(x=>x.toLowerCase()).includes(s.toLowerCase()));
  return(
    <Modal open={open} onClose={onClose} title={`Apply — ${job.title}`}>
      <div style={{background:'var(--bg3)',borderRadius:12,padding:'1.25rem',marginBottom:'1.25rem'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
          <div><div style={{fontWeight:700,fontSize:'1rem'}}>{job.title}</div><div style={{fontSize:'.83rem',color:'var(--muted)'}}>{job.company} · {job.salary} · {job.type}</div></div>
          <ScoreRing score={ats.score} size={64}/>
        </div>
        <p style={{fontSize:'.83rem',color:'var(--muted)',lineHeight:1.6}}>{job.description}</p>
      </div>
      <h4 style={{fontFamily:"'DM Serif Display',serif",fontWeight:400,marginBottom:10}}>ATS Analysis</h4>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:'1.25rem'}}>
        {[{label:'Skills Match',score:ats.breakdown.skills?.score||0,detail:`${matched.length}/${job.skills.length} matched`,weight:45},{label:'CGPA',score:ats.breakdown.cgpa?.score||0,detail:`${student.cgpa} / min ${job.minCGPA}`,weight:25},{label:'Branch',score:ats.breakdown.branch?.score||0,detail:student.branch,weight:15},{label:'Resume',score:ats.breakdown.resume?.score||0,detail:student.resume?'Uploaded':'Missing',weight:15}].map(item=>(
          <div key={item.label} style={{background:'var(--bg3)',borderRadius:10,padding:'.75rem'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}><span style={{fontSize:'.75rem',color:'var(--muted)',fontFamily:"'JetBrains Mono',monospace"}}>{item.label} ({item.weight}%)</span><span style={{fontWeight:700,fontSize:'.88rem',color:scoreColor(item.score)}}>{item.score}%</span></div>
            <div className="progress-bar"><div className="progress-fill" style={{width:`${item.score}%`,background:scoreColor(item.score)}}/></div>
            <div style={{fontSize:'.72rem',color:'var(--dim)',marginTop:4}}>{item.detail}</div>
          </div>
        ))}
      </div>
      {missing.length>0&&<div style={{background:'rgba(255,107,107,.06)',border:'1px solid rgba(255,107,107,.15)',borderRadius:10,padding:'.75rem',marginBottom:'1.25rem'}}><div style={{fontSize:'.75rem',color:'var(--coral)',fontFamily:"'JetBrains Mono',monospace",marginBottom:6}}>MISSING SKILLS</div><div style={{display:'flex',gap:5,flexWrap:'wrap'}}>{missing.map(s=><span key={s} className="badge badge-coral">{s}</span>)}</div></div>}
      {!ats.eligible&&<div style={{background:'rgba(255,169,77,.06)',border:'1px solid rgba(255,169,77,.2)',borderRadius:10,padding:'.75rem',marginBottom:'1.25rem',fontSize:'.83rem',color:'var(--amber)'}}>⚠ ATS score {ats.score} is below 70. You can still apply but shortlisting chances are lower.</div>}
      <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
        <button className="btn btn-outline" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={()=>onApply(job)}>Submit Application →</button>
      </div>
    </Modal>
  );
}

/* ─── ROOT ──────────────────────────────────────────────── */
export default function App(){
  const [user,setUser]=useState(()=>LS.get('pp_session',null));
  const [toast,setToast]=useState(null);
  const toastRef=useRef(null);

  useEffect(()=>{ initData(); },[]);

  const showToast=useCallback((type,title,msg)=>{ setToast({type,title,msg}); clearTimeout(toastRef.current); toastRef.current=setTimeout(()=>setToast(null),4000); },[]);

  const handleLogin=u=>{ LS.set('pp_session',u); setUser(u); };
  const handleLogout=()=>{ LS.set('pp_session',null); setUser(null); showToast('info','Logged out','See you again soon!'); };

  return(
    <>
      <style>{STYLES}</style>
      {!user&&<LoginPage onLogin={handleLogin}/>}
      {user?.role==='admin'&&<AdminPortal user={user} onLogout={handleLogout} showToast={showToast}/>}
      {user?.role==='student'&&<StudentPortal user={user} onLogout={handleLogout} showToast={showToast}/>}
      <Toast toast={toast}/>
    </>
  );
}
