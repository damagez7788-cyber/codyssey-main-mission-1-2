import React,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../hooks/Auth.jsx';
import {Button,Input} from '../components/UI.jsx';
export default function Login(){const {login}=useAuth();const navigate=useNavigate();const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [error,setError]=useState('');const [busy,setBusy]=useState(false);
async function submit(event){event.preventDefault();if(busy)return;if(!email.trim()||!password){setError('이메일과 비밀번호를 입력해주세요.');return;}setBusy(true);setError('');try{await login(email.trim(),password);navigate('/items');}catch(error){setError(error.message);}finally{setBusy(false);}}
return <><p className="eyebrow">YOUR OWN WORKSPACE</p><h1>작업 보드 로그인</h1><p>Supabase에 준비한 학습용 회원 계정으로 로그인합니다.</p><form className="login-form" onSubmit={submit}><Input label="이메일" id="email" name="email" type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/><Input label="비밀번호" id="password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/>{error&&<p className="error" role="alert">{error}</p>}<Button type="submit" busy={busy}>로그인</Button></form><p className="meta">연결 정보가 없으면 실제 저장 기능을 사용할 수 없습니다. 로컬 예제 데이터로 성공을 표시하지 않습니다.</p></>;}
