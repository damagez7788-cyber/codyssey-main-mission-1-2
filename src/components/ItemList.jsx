import React from 'react';
import {Link} from 'react-router-dom';
import {Card,StatusBadge} from './UI.jsx';
export default function ItemList({items}){return <div className="grid">{items.map(item=><Card key={item.id} title={<Link to={'/items/'+item.id}>{item.title} ↗</Link>}><StatusBadge status={item.status}/><p>{item.content.slice(0,120)}</p><small>{new Date(item.created_at).toLocaleDateString('ko-KR')}</small></Card>)}</div>;}
