import {useState} from 'react';
import {SchemeCard} from '../components/SchemeCard.jsx';
import {schemes} from '../data/schemes.js';

export function Eligibility(){const[step,setStep]=useState(0),[f,setF]=useState({age:'',job:'Farmer',income:''});
 const keys=[['age','Your age'],['job','Occupation'],['income','Annual family income (₹)']];
 if(step===3){const m=schemes.filter(s=>+f.age>=s.min&&(!s.max||+f.age<=s.max)&&(!s.job||s.job===f.job));
  return<><h2>{m.length} schemes may suit you</h2><p className="note">Checked on age and occupation only. Income and other rules still need checking.</p><div className="grid">{m.map(s=><SchemeCard key={s.id} s={s}/>)}</div><button className="btn" onClick={()=>setStep(0)}>Edit answers</button></>}
 const[k,label]=keys[step];
 return<form className="card narrow" onSubmit={e=>{e.preventDefault();setStep(step+1)}}><progress value={step+1} max="3"/><label>{label}
 {k==='job'?<select value={f.job} onChange={e=>setF({...f,job:e.target.value})}>{['Farmer','Student','Worker','Self-employed','Other'].map(x=><option key={x}>{x}</option>)}</select>
 :<input key={k} type="number" required min="0" max={k==='age'?120:undefined} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>}</label>
 <div className="row">{step>0&&<button type="button" className="btn ghost" onClick={()=>setStep(step-1)}>Back</button>}<button className="btn">{step===2?'See results':'Next'}</button></div></form>}
