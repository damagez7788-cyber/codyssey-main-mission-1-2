import React,{useCallback,useState} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
import {api} from '../lib/api.js';
import {useAuth} from '../hooks/Auth.jsx';
import {useResource} from '../hooks/useResource.js';
import {Loading,ErrorState,Button,StatusBadge} from '../components/UI.jsx';
export default function Detail(){const {id}=useParams();const {session}=useAuth();const navigate=useNavigate();const [confirm,setConfirm]=useState(false);const [busy,setBusy]=useState(false);const [failure,setFailure]=useState('');const loader=useCallback(signal=>api.detail(id,session.access_token,signal),[id,session.access_token]);const {data,loading,error,reload}=useResource(loader,id);
async function remove(){if(busy)return;setBusy(true);setFailure('');try{await api.remove(id,session.access_token);navigate('/items');}catch(error){setFailure(error.message);setBusy(false);}}
if(loading)return <Loading/>;if(error)return <ErrorState message={error} retry={reload}/>;
return <><p className="eyebrow">WORK DETAIL</p><StatusBadge status={data.status}/><h1>{data.title}</h1><article className="card body">{data.content}</article><p className="meta">등록 {new Date(data.created_at).toLocaleString('ko-KR')}</p><div className="actions"><Link className="button" to={'/items/'+id+'/edit'}>작업 수정</Link><Button kind="subtle" onClick={()=>setConfirm(!confirm)}>작업 삭제</Button><Link to="/items">목록으로</Link></div>{confirm&&<div className="card"><p>이 학습용 작업을 삭제할까요? 삭제한 작업은 복구할 수 없습니다.</p><Button kind="danger" busy={busy} onClick={remove}>삭제 확정</Button><Button kind="subtle" disabled={busy} onClick={()=>setConfirm(false)}>취소</Button></div>}{failure&&<ErrorState message={failure}/>}</>;}
