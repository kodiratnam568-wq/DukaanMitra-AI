
import React, { useEffect, useMemo, useRef, useState } from "react";

const KEY = "dukaanmitra_transactions";
const PROFILE = "dukaanmitra_profile";

const initialProfile = { phone: "", owner: "", shop: "", type: "General Store" };
const today = () => new Date().toLocaleDateString("en-CA");
const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

const shopTypes = [
  ["General Store", "సాధారణ దుకాణం"],
  ["Kirana Store", "కిరాణా దుకాణం"],
  ["Grocery", "కిరాణా సరుకులు"],
  ["Medical Store", "మెడికల్ షాప్"],
  ["Clothing", "బట్టల దుకాణం"],
  ["Other", "ఇతరాలు"],
];

const translations = {
  en: {
    dashboard:"Dashboard", sales:"Sales", expenses:"Expenses", credit:"Credit",
    stock:"Stock", settings:"Settings", logout:"Log out", today:"Today",
    recent:"Recent Transactions", voice:"Talk to DukaanMitra",
    start:"Start Speaking 🎤", listening:"Listening...",
    save:"Save Transaction", mobile:"Mobile Number",
    enterMobile:"Enter 10-digit mobile number", continue:"Continue →",
    shopDetails:"Shop Details", aboutShop:"Tell us about your shop",
    owner:"Your Name", shopName:"Shop Name", shopType:"Shop Type",
    startUsing:"Start Using DukaanMitra →", back:"Back",
    salesToday:"Today's Sales", expensesToday:"Today's Expenses",
    totalCredit:"Total Credit", stockItems:"Stock Items",
    voiceHelp:"Record sales and expenses using your voice",
    voiceTelugu:"You can speak in Telugu or English",
    youSaid:"You said:", saveThis:"Save this transaction?",
    cancel:"Cancel",
    noTransactions:"No transactions yet. Add your first sale or expense.",
    stockSoon:"Stock management will be available soon.",
    history:"Transaction History", selectDate:"Select date",
    noDateTransactions:"No transactions for this date.",
    ownerName:"Owner name", saveSettings:"Save Settings",
    backup:"Backup your data",
    backupText:"Download your shop profile and transactions.",
    download:"⬇ Download Backup", changePhone:"Change Mobile Number",
    newPhone:"New mobile number", phoneChanged:"Mobile number updated successfully!",
    invalidPhone:"Enter a valid 10-digit mobile number.",
    delete:"Delete", addEntry:"+ Add Entry", close:"Close",
    amount:"Amount (₹)", description:"Description", date:"Date",
    saleSaved:"Transaction saved successfully!",
    micError:"Microphone issue. Please allow microphone access.",
    noVoice:"Voice recognition is not supported. Please use Google Chrome.",
    amountError:"Please say the amount clearly. Example: Sale 500 rupees.",
    loginError:"Please enter a valid 10-digit mobile number.",
    detailsError:"Please enter your name and shop name.",
    shopGrow:"Your shop, simplified",
    tagline:"Your smart assistant for everyday shop management.",
    feature1:"Record daily sales and expenses",
    feature2:"Track customer credit and dues",
    feature3:"Speak in Telugu or English",
    feature4:"View your daily business records",
  },
  te: {
    dashboard:"డాష్‌బోర్డ్", sales:"అమ్మకాలు", expenses:"ఖర్చులు",
    credit:"అప్పులు", stock:"స్టాక్", settings:"సెట్టింగ్స్",
    logout:"లాగ్ అవుట్", today:"ఈ రోజు", recent:"ఇటీవల లావాదేవీలు",
    voice:"DukaanMitra తో మాట్లాడండి", start:"మాట్లాడటం ప్రారంభించండి 🎤",
    listening:"వింటున్నాను...", save:"లావాదేవీ సేవ్ చేయండి",
    mobile:"మొబైల్ నంబర్", enterMobile:"10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి",
    continue:"కొనసాగించండి →", shopDetails:"దుకాణం వివరాలు",
    aboutShop:"మీ దుకాణం గురించి చెప్పండి", owner:"మీ పేరు",
    shopName:"దుకాణం పేరు", shopType:"దుకాణం రకం",
    startUsing:"DukaanMitra ప్రారంభించండి →", back:"వెనక్కి",
    salesToday:"ఈ రోజు అమ్మకాలు", expensesToday:"ఈ రోజు ఖర్చులు",
    totalCredit:"మొత్తం అప్పులు", stockItems:"స్టాక్ వస్తువులు",
    voiceHelp:"మీ మాటలతో అమ్మకాలు, ఖర్చులు నమోదు చేయండి",
    voiceTelugu:"మీరు తెలుగు లేదా ఇంగ్లీష్‌లో మాట్లాడవచ్చు",
    youSaid:"మీరు చెప్పింది:", saveThis:"ఈ లావాదేవీని సేవ్ చేయాలా?",
    cancel:"రద్దు చేయండి",
    noTransactions:"ఇంకా లావాదేవీలు లేవు. మొదటి అమ్మకం లేదా ఖర్చును నమోదు చేయండి.",
    stockSoon:"స్టాక్ నిర్వహణ త్వరలో అందుబాటులో ఉంటుంది.",
    history:"లావాదేవీల చరిత్ర", selectDate:"తేదీ ఎంచుకోండి",
    noDateTransactions:"ఈ తేదీకి లావాదేవీలు లేవు.",
    ownerName:"యజమాని పేరు", saveSettings:"సెట్టింగ్స్ సేవ్ చేయండి",
    backup:"మీ డేటా బ్యాకప్",
    backupText:"మీ దుకాణం వివరాలు మరియు లావాదేవీలను డౌన్‌లోడ్ చేయండి.",
    download:"⬇ బ్యాకప్ డౌన్‌లోడ్", changePhone:"మొబైల్ నంబర్ మార్చండి",
    newPhone:"కొత్త మొబైల్ నంబర్",
    phoneChanged:"మొబైల్ నంబర్ విజయవంతంగా మార్చబడింది!",
    invalidPhone:"సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
    delete:"తొలగించండి", addEntry:"+ నమోదు చేయండి", close:"మూసివేయండి",
    amount:"మొత్తం (₹)", description:"వివరాలు", date:"తేదీ",
    saleSaved:"లావాదేవీ విజయవంతంగా సేవ్ అయింది!",
    micError:"మైక్రోఫోన్ సమస్య. మైక్రోఫోన్ అనుమతించండి.",
    noVoice:"వాయిస్ గుర్తింపు అందుబాటులో లేదు. Google Chrome ఉపయోగించండి.",
    amountError:"దయచేసి మొత్తాన్ని స్పష్టంగా చెప్పండి. ఉదాహరణ: అమ్మకం 500 రూపాయలు.",
    loginError:"సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
    detailsError:"దయచేసి మీ పేరు మరియు దుకాణం పేరు నమోదు చేయండి.",
    shopGrow:"మీ దుకాణం, మరింత సులభంగా",
    tagline:"మీ దుకాణ నిర్వహణకు తెలివైన సహాయకుడు.",
    feature1:"రోజువారీ అమ్మకాలు మరియు ఖర్చులు నమోదు చేయండి",
    feature2:"కస్టమర్ అప్పులు మరియు బాకీలు తెలుసుకోండి",
    feature3:"తెలుగు లేదా ఇంగ్లీష్‌లో మాట్లాడండి",
    feature4:"రోజువారీ వ్యాపార వివరాలు చూడండి",
  },
};

