import {Link} from 'react-router-dom';

export const SchemeCard=({s,saved,toggle})=><article className="card"><h3>{s.name}</h3><p lang="hi">{s.hi}</p><p><b>{s.benefit}</b></p>
 <div className="row"><Link className="btn" to={'/scheme/'+s.id}>View details</Link>{toggle&&<button className="btn ghost" onClick={()=>toggle(s.id)}>{saved?'Saved':'Save'}</button>}</div></article>;
