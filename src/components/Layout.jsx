import React from 'react';
import {Link,NavLink,Outlet,useNavigate} from 'react-router-dom';
import {useAuth} from '../hooks/Auth.jsx';
import {Button} from './UI.jsx';
export default function Layout({title}) {
  const {session,logout}=useAuth();const navigate=useNavigate();
  return <><header><Link className="brand" to="/">J. <span>{title}</span></Link><nav><NavLink to="/items">작업 목록</NavLink><NavLink to="/items/new">작업 만들기</NavLink><NavLink to="/about">이 보드 소개</NavLink>{session?<Button kind="subtle" onClick={async()=>{try{await logout();}catch{}navigate('/login');}}>로그아웃</Button>:<NavLink to="/login">로그인</NavLink>}</nav></header><main><Outlet/></main><footer>강준권의 학습 작업 보드 · React + Supabase · 실제 고객 자료를 입력하지 마세요.</footer></>;
}