const css = `
*{box-sizing:border-box}
body{margin:0;background:#f1f9f4;color:#173d2b;font-family:Arial,'Noto Sans Telugu',sans-serif}
button,input,select,textarea{font:inherit}button{cursor:pointer}
.top{height:70px;background:#fff;border-bottom:1px solid #e5eee8;display:flex;align-items:center;justify-content:space-between;padding:0 4%;position:sticky;top:0;z-index:5}
.brand{font-size:23px;font-weight:800;color:#08783e}
.lang{background:#fff;border:1px solid #cfe2d5;color:#08783e;border-radius:10px;padding:10px 17px;font-weight:700}
.layout{display:flex;min-height:calc(100vh - 70px)}
.side{width:200px;background:#05623a;color:white;padding:24px 10px;display:flex;flex-direction:column;flex-shrink:0}
.sidebrand{font-weight:800;font-size:18px;margin:0 8px 28px}
.nav{border:0;background:transparent;color:white;text-align:left;padding:14px 13px;margin:3px 0;border-radius:9px;font-size:14px}
.nav.active,.nav:hover{background:#10a45b}
.sidebottom{margin-top:auto;padding:15px 8px;font-size:13px;color:#d5f1df}
.main{flex:1;padding:32px 4%;min-width:0}
.welcome{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:24px}
.welcome h2{margin:0 0 8px;font-size:25px}
.muted{color:#708579;font-size:14px}
.card{background:white;border-radius:16px;padding:22px;margin-bottom:20px;box-shadow:0 7px 24px rgba(20,90,50,.055)}
.section-title{font-size:22px;margin:0 0 20px;color:#08783e}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:20px}
.stat{text-align:center;background:#fff;border-radius:15px;padding:22px 10px;box-shadow:0 6px 20px rgba(20,90,50,.06)}
.stat-icon{margin:auto auto 10px;background:#e4f8eb;border-radius:50%;width:44px;height:44px;display:grid;place-items:center;font-size:22px}
.stat strong{display:block;font-size:21px;margin-bottom:9px}
.stat span{color:#809187;font-size:13px}
.voicebox{background:linear-gradient(110deg,#078a4b,#08ad5d);color:white;border-radius:17px;padding:28px;display:flex;align-items:center;justify-content:center;gap:25px;margin:20px 0}
.mic{height:70px;width:70px;border-radius:50%;background:#e5f8ec;color:#08783e;display:grid;place-items:center;font-size:30px;flex-shrink:0}
.voicebox h2{margin:0 0 8px}.voicebox p{margin:0 0 12px;color:#e3ffed}
.whitebtn{background:white;color:#08783e;border:0;border-radius:30px;padding:13px 24px;font-weight:700}
.primary{background:#078d4a;color:white;border:0;border-radius:9px;padding:13px 20px;font-weight:700}
.primary:hover{background:#056d3b}
.outline{background:white;border:1px solid #0a9550;color:#078344;border-radius:9px;padding:12px 18px;font-weight:700}
.danger{background:#fff1f0;color:#c43c32;border:1px solid #f1c5c1;border-radius:8px;padding:7px 11px}
.field{display:flex;flex-direction:column;gap:7px;margin:13px 0;max-width:550px}
.field label{font-weight:700;font-size:14px}
.field input,.field select,.field textarea{border:1px solid #d7e5dc;border-radius:9px;padding:13px;background:white;outline:none;width:100%;color:#234333}
.field input:focus,.field select:focus,.field textarea:focus{border-color:#0a9952;box-shadow:0 0 0 3px #e3f6e9}
.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.tx{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:15px 0;border-bottom:1px solid #edf1ee}
.tx:last-child{border-bottom:0}.tx small{display:block;color:#8a9990;margin-top:5px}
.tx-right{display:flex;align-items:center;gap:12px}.amount{font-weight:800}
.empty{text-align:center;padding:38px;color:#829188}.page-card{min-height:250px}
.login-wrap{min-height:calc(100vh - 70px);display:grid;grid-template-columns:1fr 1fr}
.login-left{background:#087c43;color:white;padding:8%;display:flex;flex-direction:column;justify-content:center}
.login-left h1{font-size:34px}.login-left li{margin:14px 0;color:#d9f4e2}
.login-right{display:grid;place-items:center;padding:25px}
.login-card{background:white;border-radius:17px;padding:30px;width:min(440px,100%);box-shadow:0 10px 35px #164d2610}
.login-card h2{text-align:center}.login-card .field{max-width:none}
.notice{padding:12px;border-radius:9px;background:#e9f8ed;color:#08783e;margin:12px 0}
.error{padding:12px;border-radius:9px;background:#fff0ee;color:#bd392e;margin:12px 0}
@media(max-width:800px){.side{width:165px}.main{padding:22px 3%}.stats{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.top{height:60px}.brand{font-size:18px}.layout{display:block}.side{width:100%;padding:8px;display:flex;flex-direction:row;overflow-x:auto;align-items:center}.sidebrand,.sidebottom{display:none}.nav{white-space:nowrap;padding:11px}.main{padding:18px 12px}.welcome h2{font-size:20px}.stats{grid-template-columns:repeat(2,1fr)}.login-wrap{grid-template-columns:1fr}.login-left{display:none}.voicebox{padding:20px;gap:12px}.voicebox h2{font-size:18px}.mic{width:55px;height:55px}.tx{align-items:flex-start}.tx-right{flex-direction:column;align-items:flex-end}}
`;

