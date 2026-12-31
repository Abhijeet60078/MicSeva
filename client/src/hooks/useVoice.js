import {useState} from 'react';
import {SR} from '../utils/speech.js';

export function useVoice(lang,onText){const[on,setOn]=useState(false),[err,setErr]=useState('');
 const start=()=>{if(!SR)return setErr('Voice input is not supported here. Use Chrome, or type.');const r=new SR();r.lang=lang;
 r.onresult=e=>onText(e.results[0][0].transcript);r.onerror=e=>setErr(e.error==='not-allowed'?'Allow microphone access, then try again.':'I could not hear you. Try again or type.');
 r.onend=()=>setOn(false);setErr('');setOn(true);r.start()};return{on,err,start}}
