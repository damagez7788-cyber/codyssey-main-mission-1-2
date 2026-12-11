import React,{useCallback,useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../lib/api.js';
import {useAuth} from '../hooks/Auth.jsx';
import {useResource} from '../hooks/useResource.js';
import {Loading,ErrorState,EmptyState,Input} from '../components/UI.jsx';
import ItemList from '../components/ItemList.jsx';
export default function Items(){const {session}=useAuth();const [filter,setFilter]=useState('all');const [query,setQuery]=useState('');const loader=useCallback(signal=>api.list(session.access_token,signal),[session.access_token]);const {data,loading,error,reload}=useResource(loader,'list');const visible=useMemo(()=>(data||[]).filter(i=>(filter==='all'||i.status===filter)&&i.title.toLowerCase().includes(query.toLowerCase())),[data,filter,query]);
return <><div className="heading"><div><p className="eyebrow">MY WORK ITEMS</p><h1>작은 작업의 기록</h1></div><Link className="button" to="/items/new">+ 새 작업</Link></div><div className="filters"><Input label="제목 검색" id="search" value={query} onChange={e=>setQuery(e.target.value)}/><div className="field"><label htmlFor="filter">진행 상태</label><select id="filter" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">전체</option><option value="idea">아이디어</option><option value="doing">진행 중</option><option value="done">완료</option></select></div></div>{loading?<Loading/>:error?<ErrorState message={error} retry={reload}/>:!visible.length?<EmptyState message={data?.length?'검색 조건에 맞는 작업이 없습니다.':'아직 등록한 작업이 없습니다.'}><Link to="/items/new">첫 작업 만들기</Link></EmptyState>:<><p className="meta">{visible.length}개 작업</p><ItemList items={visible}/></>}</>;}
