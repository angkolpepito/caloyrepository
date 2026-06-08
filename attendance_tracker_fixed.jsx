import { useState, useEffect } from "react";

const GRADES = ["Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"];
const DEFAULT_SUBJECTS = ["Filipino","English","Mathematics","Science","Araling Panlipunan","MAPEH","TLE/EPP"];
const STATUS = { P:"Present", A:"Absent", L:"Late", E:"Excused" };
const SC = { P:"#1a7a1a", A:"#c0392b", L:"#d35400", E:"#1565c0" };
const SB = { P:"#e8f5e9", A:"#fdecea", L:"#fff3e0", E:"#e3f2fd" };

const DEP = {
  blue:"#0038A8", yellow:"#FCD116", red:"#CE1126",
  darkBlue:"#002B7F", lightBlue:"#e8eef8", midBlue:"#1a4fa0",
  white:"#ffffff", gray:"#f4f6fa", darkGray:"#5a6275", border:"#c8d0e0",
  brown:"#5a3200"
};

const SCHOOL_NAME = "MARIA CRISTINA P. BELCAR AGRICULTURAL HIGH SCHOOL";
const SCHOOL_SHORT = "MCPBAHS";

const SchoolLogo = ({size=48}) => (
  <div style={{width:size,height:size,borderRadius:"50%",overflow:"hidden",background:DEP.yellow,border:`2px solid ${DEP.brown}`,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill={DEP.yellow} stroke={DEP.brown} strokeWidth="3"/>
      {Array.from({length:12},(_,i)=>{
        const a=i*30*Math.PI/180, r1=46, r2=40, w=6;
        const x1=50+r1*Math.cos(a-w*Math.PI/180), y1=50+r1*Math.sin(a-w*Math.PI/180);
        const x2=50+r1*Math.cos(a+w*Math.PI/180), y2=50+r1*Math.sin(a+w*Math.PI/180);
        const x3=50+r2*Math.cos(a+w*Math.PI/180), y3=50+r2*Math.sin(a+w*Math.PI/180);
        const x4=50+r2*Math.cos(a-w*Math.PI/180), y4=50+r2*Math.sin(a-w*Math.PI/180);
        return <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`} fill={DEP.yellow} stroke={DEP.brown} strokeWidth="1.5"/>;
      })}
      <circle cx="50" cy="50" r="36" fill="white" stroke={DEP.brown} strokeWidth="2"/>
      <line x1="50" y1="14" x2="50" y2="86" stroke={DEP.brown} strokeWidth="1.5"/>
      <line x1="14" y1="50" x2="86" y2="50" stroke={DEP.brown} strokeWidth="1.5"/>
      <path d="M20,48 L32,28 L44,48 Z" fill="#5a8a5a" stroke="#336633" strokeWidth="1"/>
      <path d="M28,48 L36,33 L44,48 Z" fill="#8aaa8a"/>
      <ellipse cx="67" cy="35" rx="9" ry="10" fill="#c8a87a" stroke="#8a6a3a" strokeWidth="1"/>
      <circle cx="67" cy="30" r="6" fill="#d4b48a"/>
      <path d="M63,28 L67,24 L71,28" fill="#a07840" stroke="#6a4a20" strokeWidth="0.5"/>
      {[0,72,144,216,288].map((a,i)=>{
        const r=9, rad=a*Math.PI/180;
        return <ellipse key={i} cx={33+r*Math.cos(rad)} cy={68+r*Math.sin(rad)} rx="5" ry="3" fill="#e87a9a" stroke="#c04070" strokeWidth="0.5" transform={`rotate(${a},${33+r*Math.cos(rad)},${68+r*Math.sin(rad)})`}/>;
      })}
      <circle cx="33" cy="68" r="4" fill="#f0c040"/>
      <ellipse cx="67" cy="68" rx="10" ry="8" fill="#a0b830" stroke="#708020" strokeWidth="1"/>
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=>{
        const rad=a*Math.PI/180;
        return <line key={i} x1={67+6*Math.cos(rad)} y1={68+5*Math.sin(rad)} x2={67+10*Math.cos(rad)} y2={68+8*Math.sin(rad)} stroke="#708020" strokeWidth="1"/>;
      })}
      <text x="50" y="90" textAnchor="middle" fontSize="5" fontWeight="bold" fill={DEP.brown}>1994</text>
    </svg>
  </div>
);

const HOLIDAYS = new Set([
  "2026-06-12","2026-08-21","2026-08-25","2026-08-26","2026-09-04",
  "2026-10-01","2026-10-02","2026-11-01","2026-11-02","2026-11-30",
  "2026-12-08","2026-12-24","2026-12-25","2026-12-28","2026-12-29","2026-12-30","2026-12-31",
  "2027-01-01","2027-01-02","2027-01-03","2027-02-25",
  "2027-03-29","2027-03-30","2027-03-31"
]);

function isSchoolDay(d) {
  const day=new Date(d+"T00:00:00").getDay();
  if(day===0||day===6||HOLIDAYS.has(d)) return false;
  const [y,m]=d.split("-").map(Number);
  return !(y===2026&&m<6)&&!(y===2027&&m>3);
}
function fmtDate(d) { return new Date(d+"T00:00:00").toLocaleDateString("en-PH",{weekday:"long",year:"numeric",month:"long",day:"numeric"}); }
function fmtShort(d) { return new Date(d+"T00:00:00").toLocaleDateString("en-PH",{month:"short",day:"numeric"}); }
function weekDates(d) {
  const dt=new Date(d+"T00:00:00"),day=dt.getDay();
  const mon=new Date(dt); mon.setDate(dt.getDate()-(day===0?6:day-1));
  return Array.from({length:5},(_,i)=>{ const nd=new Date(mon); nd.setDate(mon.getDate()+i); return nd.toISOString().split("T")[0]; });
}
function monthDates(d) {
  const [y,m]=d.split("-").map(Number);
  const days=[],dt=new Date(y,m-1,1);
  while(dt.getMonth()===m-1){ days.push(dt.toISOString().split("T")[0]); dt.setDate(dt.getDate()+1); }
  return days.filter(isSchoolDay);
}

const SAMPLE=["Santos, Maria","Reyes, Juan","Cruz, Ana","Garcia, Pedro","Lopez, Rosa","Martinez, Jose","Hernandez, Clara","Gonzalez, Luis"];

function initData() {
  const sections={}, teachers={};
  GRADES.forEach(g=>{
    ["A","B","C","D"].forEach(s=>{
      const key=`${g}|${s}`;
      sections[key]={ grade:g,sectionLabel:s,name:`${g} – Section ${s}`,subjects:[...DEFAULT_SUBJECTS],
        students:SAMPLE.slice(0,6).map((n,i)=>({id:i+1,name:n})) };
      teachers[key]={ username:`teacher_${g.replace(" ","").toLowerCase()}_${s.toLowerCase()}`,password:"deped123",displayName:`Teacher ${s}` };
    });
  });
  return { sections, teachers, attendance:{},
    admin:{ username:"admin",password:"admin2026",displayName:"School Administrator" } };
}

const inputStyle={ fontSize:13,padding:"8px 11px",border:`1.5px solid ${DEP.border}`,borderRadius:7,width:"100%",boxSizing:"border-box",outline:"none",fontFamily:"inherit" };
const card={ background:DEP.white,border:`1px solid ${DEP.border}`,borderRadius:10,padding:"16px" };
const SmBadge=({s})=><span style={{background:SB[s],color:SC[s],padding:"2px 7px",borderRadius:20,fontSize:11,fontWeight:700}}>{s}</span>;

const FlagStrip=({style={}})=>(
  <div style={{height:5,background:`linear-gradient(to right,${DEP.blue} 33%,${DEP.red} 33%,${DEP.red} 66%,${DEP.yellow} 66%)`,...style}}/>
);

// FIX #1: Extracted ResetPwRow as a proper component so useState is never called inside .map()
function ResetPwRow({ secKey, secName, username, onReset }) {
  const [newPw, setNewPw] = useState("");
  return (
    <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px",background:DEP.gray,borderRadius:8}}>
      <div style={{flex:1,fontSize:12}}><b style={{color:DEP.blue}}>{secName}</b><br/><span style={{color:DEP.darkGray}}>{username}</span></div>
      <input placeholder="New password" value={newPw} onChange={e=>setNewPw(e.target.value)} style={{...inputStyle,width:120,fontSize:12,padding:"5px 8px"}}/>
      <button onClick={()=>{onReset(secKey,newPw);setNewPw("");}} style={{background:DEP.blue,color:"#fff",border:"none",borderRadius:6,padding:"5px 10px",cursor:"pointer",fontSize:11,fontWeight:600,whiteSpace:"nowrap"}}>Reset</button>
    </div>
  );
}

export default function App() {
  const today=new Date().toISOString().split("T")[0];
  // FIX #2: Replaced localStorage with in-memory state (localStorage is not supported in Claude.ai artifacts)
  const [data,setData]=useState(()=>initData());
  const [mode,setMode]=useState(null);
  const [loggedIn,setLoggedIn]=useState(null);
  const [loginForm,setLoginForm]=useState({user:"",pass:"",grade:GRADES[0],section:"A"});
  const [loginErr,setLoginErr]=useState("");
  const [adminForm,setAdminForm]=useState({user:"",pass:""});
  const [adminErr,setAdminErr]=useState("");
  const [view,setView]=useState("attendance");
  const [adminTab,setAdminTab]=useState("sections");
  const [selDate,setSelDate]=useState(today);
  const [selSubject,setSelSubject]=useState(0);
  const [reportType,setReportType]=useState("daily");
  const [addStu,setAddStu]=useState(false);
  const [newStu,setNewStu]=useState("");
  const [showPw,setShowPw]=useState(false);
  const [pwForm,setPwForm]=useState({old:"",n1:"",n2:""});
  const [pwMsg,setPwMsg]=useState("");
  const [saved,setSaved]=useState(false);
  const [editingSection,setEditingSection]=useState(null);
  const [editSecForm,setEditSecForm]=useState({name:"",teacher:"",password:""});
  const [newSecForm,setNewSecForm]=useState({grade:GRADES[0],label:"",teacher:"",password:""});
  const [editAdminCreds,setEditAdminCreds]=useState(false);
  const [newAdminForm,setNewAdminForm]=useState({username:"",password:"",displayName:""});

  const ud=fn=>setData(prev=>{ const d=JSON.parse(JSON.stringify(prev)); fn(d); return d; });

  function doTeacherLogin() {
    const key=`${loginForm.grade}|${loginForm.section}`;
    const t=data.teachers[key];
    if(!t){setLoginErr("Section not found.");return;}
    if(t.username===loginForm.user&&t.password===loginForm.pass){
      setLoggedIn(key); setLoginErr(""); setSelSubject(0); setView("attendance");
    } else setLoginErr("Incorrect username or password.");
  }
  function doAdminLogin() {
    if(adminForm.user===data.admin.username&&adminForm.pass===data.admin.password){
      setLoggedIn("admin"); setAdminErr(""); setAdminTab("sections");
    } else setAdminErr("Incorrect admin credentials.");
  }
  function logout(){ setLoggedIn(null); setMode(null); setLoginForm({user:"",pass:"",grade:GRADES[0],section:"A"}); setAdminForm({user:"",pass:""}); setLoginErr(""); setAdminErr(""); }

  const sec=loggedIn&&loggedIn!=="admin"?data.sections[loggedIn]:null;
  const tch=loggedIn&&loggedIn!=="admin"?data.teachers[loggedIn]:null;
  const subjects=sec?.subjects||DEFAULT_SUBJECTS;
  const ak=(d,sub,st)=>`${loggedIn}|${d}|${sub}|${st}`;
  const getS=(id,d,i)=>data.attendance[ak(d,i,id)]||"";
  function setS(id,d,i,s){ ud(dt=>{ dt.attendance[ak(d,i,id)]=s; }); }
  function markAll(i,s){ ud(dt=>{ sec.students.forEach(st=>{ dt.attendance[ak(selDate,i,st.id)]=s; }); }); }

  function changePw() {
    if(pwForm.old!==tch.password){setPwMsg("Old password incorrect.");return;}
    if(pwForm.n1!==pwForm.n2){setPwMsg("New passwords do not match.");return;}
    if(pwForm.n1.length<4){setPwMsg("Minimum 4 characters.");return;}
    ud(d=>{ d.teachers[loggedIn].password=pwForm.n1; });
    setPwMsg("✓ Password changed!"); setTimeout(()=>{setShowPw(false);setPwMsg("");setPwForm({old:"",n1:"",n2:""});},1500);
  }
  function addStudent(){ if(!newStu.trim())return; const mx=Math.max(0,...sec.students.map(s=>s.id)); ud(d=>{ d.sections[loggedIn].students.push({id:mx+1,name:newStu.trim()}); }); setNewStu(""); setAddStu(false); }
  function removeStudent(id){ ud(d=>{ d.sections[loggedIn].students=d.sections[loggedIn].students.filter(s=>s.id!==id); }); }
  function updateSubject(i,v){ ud(d=>{ d.sections[loggedIn].subjects[i]=v; }); }
  function doSave(){ setSaved(true); setTimeout(()=>setSaved(false),2000); }

  const dailyStats=()=>sec.students.map(st=>({name:st.name,subs:subjects.map((_,i)=>getS(st.id,selDate,i)||"—")}));
  const weeklyStats=()=>{ const dates=weekDates(selDate).filter(isSchoolDay); return sec.students.map(st=>{ const c={P:0,A:0,L:0,E:0,total:0}; dates.forEach(d=>subjects.forEach((_,i)=>{ const s=getS(st.id,d,i); if(s&&c[s]!==undefined){c[s]++;c.total++;} })); return {...c,name:st.name,rate:c.total?Math.round(c.P/c.total*100):0}; }); };
  const monthlyStats=()=>{ const dates=monthDates(selDate); return sec.students.map(st=>{ const c={P:0,A:0,L:0,E:0,total:0}; dates.forEach(d=>subjects.forEach((_,i)=>{ const s=getS(st.id,d,i); if(s&&c[s]!==undefined){c[s]++;c.total++;} })); return {...c,name:st.name,rate:c.total?Math.round(c.P/c.total*100):0}; }); };

  function exportCSV() {
    let rows=[],title="";
    if(reportType==="daily"){title=`Daily_${sec.name}_${selDate}`;rows=[["Student",...subjects],...dailyStats().map(r=>[r.name,...r.subs])];}
    else if(reportType==="weekly"){title=`Weekly_${sec.name}`;rows=[["Student","Present","Absent","Late","Excused","Rate (%)"],...weeklyStats().map(r=>[r.name,r.P,r.A,r.L,r.E,r.rate])];}
    else{title=`Monthly_${sec.name}_${selDate.slice(0,7)}`;rows=[["Student","Present","Absent","Late","Excused","Rate (%)"],...monthlyStats().map(r=>[r.name,r.P,r.A,r.L,r.E,r.rate])];}
    const csv=rows.map(r=>r.map(c=>`"${c}"`).join(",")).join("\n");
    const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download=`${title.replace(/\s/g,"_")}.csv`; a.click();
  }

  function doPrint() {
    let rows=[],headers=[],title="",subtitle="";
    if(reportType==="daily"){title="Daily Attendance Report";subtitle=`${sec.name} · ${fmtDate(selDate)}`;headers=["Student",...subjects];rows=dailyStats().map(r=>[r.name,...r.subs]);}
    else if(reportType==="weekly"){const wd=weekDates(selDate);title="Weekly Attendance Report";subtitle=`${sec.name} · ${fmtShort(wd[0])} – ${fmtShort(wd[4])}`;headers=["Student","Present","Absent","Late","Excused","Rate"];rows=weeklyStats().map(r=>[r.name,r.P,r.A,r.L,r.E,r.rate+"%"]);}
    else{title="Monthly Attendance Report";subtitle=`${sec.name} · ${new Date(selDate+"T00:00:00").toLocaleDateString("en-PH",{month:"long",year:"numeric"})}`;headers=["Student","Present","Absent","Late","Excused","Rate"];rows=monthlyStats().map(r=>[r.name,r.P,r.A,r.L,r.E,r.rate+"%"]);}
    const w=window.open("","_blank","width=900,height=650");
    if(!w)return;
    w.document.write(`<html><head><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;padding:24px;color:#222}.header{display:flex;align-items:center;gap:14px;border-bottom:4px solid #0038A8;padding-bottom:12px;margin-bottom:4px}.school{color:#0038A8;font-size:13px;font-weight:900;text-transform:uppercase}.sub{font-size:12px;color:#444;margin:2px 0}.meta{font-size:11px;color:#777;margin-bottom:14px;border-bottom:2px solid #FCD116;padding-bottom:6px}table{width:100%;border-collapse:collapse;font-size:12px}th{background:#0038A8;color:#fff;padding:8px 10px;text-align:left;font-weight:700}td{padding:6px 10px;border-bottom:1px solid #e0e0e0}tr:nth-child(even) td{background:#f7f9ff}.footer{margin-top:16px;font-size:10px;color:#999;display:flex;justify-content:space-between;border-top:1px solid #ddd;padding-top:8px}@media print{body{padding:12px}}</style></head><body>
    <div class="header"><div><div class="school">${SCHOOL_NAME}</div><div class="sub">${title}</div><div class="sub">${subtitle}</div><div class="sub" style="font-size:11px;color:#777">Teacher: ${tch.displayName}</div></div></div>
    <div class="meta">Generated: ${new Date().toLocaleString("en-PH")} &nbsp;|&nbsp; Attendance Tracker SY 2026–2027</div>
    <table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="footer"><span>${SCHOOL_NAME} · SY 2026–2027</span><span>Page 1</span></div></body></html>`);
    w.document.close(); w.focus(); setTimeout(()=>w.print(),500);
  }

  // Admin functions
  function adminSaveSection(key) {
    ud(d=>{ 
      const old=d.sections[key];
      d.sections[key]={ ...old, name:editSecForm.name||old.name };
      if(editSecForm.teacher.trim()) d.teachers[key].username=editSecForm.teacher.trim();
      if(editSecForm.password.trim()) d.teachers[key].password=editSecForm.password.trim();
    });
    setEditingSection(null);
  }
  function adminDeleteSection(key){ if(!window.confirm(`Delete section "${data.sections[key].name}" and ALL its data?`))return; ud(d=>{ delete d.sections[key]; delete d.teachers[key]; const newAtt={}; Object.keys(d.attendance).forEach(k=>{ if(!k.startsWith(key+"|")) newAtt[k]=d.attendance[k]; }); d.attendance=newAtt; }); }
  function adminDeleteStudent(secKey,stuId){ if(!window.confirm("Remove this student and all their attendance records?"))return; ud(d=>{ d.sections[secKey].students=d.sections[secKey].students.filter(s=>s.id!==stuId); const newAtt={}; Object.keys(d.attendance).forEach(k=>{ if(!k.endsWith("|"+stuId)) newAtt[k]=d.attendance[k]; }); d.attendance=newAtt; }); }
  function adminClearAttendance(secKey){ if(!window.confirm("Clear ALL attendance records for this section?"))return; ud(d=>{ const newAtt={}; Object.keys(d.attendance).forEach(k=>{ if(!k.startsWith(secKey+"|")) newAtt[k]=d.attendance[k]; }); d.attendance=newAtt; }); }
  function adminClearAll(){ if(!window.confirm("⚠️ CLEAR ALL ATTENDANCE DATA FOR ALL SECTIONS? This cannot be undone."))return; ud(d=>{ d.attendance={}; }); }
  function adminAddSection() {
    if(!newSecForm.label.trim()||!newSecForm.teacher.trim()||!newSecForm.password.trim()){alert("All fields required.");return;}
    const key=`${newSecForm.grade}|${newSecForm.label.trim()}`;
    if(data.sections[key]){alert("Section already exists.");return;}
    ud(d=>{
      d.sections[key]={ grade:newSecForm.grade,sectionLabel:newSecForm.label.trim(),name:`${newSecForm.grade} – ${newSecForm.label.trim()}`,subjects:[...DEFAULT_SUBJECTS],students:[] };
      d.teachers[key]={ username:newSecForm.teacher.trim(),password:newSecForm.password.trim(),displayName:newSecForm.teacher.trim() };
    });
    setNewSecForm({grade:GRADES[0],label:"",teacher:"",password:""});
  }
  function adminSaveCredentials() {
    if(!newAdminForm.username.trim()||!newAdminForm.password.trim()){alert("Both fields required.");return;}
    ud(d=>{ d.admin.username=newAdminForm.username.trim(); d.admin.password=newAdminForm.password.trim(); if(newAdminForm.displayName) d.admin.displayName=newAdminForm.displayName.trim(); });
    setEditAdminCreds(false); setNewAdminForm({username:"",password:"",displayName:""});
  }
  function adminResetTeacherPw(key,pw){ if(!pw.trim()||pw.length<4){alert("Min 4 characters.");return;} ud(d=>{ d.teachers[key].password=pw; }); }

  const schoolDay=isSchoolDay(selDate);
  const presCount=sec?.students.filter(s=>getS(s.id,selDate,selSubject)==="P").length||0;
  const absCount=sec?.students.filter(s=>getS(s.id,selDate,selSubject)==="A").length||0;
  const lateCount=sec?.students.filter(s=>getS(s.id,selDate,selSubject)==="L").length||0;

  const navItems=[{id:"attendance",label:"Attendance",icon:"📋"},{id:"students",label:"Students",icon:"👥"},{id:"subjects",label:"Subjects",icon:"📚"},{id:"reports",label:"Reports",icon:"📊"},{id:"section",label:"Settings",icon:"⚙️"}];

  // ======================== LOGIN SCREEN ========================
  if(!loggedIn) return (
    <div style={{minHeight:"100vh",background:`linear-gradient(160deg,${DEP.darkBlue} 0%,${DEP.blue} 60%,${DEP.midBlue} 100%)`,padding:"20px 14px",fontFamily:"'Segoe UI',Arial,sans-serif"}}>
      <div style={{textAlign:"center",marginBottom:20}}>
        <SchoolLogo size={80}/>
        <div style={{color:DEP.yellow,fontSize:11,fontWeight:700,letterSpacing:1,marginTop:10}}>REPUBLIC OF THE PHILIPPINES · DEPARTMENT OF EDUCATION</div>
        <div style={{color:"#fff",fontSize:15,fontWeight:900,lineHeight:1.3,marginTop:4,maxWidth:320,margin:"6px auto 0",textTransform:"uppercase",letterSpacing:0.5}}>{SCHOOL_NAME}</div>
        <div style={{color:DEP.yellow,fontSize:12,fontWeight:600,marginTop:4}}>ATTENDANCE TRACKER · SY 2026–2027</div>
      </div>
      <FlagStrip style={{maxWidth:300,margin:"0 auto 20px",borderRadius:4}}/>

      {!mode ? (
        <div style={{maxWidth:340,margin:"0 auto",display:"flex",flexDirection:"column",gap:14}}>
          <button onClick={()=>setMode("teacher")} style={{padding:"16px",background:DEP.white,border:`2px solid ${DEP.yellow}`,borderRadius:12,cursor:"pointer",display:"flex",alignItems:"center",gap:14,boxShadow:"0 4px 12px rgba(0,0,0,0.15)"}}>
            <span style={{fontSize:32}}>👨‍🏫</span>
            <div style={{textAlign:"left"}}>
              <div style={{fontWeight:700,fontSize:14,color:DEP.darkBlue}}>Teacher Login</div>
              <div style={{fontSize:12,color:DEP.darkGray}}>Access your class section</div>
            </div>
          </button>
          <button onClick={()=>setMode("admin")} style={{padding:"16px",background:DEP.darkBlue,border:`2px solid ${DEP.yellow}`,borderRadius:12,cursor:"pointer",display:"flex",alignItems:"center",gap:14,boxShadow:"0 4px 12px rgba(0,0,0,0.2)"}}>
            <span style={{fontSize:32}}>🛡️</span>
            <div style={{textAlign:"left"}}>
              <div style={{fontWeight:700,fontSize:14,color:DEP.yellow}}>Admin Login</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,0.7)"}}>Full system management access</div>
            </div>
          </button>
        </div>
      ) : mode==="teacher" ? (
        <div style={{maxWidth:360,margin:"0 auto",background:DEP.white,borderRadius:14,boxShadow:"0 8px 32px rgba(0,0,0,0.2)",overflow:"hidden"}}>
          <div style={{background:DEP.blue,padding:"14px 18px",display:"flex",alignItems:"center",gap:10}}>
            <SchoolLogo size={36}/>
            <div><div style={{color:DEP.yellow,fontSize:11,fontWeight:700,letterSpacing:0.8}}>TEACHER LOGIN</div><div style={{color:"rgba(255,255,255,0.8)",fontSize:11}}>Enter your section credentials</div></div>
          </div>
          <FlagStrip/>
          <div style={{padding:"18px"}}>
            <div style={{marginBottom:10}}>
              <label style={{fontSize:11,fontWeight:700,color:DEP.darkGray,letterSpacing:0.5,display:"block",marginBottom:4}}>GRADE LEVEL & SECTION</label>
              <div style={{display:"flex",gap:7}}>
                <select value={loginForm.grade} onChange={e=>setLoginForm(p=>({...p,grade:e.target.value}))} style={{...inputStyle,flex:2}}>
                  {GRADES.map(g=><option key={g}>{g}</option>)}
                </select>
                <select value={loginForm.section} onChange={e=>setLoginForm(p=>({...p,section:e.target.value}))} style={{...inputStyle,flex:1}}>
                  {[...new Set(Object.keys(data.sections).filter(k=>k.startsWith(loginForm.grade+"|")).map(k=>k.split("|")[1]))].map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div style={{marginBottom:10}}>
              <label style={{fontSize:11,fontWeight:700,color:DEP.darkGray,letterSpacing:0.5,display:"block",marginBottom:4}}>USERNAME</label>
              <input style={inputStyle} value={loginForm.user} onChange={e=>setLoginForm(p=>({...p,user:e.target.value}))} placeholder="Enter username" autoComplete="username"/>
            </div>
            <div style={{marginBottom:14}}>
              <label style={{fontSize:11,fontWeight:700,color:DEP.darkGray,letterSpacing:0.5,display:"block",marginBottom:4}}>PASSWORD</label>
              <input style={inputStyle} type="password" value={loginForm.pass} onChange={e=>setLoginForm(p=>({...p,pass:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&doTeacherLogin()} placeholder="Enter password" autoComplete="current-password"/>
            </div>
            {loginErr&&<div style={{background:"#fdecea",color:DEP.red,padding:"8px 12px",borderRadius:7,fontSize:12,marginBottom:12}}>⚠️ {loginErr}</div>}
            <button onClick={doTeacherLogin} style={{width:"100%",padding:"11px",background:DEP.blue,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:700,cursor:"pointer"}}>LOG IN →</button>
            <div style={{marginTop:10,padding:"8px 10px",background:DEP.lightBlue,borderRadius:7,fontSize:11,color:DEP.darkGray}}>
              <b>Demo:</b> Grade 7 – Section A · <code>teacher_grade7_a</code> / <code>deped123</code>
            </div>
            <button onClick={()=>{setMode(null);setLoginErr("");}} style={{marginTop:10,width:"100%",background:"none",border:`1px solid ${DEP.border}`,borderRadius:8,padding:"8px",fontSize:12,color:DEP.darkGray,cursor:"pointer"}}>← Back</button>
          </div>
        </div>
      ) : (
        <div style={{maxWidth:360,margin:"0 auto",background:DEP.white,borderRadius:14,boxShadow:"0 8px 32px rgba(0,0,0,0.2)",overflow:"hidden"}}>
          <div style={{background:DEP.darkBlue,padding:"14px 18px",display:"flex",alignItems:"center",gap:10}}>
            <SchoolLogo size={36}/>
            <div><div style={{color:DEP.yellow,fontSize:11,fontWeight:700,letterSpacing:0.8}}>ADMIN LOGIN</div><div style={{color:"rgba(255,255,255,0.7)",fontSize:11}}>Full system access</div></div>
          </div>
          <FlagStrip/>
          <div style={{padding:"18px"}}>
            <div style={{marginBottom:10}}>
              <label style={{fontSize:11,fontWeight:700,color:DEP.darkGray,letterSpacing:0.5,display:"block",marginBottom:4}}>ADMIN USERNAME</label>
              <input style={inputStyle} value={adminForm.user} onChange={e=>setAdminForm(p=>({...p,user:e.target.value}))} placeholder="Admin username" autoComplete="username"/>
            </div>
            <div style={{marginBottom:14}}>
              <label style={{fontSize:11,fontWeight:700,color:DEP.darkGray,letterSpacing:0.5,display:"block",marginBottom:4}}>ADMIN PASSWORD</label>
              <input style={inputStyle} type="password" value={adminForm.pass} onChange={e=>setAdminForm(p=>({...p,pass:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&doAdminLogin()} placeholder="Admin password"/>
            </div>
            {adminErr&&<div style={{background:"#fdecea",color:DEP.red,padding:"8px 12px",borderRadius:7,fontSize:12,marginBottom:12}}>⚠️ {adminErr}</div>}
            <button onClick={doAdminLogin} style={{width:"100%",padding:"11px",background:DEP.darkBlue,color:DEP.yellow,border:"none",borderRadius:8,fontSize:14,fontWeight:700,cursor:"pointer"}}>ADMIN LOGIN →</button>
            <div style={{marginTop:10,padding:"8px 10px",background:"#fff8e1",borderRadius:7,fontSize:11,color:DEP.darkGray,border:`1px solid ${DEP.yellow}88`}}>
              <b>Default:</b> Username: <code>admin</code> · Password: <code>admin2026</code>
            </div>
            <button onClick={()=>{setMode(null);setAdminErr("");}} style={{marginTop:10,width:"100%",background:"none",border:`1px solid ${DEP.border}`,borderRadius:8,padding:"8px",fontSize:12,color:DEP.darkGray,cursor:"pointer"}}>← Back</button>
          </div>
        </div>
      )}
      <div style={{textAlign:"center",marginTop:18,color:"rgba(255,255,255,0.4)",fontSize:10}}>{SCHOOL_NAME} · Attendance Tracker SY 2026–2027</div>
    </div>
  );

  // FIX #3: Admin panel moved BEFORE any return, so it is now reachable
  if(loggedIn==="admin") {
    const allSections=Object.keys(data.sections);
    const adminNavItems=[{id:"sections",label:"Sections",icon:"🏫"},{id:"students",label:"Students",icon:"👥"},{id:"attendance",label:"Attendance Data",icon:"📋"},{id:"account",label:"Admin Account",icon:"🛡️"}];
    return (
      <div style={{fontFamily:"'Segoe UI',Arial,sans-serif",background:DEP.gray,minHeight:"100vh"}}>
        <div style={{background:`linear-gradient(to right,${DEP.darkBlue},#1a1a4a)`,padding:"10px 14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <SchoolLogo size={36}/>
            <div>
              <div style={{color:DEP.yellow,fontSize:10,fontWeight:700,letterSpacing:0.8}}>ADMIN PANEL — {SCHOOL_SHORT}</div>
              <div style={{color:"#fff",fontSize:12,fontWeight:600}}>{data.admin.displayName}</div>
            </div>
          </div>
          <button onClick={logout} style={{background:"rgba(255,255,255,0.12)",border:"none",borderRadius:7,padding:"6px 12px",cursor:"pointer",color:"#fff",fontSize:12,fontWeight:600}}>Log out</button>
        </div>
        <FlagStrip/>
        <div style={{background:"#fff8e1",borderBottom:`1px solid ${DEP.yellow}`,padding:"6px 14px",fontSize:11,color:DEP.brown,fontWeight:600}}>
          🛡️ You are logged in as <b>Administrator</b>. You have full access to all sections, students, and data.
        </div>
        <div style={{background:DEP.white,borderBottom:`1px solid ${DEP.border}`,padding:"0 12px",display:"flex",gap:2,overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
          {adminNavItems.map(n=>(
            <button key={n.id} onClick={()=>setAdminTab(n.id)} style={{padding:"10px 12px",fontSize:12,fontWeight:adminTab===n.id?700:400,whiteSpace:"nowrap",background:"transparent",border:"none",cursor:"pointer",borderBottom:`3px solid ${adminTab===n.id?DEP.darkBlue:"transparent"}`,color:adminTab===n.id?DEP.darkBlue:DEP.darkGray,display:"flex",alignItems:"center",gap:5}}>
              {n.icon} {n.label}
            </button>
          ))}
        </div>

        <div style={{padding:"12px"}}>
          {adminTab==="sections"&&(
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{...card}}>
                <div style={{fontWeight:700,fontSize:14,color:DEP.darkBlue,marginBottom:12}}>➕ Add New Section</div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  <select value={newSecForm.grade} onChange={e=>setNewSecForm(p=>({...p,grade:e.target.value}))} style={inputStyle}>
                    {GRADES.map(g=><option key={g}>{g}</option>)}
                  </select>
                  <input placeholder="Section label (e.g. Rizal, A, B)" value={newSecForm.label} onChange={e=>setNewSecForm(p=>({...p,label:e.target.value}))} style={inputStyle}/>
                  <input placeholder="Teacher username" value={newSecForm.teacher} onChange={e=>setNewSecForm(p=>({...p,teacher:e.target.value}))} style={inputStyle}/>
                  <input type="password" placeholder="Teacher password" value={newSecForm.password} onChange={e=>setNewSecForm(p=>({...p,password:e.target.value}))} style={inputStyle}/>
                  <button onClick={adminAddSection} style={{padding:"10px",background:DEP.blue,color:"#fff",border:"none",borderRadius:8,fontSize:13,fontWeight:700,cursor:"pointer"}}>+ Add Section</button>
                </div>
              </div>
              <div style={{...card,padding:0,overflow:"hidden"}}>
                <div style={{background:DEP.darkBlue,padding:"10px 14px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <span style={{color:"#fff",fontWeight:700,fontSize:13}}>🏫 All Sections ({allSections.length})</span>
                </div>
                {allSections.map((key,i)=>{
                  const s=data.sections[key],t=data.teachers[key];
                  const isEditing=editingSection===key;
                  return (
                    <div key={key} style={{borderBottom:`1px solid ${DEP.border}`,background:i%2===0?DEP.white:DEP.gray}}>
                      <div style={{display:"flex",alignItems:"center",padding:"10px 14px",gap:8}}>
                        <div style={{flex:1}}>
                          <div style={{fontWeight:700,fontSize:13,color:DEP.blue}}>{s.name}</div>
                          <div style={{fontSize:11,color:DEP.darkGray}}>👤 {t.username} · {s.students.length} students</div>
                        </div>
                        <button onClick={()=>{setEditingSection(isEditing?null:key);setEditSecForm({name:s.name,teacher:t.username,password:"",displayName:t.displayName});}} style={{background:DEP.lightBlue,color:DEP.blue,border:`1px solid ${DEP.blue}33`,borderRadius:7,padding:"5px 10px",cursor:"pointer",fontSize:12,fontWeight:600}}>
                          {isEditing?"▲ Close":"✏️ Edit"}
                        </button>
                        <button onClick={()=>adminDeleteSection(key)} style={{background:"#fdecea",color:DEP.red,border:`1px solid ${DEP.red}33`,borderRadius:7,padding:"5px 10px",cursor:"pointer",fontSize:12,fontWeight:600}}>🗑 Delete</button>
                      </div>
                      {isEditing&&(
                        <div style={{padding:"12px 14px",background:"#fffde7",borderTop:`1px solid ${DEP.yellow}88`}}>
                          <div style={{fontWeight:700,fontSize:12,color:DEP.brown,marginBottom:8}}>EDIT SECTION</div>
                          <div style={{display:"flex",flexDirection:"column",gap:7}}>
                            <div><label style={{fontSize:11,fontWeight:600,color:DEP.darkGray,display:"block",marginBottom:3}}>SECTION DISPLAY NAME</label>
                              <input value={editSecForm.name} onChange={e=>setEditSecForm(p=>({...p,name:e.target.value}))} style={inputStyle}/></div>
                            <div><label style={{fontSize:11,fontWeight:600,color:DEP.darkGray,display:"block",marginBottom:3}}>TEACHER USERNAME</label>
                              <input value={editSecForm.teacher} onChange={e=>setEditSecForm(p=>({...p,teacher:e.target.value}))} style={inputStyle}/></div>
                            <div><label style={{fontSize:11,fontWeight:600,color:DEP.darkGray,display:"block",marginBottom:3}}>NEW TEACHER PASSWORD (leave blank to keep)</label>
                              <input type="password" placeholder="New password" value={editSecForm.password} onChange={e=>setEditSecForm(p=>({...p,password:e.target.value}))} style={inputStyle}/></div>
                            <div style={{display:"flex",gap:7}}>
                              <button onClick={()=>adminSaveSection(key)} style={{flex:1,padding:"9px",background:DEP.blue,color:"#fff",border:"none",borderRadius:7,fontSize:13,fontWeight:700,cursor:"pointer"}}>💾 Save Changes</button>
                              <button onClick={()=>setEditingSection(null)} style={{flex:1,padding:"9px",background:"transparent",border:`1px solid ${DEP.border}`,borderRadius:7,fontSize:13,cursor:"pointer"}}>Cancel</button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {adminTab==="students"&&(
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {allSections.map(key=>{
                const s=data.sections[key];
                return (
                  <div key={key} style={{...card,padding:0,overflow:"hidden"}}>
                    <div style={{background:DEP.blue,padding:"9px 14px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <span style={{color:"#fff",fontWeight:700,fontSize:13}}>{s.name}</span>
                      <span style={{color:DEP.yellow,fontSize:11,fontWeight:600}}>{s.students.length} students</span>
                    </div>
                    {s.students.length===0&&<div style={{padding:"14px",textAlign:"center",color:DEP.darkGray,fontSize:12}}>No students enrolled.</div>}
                    {s.students.map((st,i)=>(
                      <div key={st.id} style={{display:"flex",alignItems:"center",padding:"8px 14px",gap:10,background:i%2===0?DEP.white:DEP.gray,borderBottom:`1px solid ${DEP.border}`}}>
                        <div style={{width:28,height:28,borderRadius:"50%",background:DEP.blue,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700,flexShrink:0}}>
                          {st.name.split(",")[0].slice(0,2).toUpperCase()}
                        </div>
                        <div style={{flex:1,fontSize:13,fontWeight:500}}>{st.name}</div>
                        <div style={{fontSize:11,color:DEP.darkGray}}>#{st.id}</div>
                        <button onClick={()=>adminDeleteStudent(key,st.id)} style={{background:"#fdecea",color:DEP.red,border:`1px solid ${DEP.red}33`,borderRadius:7,padding:"4px 9px",cursor:"pointer",fontSize:11,fontWeight:600}}>🗑 Remove</button>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}

          {adminTab==="attendance"&&(
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{...card,background:"#fdecea",border:`1px solid ${DEP.red}44`}}>
                <div style={{fontWeight:700,fontSize:14,color:DEP.red,marginBottom:6}}>⚠️ Danger Zone</div>
                <div style={{fontSize:12,color:DEP.darkGray,marginBottom:10}}>These actions will permanently delete attendance records and cannot be undone.</div>
                <button onClick={adminClearAll} style={{padding:"10px 16px",background:DEP.red,color:"#fff",border:"none",borderRadius:8,fontSize:13,fontWeight:700,cursor:"pointer"}}>
                  🗑 Clear ALL Attendance Data (All Sections)
                </button>
              </div>
              <div style={{...card,padding:0,overflow:"hidden"}}>
                <div style={{background:DEP.darkBlue,padding:"10px 14px"}}>
                  <span style={{color:"#fff",fontWeight:700,fontSize:13}}>📋 Attendance Records per Section</span>
                </div>
                {allSections.map((key,i)=>{
                  const s=data.sections[key];
                  const recCount=Object.keys(data.attendance).filter(k=>k.startsWith(key+"|")).length;
                  return (
                    <div key={key} style={{display:"flex",alignItems:"center",padding:"10px 14px",gap:10,background:i%2===0?DEP.white:DEP.gray,borderBottom:`1px solid ${DEP.border}`}}>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:600,fontSize:13,color:DEP.blue}}>{s.name}</div>
                        <div style={{fontSize:11,color:DEP.darkGray}}>{recCount} attendance entries</div>
                      </div>
                      <button onClick={()=>adminClearAttendance(key)} style={{background:"#fff3e0",color:DEP.red,border:`1px solid ${DEP.red}44`,borderRadius:7,padding:"5px 10px",cursor:"pointer",fontSize:11,fontWeight:600}}>🗑 Clear</button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {adminTab==="account"&&(
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{...card}}>
                <div style={{fontWeight:700,fontSize:14,color:DEP.darkBlue,marginBottom:10}}>🛡️ Admin Account Settings</div>
                <div style={{fontSize:13,color:DEP.darkGray,marginBottom:4}}>Current username: <b style={{color:DEP.darkBlue}}>{data.admin.username}</b></div>
                <div style={{fontSize:12,color:DEP.darkGray,marginBottom:12}}>Display name: <b>{data.admin.displayName}</b></div>
                {!editAdminCreds ? (
                  <button onClick={()=>{setEditAdminCreds(true);setNewAdminForm({username:data.admin.username,password:"",displayName:data.admin.displayName});}} style={{padding:"9px 16px",background:DEP.darkBlue,color:DEP.yellow,border:"none",borderRadius:8,fontSize:13,fontWeight:700,cursor:"pointer"}}>✏️ Edit Admin Credentials</button>
                ) : (
                  <div style={{display:"flex",flexDirection:"column",gap:8}}>
                    <div><label style={{fontSize:11,fontWeight:600,color:DEP.darkGray,display:"block",marginBottom:3}}>DISPLAY NAME</label>
                      <input value={newAdminForm.displayName||data.admin.displayName} onChange={e=>setNewAdminForm(p=>({...p,displayName:e.target.value}))} style={inputStyle}/></div>
                    <div><label style={{fontSize:11,fontWeight:600,color:DEP.darkGray,display:"block",marginBottom:3}}>NEW USERNAME</label>
                      <input value={newAdminForm.username} onChange={e=>setNewAdminForm(p=>({...p,username:e.target.value}))} style={inputStyle}/></div>
                    <div><label style={{fontSize:11,fontWeight:600,color:DEP.darkGray,display:"block",marginBottom:3}}>NEW PASSWORD</label>
                      <input type="password" value={newAdminForm.password} onChange={e=>setNewAdminForm(p=>({...p,password:e.target.value}))} placeholder="New password" style={inputStyle}/></div>
                    <div style={{display:"flex",gap:7}}>
                      <button onClick={adminSaveCredentials} style={{flex:1,padding:"9px",background:DEP.darkBlue,color:"#fff",border:"none",borderRadius:7,fontSize:13,fontWeight:700,cursor:"pointer"}}>💾 Save</button>
                      <button onClick={()=>setEditAdminCreds(false)} style={{flex:1,padding:"9px",background:"transparent",border:`1px solid ${DEP.border}`,borderRadius:7,fontSize:13,cursor:"pointer"}}>Cancel</button>
                    </div>
                  </div>
                )}
              </div>
              <div style={{...card}}>
                <div style={{fontWeight:700,fontSize:14,color:DEP.darkBlue,marginBottom:10}}>🔑 Reset Teacher Passwords</div>
                <div style={{fontSize:12,color:DEP.darkGray,marginBottom:12}}>As admin, you can reset any teacher's password.</div>
                <div style={{display:"flex",flexDirection:"column",gap:8,maxHeight:300,overflowY:"auto"}}>
                  {/* FIX #1 APPLIED HERE: using ResetPwRow component instead of useState inside .map() */}
                  {allSections.map(key=>(
                    <ResetPwRow
                      key={key}
                      secKey={key}
                      secName={data.sections[key].name}
                      username={data.teachers[key].username}
                      onReset={adminResetTeacherPw}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        <div style={{textAlign:"center",padding:"12px",marginTop:8,borderTop:`1px solid ${DEP.border}`,background:DEP.white}}>
          <FlagStrip style={{maxWidth:100,margin:"0 auto 6px",borderRadius:3}}/>
          <div style={{fontSize:10,color:DEP.darkGray}}>{SCHOOL_NAME} · Admin Panel · SY 2026–2027</div>
        </div>
      </div>
    );
  }

  // ======================== TEACHER MAIN APP ========================
  return (
    <div style={{fontFamily:"'Segoe UI',Arial,sans-serif",background:DEP.gray,minHeight:"100vh"}}>
      <div style={{background:`linear-gradient(to right,${DEP.darkBlue},${DEP.blue})`,padding:"9px 14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <SchoolLogo size={36}/>
          <div>
            <div style={{color:DEP.yellow,fontSize:9,fontWeight:700,letterSpacing:0.8,lineHeight:1.2}}>MCPBAHS · DEPT. OF EDUCATION</div>
            <div style={{color:"#fff",fontSize:12,fontWeight:700,lineHeight:1.2}}>{sec.name}</div>
          </div>
        </div>
        <div style={{display:"flex",gap:5,alignItems:"center"}}>
          <button onClick={()=>setShowPw(v=>!v)} title="Change Password" style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:6,padding:"6px 8px",cursor:"pointer",color:"#fff",fontSize:13}}>🔒</button>
          <button onClick={logout} style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:6,padding:"6px 10px",cursor:"pointer",color:"#fff",fontSize:11,fontWeight:600}}>Log out</button>
        </div>
      </div>
      <FlagStrip/>

      <div style={{background:DEP.white,borderBottom:`1px solid ${DEP.border}`,padding:"5px 14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}>
        <div style={{fontSize:11,color:DEP.darkGray}}>👨‍🏫 <b>{tch.displayName}</b> · {new Date().toLocaleDateString("en-PH",{weekday:"short",month:"short",day:"numeric",year:"numeric"})}</div>
        <button onClick={doSave} style={{display:"flex",alignItems:"center",gap:4,padding:"4px 10px",background:saved?"#e8f5e9":DEP.lightBlue,border:`1px solid ${saved?"#4caf50":DEP.border}`,borderRadius:7,cursor:"pointer",fontSize:11,color:saved?"#1a7a1a":DEP.blue,fontWeight:600}}>
          {saved?"✓ Saved":"💾 Save"}
        </button>
      </div>

      {showPw&&(
        <div style={{background:"#fff8e1",border:`1px solid ${DEP.yellow}`,margin:"10px 12px",borderRadius:10,padding:"14px"}}>
          <div style={{fontWeight:700,color:DEP.darkBlue,marginBottom:10,fontSize:13}}>🔑 Change Password</div>
          <div style={{display:"flex",flexDirection:"column",gap:7}}>
            <input type="password" placeholder="Current password" value={pwForm.old} onChange={e=>setPwForm(p=>({...p,old:e.target.value}))} style={inputStyle}/>
            <input type="password" placeholder="New password" value={pwForm.n1} onChange={e=>setPwForm(p=>({...p,n1:e.target.value}))} style={inputStyle}/>
            <input type="password" placeholder="Confirm new password" value={pwForm.n2} onChange={e=>setPwForm(p=>({...p,n2:e.target.value}))} style={inputStyle}/>
            {pwMsg&&<div style={{fontSize:12,color:pwMsg.includes("✓")?"#1a7a1a":DEP.red,fontWeight:500}}>{pwMsg}</div>}
            <div style={{display:"flex",gap:7}}>
              <button onClick={changePw} style={{flex:1,padding:"8px",background:DEP.blue,color:"#fff",border:"none",borderRadius:7,fontSize:13,fontWeight:600,cursor:"pointer"}}>Save</button>
              <button onClick={()=>{setShowPw(false);setPwMsg("");setPwForm({old:"",n1:"",n2:""});}} style={{flex:1,padding:"8px",background:"transparent",border:`1px solid ${DEP.border}`,borderRadius:7,fontSize:13,cursor:"pointer"}}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div style={{background:DEP.white,borderBottom:`1px solid ${DEP.border}`,padding:"0 12px",display:"flex",gap:2,overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
        {navItems.map(n=>(
          <button key={n.id} onClick={()=>setView(n.id)} style={{padding:"9px 11px",fontSize:12,fontWeight:view===n.id?700:400,whiteSpace:"nowrap",background:"transparent",border:"none",cursor:"pointer",borderBottom:`3px solid ${view===n.id?DEP.blue:"transparent"}`,color:view===n.id?DEP.blue:DEP.darkGray,display:"flex",alignItems:"center",gap:4}}>
            {n.icon} {n.label}
          </button>
        ))}
      </div>

      <div style={{padding:"12px"}}>

        {view==="attendance"&&(
          <div>
            <div style={{...card,padding:"10px 12px",marginBottom:10,display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
              <span style={{fontSize:12,fontWeight:700,color:DEP.blue}}>📅 Date:</span>
              <input type="date" value={selDate} onChange={e=>setSelDate(e.target.value)} min="2026-06-01" max="2027-03-31" style={{fontSize:13,padding:"6px 9px",border:`1.5px solid ${DEP.border}`,borderRadius:7,outline:"none"}}/>
              <span style={{fontSize:12,color:DEP.darkGray,flex:1}}>{fmtDate(selDate)}</span>
              {!schoolDay&&<span style={{background:"#fff3e0",color:DEP.red,padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:700}}>{HOLIDAYS.has(selDate)?"🏖 Holiday":"🚫 No Classes"}</span>}
            </div>
            {!schoolDay ? (
              <div style={{...card,textAlign:"center",padding:"28px",color:DEP.darkGray}}>
                <div style={{fontSize:34,marginBottom:8}}>🗓️</div>
                <div style={{fontWeight:600,color:DEP.blue}}>No classes on this date</div>
              </div>
            ) : (
              <>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7,marginBottom:10}}>
                  {[{l:"Total",v:sec.students.length,c:DEP.blue,bg:DEP.lightBlue,i:"👥"},{l:"Present",v:presCount,c:SC.P,bg:SB.P,i:"✅"},{l:"Absent",v:absCount,c:SC.A,bg:SB.A,i:"❌"},{l:"Late",v:lateCount,c:SC.L,bg:SB.L,i:"⏰"}].map(s=>(
                    <div key={s.l} style={{background:s.bg,border:`1px solid ${s.c}22`,borderRadius:9,padding:"9px 6px",textAlign:"center"}}>
                      <div style={{fontSize:15,marginBottom:1}}>{s.i}</div>
                      <div style={{fontSize:19,fontWeight:700,color:s.c}}>{s.v}</div>
                      <div style={{fontSize:9,color:s.c,fontWeight:700}}>{s.l.toUpperCase()}</div>
                    </div>
                  ))}
                </div>
                <div style={{...card,padding:"9px 11px",marginBottom:10}}>
                  <div style={{fontSize:10,fontWeight:700,color:DEP.darkGray,letterSpacing:0.5,marginBottom:7}}>SELECT SUBJECT</div>
                  <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                    {subjects.map((s,i)=>(
                      <button key={i} onClick={()=>setSelSubject(i)} style={{padding:"5px 11px",fontSize:12,cursor:"pointer",fontWeight:selSubject===i?700:400,background:selSubject===i?DEP.blue:"transparent",color:selSubject===i?"#fff":DEP.darkGray,border:`1.5px solid ${selSubject===i?DEP.blue:DEP.border}`,borderRadius:20}}>{s}</button>
                    ))}
                  </div>
                </div>
                <div style={{...card,padding:"9px 11px",marginBottom:10,display:"flex",alignItems:"center",gap:7,flexWrap:"wrap"}}>
                  <span style={{fontSize:10,fontWeight:700,color:DEP.darkGray,letterSpacing:0.5}}>MARK ALL:</span>
                  {Object.entries(STATUS).map(([k,v])=>(
                    <button key={k} onClick={()=>markAll(selSubject,k)} style={{padding:"4px 11px",fontSize:12,fontWeight:600,background:SB[k],color:SC[k],border:`1.5px solid ${SC[k]}55`,borderRadius:20,cursor:"pointer"}}>{v}</button>
                  ))}
                </div>
                <div style={{...card,padding:0,overflow:"hidden"}}>
                  <div style={{background:DEP.blue,padding:"9px 13px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <span style={{color:"#fff",fontWeight:700,fontSize:13}}>📋 {subjects[selSubject]}</span>
                    <span style={{color:DEP.yellow,fontSize:11,fontWeight:600}}>{sec.students.length} students</span>
                  </div>
                  {sec.students.length===0&&<div style={{padding:"20px",textAlign:"center",color:DEP.darkGray,fontSize:13}}>No students. Add in Students tab.</div>}
                  {sec.students.map((st,idx)=>{
                    const cur=getS(st.id,selDate,selSubject);
                    return (
                      <div key={st.id} style={{display:"flex",alignItems:"center",padding:"8px 11px",gap:9,background:idx%2===0?DEP.white:DEP.gray,borderBottom:`1px solid ${DEP.border}`,borderLeft:`4px solid ${cur?SC[cur]:"transparent"}`}}>
                        <div style={{width:28,height:28,borderRadius:"50%",background:DEP.blue,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700,flexShrink:0}}>{st.name.split(",")[0].slice(0,2).toUpperCase()}</div>
                        <div style={{flex:1}}>
                          <div style={{fontSize:13,fontWeight:500}}>{st.name}</div>
                          {cur&&<SmBadge s={cur}/>}
                        </div>
                        <div style={{display:"flex",gap:3}}>
                          {Object.entries(STATUS).map(([k])=>(
                            <button key={k} onClick={()=>setS(st.id,selDate,selSubject,k)} style={{width:32,height:28,fontSize:11,fontWeight:700,cursor:"pointer",background:cur===k?SC[k]:DEP.white,color:cur===k?"#fff":DEP.darkGray,border:`1.5px solid ${cur===k?SC[k]:DEP.border}`,borderRadius:6}}>{k}</button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {view==="students"&&(
          <div>
            <div style={{...card,padding:0,overflow:"hidden"}}>
              <div style={{background:DEP.blue,padding:"9px 13px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <span style={{color:"#fff",fontWeight:700,fontSize:13}}>👥 {sec.name} — Roster</span>
                <button onClick={()=>setAddStu(true)} style={{background:DEP.yellow,border:"none",borderRadius:7,padding:"5px 11px",cursor:"pointer",fontSize:12,fontWeight:700,color:DEP.darkBlue}}>+ Add</button>
              </div>
              {addStu&&(
                <div style={{padding:"11px 13px",background:"#fff8e1",borderBottom:`1px solid ${DEP.border}`,display:"flex",gap:7}}>
                  <input placeholder="Last Name, First Name" value={newStu} onChange={e=>setNewStu(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addStudent()} style={{...inputStyle,flex:1}}/>
                  <button onClick={addStudent} style={{padding:"7px 12px",background:DEP.blue,color:"#fff",border:"none",borderRadius:7,fontSize:13,fontWeight:600,cursor:"pointer"}}>Add</button>
                  <button onClick={()=>setAddStu(false)} style={{padding:"7px 10px",background:"transparent",border:`1px solid ${DEP.border}`,borderRadius:7,fontSize:13,cursor:"pointer"}}>✕</button>
                </div>
              )}
              {sec.students.length===0&&<div style={{padding:"20px",textAlign:"center",color:DEP.darkGray,fontSize:13}}>No students enrolled yet.</div>}
              {sec.students.map((st,idx)=>(
                <div key={st.id} style={{display:"flex",alignItems:"center",padding:"9px 13px",gap:9,background:idx%2===0?DEP.white:DEP.gray,borderBottom:`1px solid ${DEP.border}`}}>
                  <div style={{width:30,height:30,borderRadius:"50%",background:DEP.blue,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700,flexShrink:0}}>{st.name.split(",")[0].slice(0,2).toUpperCase()}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500}}>{st.name}</div>
                    <div style={{fontSize:11,color:DEP.darkGray}}>Student #{st.id}</div>
                  </div>
                  <button onClick={()=>removeStudent(st.id)} style={{background:"#fdecea",color:DEP.red,border:`1px solid ${DEP.red}33`,borderRadius:7,padding:"4px 9px",cursor:"pointer",fontSize:11}}>🗑</button>
                </div>
              ))}
              <div style={{padding:"7px 13px",background:DEP.lightBlue,fontSize:11,color:DEP.blue,fontWeight:600}}>Total: {sec.students.length} students</div>
            </div>
          </div>
        )}

        {view==="subjects"&&(
          <div style={{...card}}>
            <div style={{fontWeight:700,fontSize:14,color:DEP.blue,marginBottom:3}}>📚 Manage Subjects</div>
            <div style={{fontSize:12,color:DEP.darkGray,marginBottom:12}}>Edit subject names for {sec.name}.</div>
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              {subjects.map((s,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:9}}>
                  <div style={{width:26,height:26,borderRadius:7,background:DEP.blue,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"#fff",flexShrink:0}}>{i+1}</div>
                  <input value={s} onChange={e=>updateSubject(i,e.target.value)} style={{...inputStyle}}/>
                </div>
              ))}
            </div>
          </div>
        )}

        {view==="section"&&(
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <div style={{...card}}>
              <div style={{fontWeight:700,fontSize:13,color:DEP.blue,marginBottom:8}}>🏫 Section Info</div>
              <div style={{fontSize:13,fontWeight:600,color:DEP.darkBlue,marginBottom:8}}>{sec.name}</div>
              <div style={{fontSize:12,color:DEP.darkGray,display:"flex",flexDirection:"column",gap:3}}>
                <div>Grade Level: <b>{sec.grade}</b></div>
                <div>Section: <b>{sec.sectionLabel}</b></div>
                <div>Students enrolled: <b>{sec.students.length}</b></div>
              </div>
            </div>
            <div style={{...card}}>
              <div style={{fontWeight:700,fontSize:13,color:DEP.blue,marginBottom:6}}>🔑 Credentials</div>
              <div style={{fontSize:12,color:DEP.darkGray}}>Username: <b style={{color:DEP.darkBlue}}>{tch.username}</b></div>
              <div style={{fontSize:12,color:DEP.darkGray,marginTop:4}}>To change your password, use the 🔒 icon at the top.</div>
            </div>
          </div>
        )}

        {view==="reports"&&(
          <div>
            <div style={{...card,padding:"10px 12px",marginBottom:10,display:"flex",alignItems:"center",gap:7,flexWrap:"wrap"}}>
              <div style={{display:"flex",gap:4}}>
                {["daily","weekly","monthly"].map(r=>(
                  <button key={r} onClick={()=>setReportType(r)} style={{padding:"6px 12px",fontSize:12,fontWeight:reportType===r?700:400,background:reportType===r?DEP.blue:"transparent",color:reportType===r?"#fff":DEP.darkGray,border:`1.5px solid ${reportType===r?DEP.blue:DEP.border}`,borderRadius:20,cursor:"pointer",textTransform:"capitalize"}}>{r}</button>
                ))}
              </div>
              <input type="date" value={selDate} onChange={e=>setSelDate(e.target.value)} min="2026-06-01" max="2027-03-31" style={{fontSize:12,padding:"5px 8px",border:`1.5px solid ${DEP.border}`,borderRadius:7,outline:"none"}}/>
              <div style={{display:"flex",gap:5,marginLeft:"auto"}}>
                <button onClick={exportCSV} style={{display:"flex",alignItems:"center",gap:4,padding:"6px 11px",background:"#e8f5e9",color:SC.P,border:`1px solid ${SC.P}44`,borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:600}}>📄 CSV</button>
                <button onClick={doPrint} style={{display:"flex",alignItems:"center",gap:4,padding:"6px 11px",background:DEP.lightBlue,color:DEP.blue,border:`1px solid ${DEP.blue}44`,borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:600}}>🖨 Print/PDF</button>
              </div>
            </div>

            {reportType==="daily"&&(()=>{
              const stats=dailyStats();
              return (
                <div style={{...card,padding:0,overflow:"hidden"}}>
                  <div style={{background:DEP.blue,padding:"9px 13px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:5}}>
                    <span style={{color:"#fff",fontWeight:700,fontSize:13}}>📋 Daily Report</span>
                    <span style={{color:DEP.yellow,fontSize:11}}>{fmtDate(selDate)}</span>
                  </div>
                  {!schoolDay?<div style={{padding:"16px",textAlign:"center",color:DEP.darkGray,fontSize:13}}>Not a school day.</div>:(
                    <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
                      <table style={{borderCollapse:"collapse",fontSize:12,width:"100%",minWidth:500}}>
                        <thead><tr style={{background:DEP.lightBlue}}>
                          <th style={{padding:"8px 10px",textAlign:"left",fontWeight:700,color:DEP.blue,borderBottom:`2px solid ${DEP.blue}`,whiteSpace:"nowrap",minWidth:120}}>Student</th>
                          {subjects.map((s,i)=><th key={i} style={{padding:"8px 7px",textAlign:"center",fontWeight:700,color:DEP.blue,borderBottom:`2px solid ${DEP.blue}`,whiteSpace:"nowrap",minWidth:65}}>{s}</th>)}
                        </tr></thead>
                        <tbody>{stats.map((r,i)=>(
                          <tr key={i} style={{background:i%2===0?DEP.white:DEP.gray}}>
                            <td style={{padding:"6px 10px",borderBottom:`1px solid ${DEP.border}`,fontWeight:500,whiteSpace:"nowrap"}}>{r.name}</td>
                            {r.subs.map((s,j)=><td key={j} style={{padding:"6px 7px",textAlign:"center",borderBottom:`1px solid ${DEP.border}`}}>
                              {s!=="—"?<span style={{background:SB[s],color:SC[s],padding:"2px 7px",borderRadius:20,fontSize:11,fontWeight:700}}>{s}</span>:<span style={{color:DEP.border}}>—</span>}
                            </td>)}
                          </tr>
                        ))}</tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })()}

            {(reportType==="weekly"||reportType==="monthly")&&(()=>{
              const isW=reportType==="weekly";
              const stats=isW?weeklyStats():monthlyStats();
              const avg=stats.length?Math.round(stats.reduce((a,s)=>a+s.rate,0)/stats.length):0;
              const wd=weekDates(selDate);
              const subtitle=isW?`${fmtShort(wd[0])} – ${fmtShort(wd[4])}`:new Date(selDate+"T00:00:00").toLocaleDateString("en-PH",{month:"long",year:"numeric"});
              const sdCount=isW?wd.filter(isSchoolDay).length:monthDates(selDate).length;
              return (
                <div style={{...card,padding:0,overflow:"hidden"}}>
                  <div style={{background:DEP.blue,padding:"9px 13px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:5}}>
                    <span style={{color:"#fff",fontWeight:700,fontSize:13}}>📊 {isW?"Weekly":"Monthly"} Report</span>
                    <span style={{color:DEP.yellow,fontSize:11}}>{subtitle}</span>
                  </div>
                  <div style={{padding:"7px 13px",background:DEP.lightBlue,display:"flex",gap:14,fontSize:12,flexWrap:"wrap"}}>
                    <span style={{color:DEP.blue}}>📅 <b>{sdCount}</b> school days</span>
                    <span style={{color:avg>=80?SC.P:SC.A}}>📈 Class avg: <b>{avg}%</b></span>
                  </div>
                  <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
                    <table style={{borderCollapse:"collapse",fontSize:12,width:"100%"}}>
                      <thead><tr style={{background:DEP.lightBlue}}>
                        {["Student","Present","Absent","Late","Excused","Rate"].map(h=><th key={h} style={{padding:"8px 10px",textAlign:h==="Student"?"left":"center",fontWeight:700,color:DEP.blue,borderBottom:`2px solid ${DEP.blue}`,whiteSpace:"nowrap"}}>{h}</th>)}
                      </tr></thead>
                      <tbody>{stats.map((s,i)=>(
                        <tr key={i} style={{background:i%2===0?DEP.white:DEP.gray}}>
                          <td style={{padding:"6px 10px",borderBottom:`1px solid ${DEP.border}`,fontWeight:500,whiteSpace:"nowrap"}}>{s.name}</td>
                          {["P","A","L","E"].map(k=><td key={k} style={{padding:"6px 10px",textAlign:"center",borderBottom:`1px solid ${DEP.border}`,color:SC[k],fontWeight:600}}>{s[k]}</td>)}
                          <td style={{padding:"6px 10px",textAlign:"center",borderBottom:`1px solid ${DEP.border}`}}>
                            <span style={{background:s.rate>=80?SB.P:SB.A,color:s.rate>=80?SC.P:SC.A,padding:"2px 9px",borderRadius:20,fontWeight:700,fontSize:12}}>{s.rate}%</span>
                          </td>
                        </tr>
                      ))}</tbody>
                    </table>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      <div style={{textAlign:"center",padding:"12px",marginTop:8,borderTop:`1px solid ${DEP.border}`,background:DEP.white}}>
        <FlagStrip style={{maxWidth:100,margin:"0 auto 6px",borderRadius:3}}/>
        <div style={{fontSize:10,color:DEP.darkGray}}>{SCHOOL_NAME} · SY 2026–2027</div>
      </div>
    </div>
  );
}
