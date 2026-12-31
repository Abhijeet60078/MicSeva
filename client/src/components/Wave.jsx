

export const Wave=({on})=><div className={'wave'+(on?' on':'')} aria-hidden>{Array.from({length:32},(_,i)=><i key={i} style={{'--h':8+(i*7)%26+'px',animationDelay:i*40+'ms'}}/>)}</div>;
