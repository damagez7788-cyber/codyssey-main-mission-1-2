import React,{useCallback} from 'react';
import {useNavigate,useParams} from 'react-router-dom';
import {api} from '../lib/api.js';
import {useAuth} from '../hooks/Auth.jsx';
import {useResource} from '../hooks/useResource.js';
import {Loading,ErrorState} from '../components/UI.jsx';
import ItemForm from '../components/ItemForm.jsx';
function Existing({id,token}){const navigate=useNavigate();const loader=useCallback(signal=>api.detail(id,token,signal),[id,token]);const {data,loading,error,reload}=useResource(loader,id);if(loading)return <Loading/>;if(error)return <ErrorState message={error} retry={reload}/>;return <ItemForm key={id} initial={data} onSave={async values=>{await api.update(id,values,token);navigate('/items/'+id);}} submitLabel="수정 저장"/>;}
export default function Edit(){const {id}=useParams();const {session}=useAuth();const navigate=useNavigate();return <><p className="eyebrow">TURN AN IDEA INTO ACTION</p><h1>{id?'작업을 다듬습니다.':'어떤 불편을 풀어볼까요?'}</h1>{id?<Existing id={id} token={session.access_token}/>:<ItemForm onSave={async values=>{const item=await api.create({...values,owner_id:session.user.id},session.access_token);navigate('/items/'+item.id);}}/>}</>;}
