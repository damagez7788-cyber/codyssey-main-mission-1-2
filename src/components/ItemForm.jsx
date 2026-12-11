import React,{useState} from 'react';
import {validateItem} from '../lib/client.js';
import {Input,TextArea,Button,StatusBadge} from './UI.jsx';
export default function ItemForm({initial={title:'',content:'',status:'idea'},onSave,submitLabel='작업 저장'}) {
  const [values,setValues]=useState(initial);const [errors,setErrors]=useState({});const [failure,setFailure]=useState('');const [busy,setBusy]=useState(false);
  const change=event=>setValues({...values,[event.target.name]:event.target.value});
  async function submit(event){event.preventDefault();if(busy)return;const next=validateItem(values);setErrors(next);if(Object.keys(next).length)return;setBusy(true);setFailure('');try{await onSave({title:values.title.trim(),content:values.content.trim(),status:values.status});}catch(error){setFailure(error.message);setBusy(false);}}
  return <div className="form-grid"><form onSubmit={submit} noValidate><Input label="작업 제목" id="title" name="title" value={values.title} onChange={change} maxLength={100} error={errors.title}/><TextArea label="어떤 문제를 해결하나요?" id="content" name="content" value={values.content} onChange={change} rows={6} maxLength={3000} error={errors.content}/><label htmlFor="status">진행 상태</label><select id="status" name="status" value={values.status} onChange={change}><option value="idea">아이디어</option><option value="doing">진행 중</option><option value="done">완료</option></select>{failure&&<p className="error" role="alert">{failure}</p>}<Button type="submit" busy={busy}>{submitLabel}</Button></form><aside className="card preview"><small>입력 즉시 바뀌는 미리보기</small><h2>{values.title||'작업 제목'}</h2><StatusBadge status={values.status}/><p>{values.content||'풀고 싶은 문제를 적어보세요.'}</p></aside></div>;
}