export default function App() {
  const [profile,setProfile] = useState(()=> {
    try{return JSON.parse(localStorage.getItem(PROFILE)) || initialProfile}
    catch{return initialProfile}
  });
  const [transactions,setTransactions] = useState(()=> {
    try{return JSON.parse(localStorage.getItem(KEY)) || []}
    catch{return []}
  });
  const [loggedIn,setLoggedIn] = useState(()=> {
    try{return !!JSON.parse(localStorage.getItem(PROFILE))?.owner}
    catch{return false}
  });
  const [step,setStep] = useState(1);
  const [phone,setPhone] = useState("");
  const [owner,setOwner] = useState("");
  const [shop,setShop] = useState("");
  const [shopType,setShopType] = useState("General Store");
  const [page,setPage] = useState("Dashboard");
  const [lang,setLang] = useState("te");
  const [listening,setListening] = useState(false);
  const [transcript,setTranscript] = useState("");
  const [pending,setPending] = useState(null);
  const [notice,setNotice] = useState("");
  const [filterDate,setFilterDate] = useState(today());
  const [newPhone,setNewPhone] = useState("");
  const recognitionRef = useRef(null);

  useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(transactions))},[transactions]);
  useEffect(()=>{localStorage.setItem(PROFILE,JSON.stringify(profile))},[profile]);

  const isTe=lang==="te";
  const t=translations[lang];

  const typeLabel=(type)=>isTe
    ? type==="Sale"?"అమ్మకం":type==="Expense"?"ఖర్చు":type==="Credit"?"అప్పు":type
    : type;

  const selectedShopType=(value)=>isTe
    ? shopTypes.find(x=>x[0]===value)?.[1] || value
    : value;

  const total=(type,dateOnly=false)=>transactions
    .filter(x=>x.type===type&&(!dateOnly||x.date===today()))
    .reduce((s,x)=>s+Number(x.amount||0),0);

  const todaySales=total("Sale",true);
  const todayExpenses=total("Expense",true);
  const allCredit=total("Credit");

  const visibleTransactions=useMemo(()=>[...transactions]
    .filter(x=>x.date===filterDate)
    .sort((a,b)=>b.createdAt-a.createdAt),[transactions,filterDate]);

  function showNotice(message,error=false){
    setNotice(message);
    setTimeout(()=>setNotice(""),error?4000:3000);
  }

  function speak(text,language){
    if(!("speechSynthesis" in window))return;
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang=language;
    window.speechSynthesis.speak(utterance);
  }

  function saveTransaction(item){
    const tx={
      id:Date.now()+Math.random(),
      type:item.type,
      amount:Number(item.amount),
      note:item.note||item.type,
      date:item.date||today(),
      createdAt:Date.now()
    };
    setTransactions(old=>[tx,...old]);
    setPending(null);
    const telugu=/[\u0C00-\u0C7F]/.test(item.note||"");
    showNotice(telugu?"లావాదేవీ సేవ్ అయింది!":t.saleSaved);
    speak(telugu?"లావాదేవీ విజయవంతంగా సేవ్ అయింది":"Transaction saved successfully",telugu?"te-IN":"en-IN");
  }

  function parseVoice(text){
    const match=text.match(/[0-9]+(?:[.,][0-9]+)?/);
    if(!match){
      showNotice(/[\u0C00-\u0C7F]/.test(text)
        ?"దయచేసి మొత్తాన్ని స్పష్టంగా చెప్పండి."
        :"Please say the amount clearly. Example: Sale 500 rupees.",true);
      return;
    }
    const lower=text.toLowerCase();
    let type="Sale";
    if(/expense|spent|ఖర్చు|ఖర్చయింది/.test(lower))type="Expense";
    else if(/credit|udhaar|అప్పు|బాకీ/.test(lower))type="Credit";
    setPending({type,amount:Number(match[0].replace(",",".")),note:text,date:today()});
  }

  function startVoice(){
    const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Speech){showNotice(t.noVoice,true);return;}
    setTranscript("");
    setPending(null);
    setListening(true);
    const recognition=new Speech();
    recognition.lang="te-IN";
    recognition.interimResults=false;
    recognition.maxAlternatives=1;
    recognitionRef.current=recognition;
    recognition.onresult=(event)=>{
      const spoken=event.results[0][0].transcript;
      setTranscript(spoken);
      setListening(false);
      parseVoice(spoken);
    };
    recognition.onerror=()=>{
      setListening(false);
      showNotice(t.micError,true);
    };
    recognition.onend=()=>setListening(false);
    try{recognition.start()}catch{
      setListening(false);
      showNotice(t.micError,true);
    }
  }

  function login(){
    const newProfile={phone,owner:owner.trim(),shop:shop.trim(),type:shopType};
    setProfile(newProfile);
    localStorage.setItem(PROFILE,JSON.stringify(newProfile));
    setLoggedIn(true);
    setPage("Dashboard");
    setNotice("");
  }

  function changePhone(){
    if(!/^\d{10}$/.test(newPhone)){
      showNotice(t.invalidPhone,true);
      return;
    }
    const updated={...profile,phone:newPhone};
    setProfile(updated);
    localStorage.setItem(PROFILE,JSON.stringify(updated));
    setNewPhone("");
    showNotice(t.phoneChanged);
  }

  function exportBackup(){
    const blob=new Blob([JSON.stringify({profile,transactions},null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;
    a.download="DukaanMitra-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function logout(){
    setLoggedIn(false);
    setStep(1);
    setPhone("");
    setOwner("");
    setShop("");
    localStorage.removeItem(PROFILE);
  }

  const navItems=[
    ["Dashboard","⌂",t.dashboard],["Sales","🛒",t.sales],
    ["Expenses","💰",t.expenses],["Credit","🤝",t.credit],
    ["Stock","📦",t.stock],["Settings","⚙",t.settings],
    ["History","▦",t.history]
  ];

  return <>
    <style>{css}</style>
    <header className="top">
      <div className="brand">🌿 DukaanMitra AI</div>
      <button className="lang" onClick={()=>{setLang(isTe?"en":"te");setNotice("")}}>
        {isTe?"English":"తెలుగు"}
      </button>
    </header>

    {!loggedIn ? <div className="login-wrap">
      <section className="login-left">
        <h1>🏪 DukaanMitra AI</h1>
        <p>{t.tagline}</p>
        <ul>
          <li>{t.feature1}</li><li>{t.feature2}</li>
          <li>{t.feature3}</li><li>{t.feature4}</li>
        </ul>
      </section>
      <section className="login-right">
        <div className="login-card">
          <div style={{textAlign:"center",fontSize:30}}>{step===1?"📱":"🏪"}</div>
          {step===1 ? <>
            <h2>{isTe?"మీకు స్వాగతం!":"Welcome to DukaanMitra AI"}</h2>
            <p className="muted" style={{textAlign:"center"}}>
              {isTe?"మీ దుకాణాన్ని సులభంగా నిర్వహించండి":"Manage your shop easily"}
            </p>
            <div className="field">
              <label>{t.mobile}</label>
              <input type="tel" value={phone} maxLength="10" inputMode="numeric"
                onChange={e=>setPhone(e.target.value.replace(/\D/g,"").slice(0,10))}
                placeholder={t.enterMobile}/>
            </div>
            <button className="primary" style={{width:"100%"}} onClick={()=>{
              if(phone.length===10){setStep(2);setNotice("")}
              else showNotice(t.loginError,true);
            }}>{t.continue}</button>
          </> : <>
            <h2>{t.shopDetails}</h2>
            <p className="muted" style={{textAlign:"center"}}>{t.aboutShop}</p>
            <div className="field"><label>{t.owner}</label>
              <input value={owner} onChange={e=>setOwner(e.target.value)} placeholder={t.owner}/>
            </div>
            <div className="field"><label>{t.shopName}</label>
              <input value={shop} onChange={e=>setShop(e.target.value)} placeholder={t.shopName}/>
            </div>
            <div className="field"><label>{t.shopType}</label>
              <select value={shopType} onChange={e=>setShopType(e.target.value)}>
                {shopTypes.map(([en,te])=><option key={en} value={en}>{isTe?te:en}</option>)}
              </select>
            </div>
            <button className="primary" style={{width:"100%"}} onClick={()=>{
              if(owner.trim()&&shop.trim())login();
              else showNotice(t.detailsError,true);
            }}>{t.startUsing}</button>
            <button className="outline" style={{width:"100%",marginTop:10}}
              onClick={()=>{setStep(1);setNotice("")}}>{t.back}</button>
          </>}
          {notice&&<div className="error">{notice}</div>}
          <p className="muted" style={{textAlign:"center",marginTop:25,fontSize:12}}>
            DukaanMitra AI · {t.shopGrow}
          </p>
        </div>
      </section>
    </div> : <div className="layout">
      <aside className="side">
        <div className="sidebrand">🌿 DukaanMitra AI</div>
        {navItems.map(([key,icon,label])=><button key={key}
          className={"nav "+(page===key?"active":"")}
          onClick={()=>{setPage(key);setNotice("")}}>
          {icon} &nbsp; {label}
        </button>)}
        <div className="sidebottom">{profile.owner}<br/><small>+91 {profile.phone}</small></div>
      </aside>

      <main className="main">
        <div className="welcome">
          <div>
            <h2>{isTe?`నమస్కారం, ${profile.owner}! 👋`:`Welcome, ${profile.owner}! 👋`}</h2>
            <div className="muted">{profile.shop} · {selectedShopType(profile.type)}</div>
          </div>
          <button className="outline" onClick={logout}>↪ {t.logout}</button>
        </div>

        {notice&&<div className="notice">{notice}</div>}

        {page==="Dashboard"&&<>
          <div className="row" style={{justifyContent:"space-between"}}>
            <h2 className="section-title">{t.dashboard}</h2>
            <button className="outline" onClick={()=>{setFilterDate(today());setPage("History")}}>▦ {t.today}</button>
          </div>
          <div className="stats">
            <div className="stat"><div className="stat-icon">🛒</div><strong>{money(todaySales)}</strong><span>{t.salesToday}</span></div>
            <div className="stat"><div className="stat-icon">💰</div><strong>{money(todayExpenses)}</strong><span>{t.expensesToday}</span></div>
            <div className="stat"><div className="stat-icon">🤝</div><strong>{money(allCredit)}</strong><span>{t.totalCredit}</span></div>
            <div className="stat"><div className="stat-icon">📦</div><strong>0</strong><span>{t.stockItems}</span></div>
          </div>
          <div className="voicebox">
            <div className="mic">🎙️</div>
            <div>
              <h2>{t.voice}</h2><p>{t.voiceHelp}</p>
              <button className="whitebtn" onClick={startVoice}>{listening?t.listening:t.start}</button>
              <div style={{fontSize:12,marginTop:10,opacity:.85}}>{t.voiceTelugu}</div>
            </div>
          </div>
          {transcript&&<div className="card"><b>{t.youSaid}</b><p>{transcript}</p></div>}
          {pending&&<div className="card" style={{border:"1px solid #b8e3c7"}}>
            <h3 style={{color:"#078344"}}>{t.saveThis}</h3>
            <p>{isTe?"రకం":"Type"}: <b>{typeLabel(pending.type)}</b></p>
            <p>{t.amount}: <b>{money(pending.amount)}</b></p>
            <div className="notice">{pending.note}</div>
            <button className="primary" onClick={()=>saveTransaction(pending)}>{t.save}</button>
            <button className="outline" style={{marginLeft:10}} onClick={()=>setPending(null)}>{t.cancel}</button>
          </div>}
          <div className="card">
            <h2 className="section-title">{t.recent}</h2>
            {transactions.length===0?<div className="empty">{t.noTransactions}</div>:
              transactions.slice(0,5).map(x=><TransactionRow key={x.id} t={x} isTe={isTe}
                onDelete={()=>setTransactions(old=>old.filter(item=>item.id!==x.id))}/>)}
          </div>
        </>}

        {["Sales","Expenses","Credit"].includes(page)&&<TransactionPage
          title={page==="Sales"?t.sales:page==="Expenses"?t.expenses:(isTe?"అప్పులు / బాకీలు":"Credit / Udhaar")}
          type={page==="Sales"?"Sale":page==="Expenses"?"Expense":"Credit"}
          transactions={transactions} onSave={saveTransaction}
          onDelete={id=>setTransactions(old=>old.filter(x=>x.id!==id))} isTe={isTe}/>}

        {page==="Stock"&&<div className="card page-card">
          <h2 className="section-title">{t.stock}</h2>
          <div className="empty"><div style={{fontSize:35}}>📦</div>{t.stockSoon}</div>
        </div>}

        {page==="History"&&<div className="card">
          <h2 className="section-title">{t.history}</h2>
          <div className="field"><label>{t.selectDate}</label>
            <input type="date" value={filterDate} onChange={e=>setFilterDate(e.target.value)}/>
          </div>
          {visibleTransactions.length===0?<div className="empty">{t.noDateTransactions}</div>:
            visibleTransactions.map(x=><TransactionRow key={x.id} t={x} isTe={isTe}
              onDelete={()=>setTransactions(old=>old.filter(item=>item.id!==x.id))}/>)}
        </div>}

        {page==="Settings"&&<div className="card page-card">
          <h2 className="section-title">{t.settings}</h2>
          <div className="field"><label>{t.ownerName}</label>
            <input value={profile.owner} onChange={e=>setProfile(p=>({...p,owner:e.target.value}))}/>
          </div>
          <div className="field"><label>{t.shopName}</label>
            <input value={profile.shop} onChange={e=>setProfile(p=>({...p,shop:e.target.value}))}/>
          </div>
          <div className="field"><label>{t.shopType}</label>
            <select value={profile.type} onChange={e=>setProfile(p=>({...p,type:e.target.value}))}>
              {shopTypes.map(([en,te])=><option key={en} value={en}>{isTe?te:en}</option>)}
            </select>
          </div>
          <button className="primary" onClick={()=>showNotice(isTe?"సెట్టింగ్స్ సేవ్ అయ్యాయి!":"Settings saved!")}>{t.saveSettings}</button>
          <hr style={{border:0,borderTop:"1px solid #e8eee9",margin:"25px 0"}}/>
          <h3>{t.changePhone}</h3>
          <p className="muted">{t.mobile}: +91 {profile.phone}</p>
          <div className="field"><label>{t.newPhone}</label>
            <input type="tel" value={newPhone} maxLength="10" inputMode="numeric"
              placeholder={t.enterMobile}
              onChange={e=>setNewPhone(e.target.value.replace(/\D/g,"").slice(0,10))}/>
          </div>
          <button className="primary" onClick={changePhone}>
            {isTe?"నంబర్ సేవ్ చేయండి":"Save Mobile Number"}
          </button>
          <hr style={{border:0,borderTop:"1px solid #e8eee9",margin:"25px 0"}}/>
          <h3>{t.backup}</h3><p className="muted">{t.backupText}</p>
          <button className="outline" onClick={exportBackup}>{t.download}</button>
          <p className="muted" style={{marginTop:25}}>DukaanMitra AI · {t.shopGrow} 🌿</p>
        </div>}
      </main>
    </div>}
  </>;
}

function TransactionRow({t,onDelete,isTe}){
  const color=t.type==="Sale"?"#078344":t.type==="Expense"?"#c47b17":"#2475ad";
  const typeName=isTe?(t.type==="Sale"?"అమ్మకం":t.type==="Expense"?"ఖర్చు":"అప్పు"):t.type;
  return <div className="tx">
    <div><b style={{color}}>{typeName}</b>
      <small>{t.note} · {t.date} · {new Date(t.createdAt).toLocaleTimeString()}</small>
    </div>
    <div className="tx-right">
      <span className="amount">{money(t.amount)}</span>
      <button className="danger" onClick={onDelete}>{isTe?"తొలగించు":"Delete"}</button>
    </div>
  </div>;
}

function TransactionPage({title,type,transactions,onSave,onDelete,isTe}){
  const [amount,setAmount]=useState("");
  const [note,setNote]=useState("");
  const [date,setDate]=useState(today());
  const [showForm,setShowForm]=useState(false);
  const items=transactions.filter(x=>x.type===type).sort((a,b)=>b.createdAt-a.createdAt);
  const total=items.reduce((s,x)=>s+Number(x.amount),0);

  function submit(e){
    e.preventDefault();
    if(!amount||Number(amount)<=0)return;
    onSave({type,amount,note:note||type,date});
    setAmount("");setNote("");setDate(today());setShowForm(false);
  }

  return <div className="card page-card">
    <div className="row" style={{justifyContent:"space-between"}}>
      <h2 className="section-title">{title}</h2>
      <button className="primary" onClick={()=>setShowForm(!showForm)}>
        {showForm?(isTe?"మూసివేయండి":"Close"):(isTe?"+ నమోదు చేయండి":"+ Add Entry")}
      </button>
    </div>
    <div className="stats" style={{gridTemplateColumns:"repeat(2,minmax(0,1fr))"}}>
      <div className="stat"><strong>{money(total)}</strong><span>{isTe?`మొత్తం ${title}`:`Total ${title}`}</span></div>
      <div className="stat"><strong>{items.length}</strong><span>{isTe?"లావాదేవీలు":"Transactions"}</span></div>
    </div>
    {showForm&&<form onSubmit={submit} className="card" style={{background:"#f7fcf8",boxShadow:"none"}}>
      <h3>{isTe?"కొత్త నమోదు":`Add ${type}`}</h3>
      <div className="field"><label>{isTe?"మొత్తం (₹)":"Amount (₹)"}</label>
        <input type="number" min="1" value={amount} onChange={e=>setAmount(e.target.value)}
          placeholder={isTe?"మొత్తం నమోదు చేయండి":"Enter amount"} required/>
      </div>
      <div className="field"><label>{isTe?"వివరాలు":"Description"}</label>
        <input value={note} onChange={e=>setNote(e.target.value)}
          placeholder={isTe?"వివరాలు నమోదు చేయండి":"Enter details"}/>
      </div>
      <div className="field"><label>{isTe?"తేదీ":"Date"}</label>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} required/>
      </div>
      <button className="primary" type="submit">{isTe?"లావాదేవీ సేవ్ చేయండి":"Save Transaction"}</button>
    </form>}
    <h3>{isTe?`${title} చరిత్ర`:`${title} History`}</h3>
    {items.length===0?<div className="empty">{isTe?"ఇంకా రికార్డులు లేవు.":`No ${title.toLowerCase()} recorded yet.`}</div>:
      items.map(x=><TransactionRow key={x.id} t={x} isTe={isTe} onDelete={()=>onDelete(x.id)}/>)}
  </div>;
}
