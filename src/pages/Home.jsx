import React from 'react';
import {Link} from 'react-router-dom';
import {Card} from '../components/UI.jsx';
export default function Home(){return <><p className="eyebrow">SMALL IDEAS, REAL PROGRESS</p><h1>불편을 발견했다면,<br/>작은 작업부터.</h1><p className="intro">해결하고 싶은 문제와 다음 행동을 한곳에 적고,<br/>아이디어를 진행 중인 작업과 완료 기록으로 바꿉니다.</p><div className="actions"><Link className="button" to="/items">내 작업 보기 ↗</Link><Link to="/items/new">새 작업 만들기</Link></div><div className="grid"><Card title="01 · 발견">생활과 업무에서 느끼는 불편을 적습니다.</Card><Card title="02 · 실행">작게 나누고 실제로 해봅니다.</Card><Card title="03 · 기록">완료한 작업과 배운 점을 남깁니다.</Card></div></>;}
