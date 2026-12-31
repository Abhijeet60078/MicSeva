import {useState,useEffect} from 'react';

export const useStore=(k,init)=>{const[v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))??init}catch{return init}});
 useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return[v,set]};
