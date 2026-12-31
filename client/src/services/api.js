import axios from 'axios';
// Set VITE_API_URL in client/.env. Add endpoint calls here once your backend routes exist.
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL,timeout:15000});


// Replaces the bundled demo schemes with the server's copy. Keeps the bundled ones if the server is off.
export async function loadSchemes(list){
 if(!import.meta.env.VITE_API_URL)return;
 try{const{data}=await api.get('/api/schemes',{timeout:2000});if(Array.isArray(data)&&data.length)list.splice(0,list.length,...data)}catch{}}
