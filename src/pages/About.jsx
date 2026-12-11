import React from 'react';
import {Card} from '../components/UI.jsx';
export default function About(){return <><p className="eyebrow">ABOUT THIS PROJECT</p><h1>기능보다 흐름을 이해합니다.</h1><p>React의 이벤트·상태·렌더링과 Supabase 원격 저장을 연결하는 강준권의 학습 프로젝트입니다.</p><div className="grid"><Card title="화면을 나누는 컴포넌트">같은 입력창·카드·로딩·오류 안내를 다시 사용합니다.</Card><Card title="바뀌는 상태">입력 미리보기, 검색 조건, 저장 처리에 따라 화면이 바뀝니다.</Card><Card title="실제 원격 데이터">연결한 Supabase 계정의 데이터로 등록·조회·수정·삭제합니다.</Card></div></>;}
