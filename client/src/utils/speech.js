

export const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
export const speak=(t,lang)=>{if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=lang;speechSynthesis.speak(u)};
