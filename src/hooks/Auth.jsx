import React,{createContext,useContext,useState} from 'react';
import {api} from '../lib/api.js';
const AuthContext=createContext(null);
function initial() {try { const saved=JSON.parse(sessionStorage.getItem('workboard-session'));return saved?.expires_at>Date.now()/1000?saved:null; }catch{return null;} }
export function AuthProvider({children}) {
  const [session,setSession]=useState(initial);
  function remember(value){setSession(value);try{if(value)sessionStorage.setItem('workboard-session',JSON.stringify(value));else sessionStorage.removeItem('workboard-session');}catch{/* 현재 탭의 상태는 계속 사용할 수 있습니다. */}}
  async function login(email,password){const data=await api.signIn(email,password);remember({access_token:data.access_token,user:data.user,expires_at:Math.floor(Date.now()/1000)+data.expires_in});}
  async function logout(){try{if(session)await api.signOut(session.access_token);}finally{remember(null);}}
  return <AuthContext.Provider value={{session,login,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
