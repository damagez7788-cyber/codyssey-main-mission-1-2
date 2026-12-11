import React from 'react';
export function Button({children,busy=false,kind='',...props}){return <button {...props} disabled={busy||props.disabled} className={'button '+kind}>{busy?'처리 중…':children}</button>;}
export function Input({label,id,error,...props}){return <div className="field"><label htmlFor={id}>{label}</label><input id={id} aria-invalid={!!error} aria-describedby={id+'-error'} {...props}/><small className="field-error" id={id+'-error'}>{error}</small></div>;}
export function TextArea({label,id,error,...props}){return <div className="field"><label htmlFor={id}>{label}</label><textarea id={id} aria-invalid={!!error} aria-describedby={id+'-error'} {...props}/><small className="field-error" id={id+'-error'}>{error}</small></div>;}
export function Card({title,children}){return <article className="card"><h2>{title}</h2>{children}</article>;}
export function Loading({message='작업을 불러오고 있습니다.'}){return <div className="state" role="status"><span className="spinner"/>{message}</div>;}
export function ErrorState({message,retry}){return <div className="state error" role="alert"><h2>요청을 확인해주세요</h2><p>{message}</p>{retry&&<Button onClick={retry}>다시 시도</Button>}</div>;}
export function EmptyState({message,children}){return <div className="state"><h2>{message}</h2>{children}</div>;}
export function StatusBadge({status}){return <span className={'badge '+status}>{({idea:'아이디어',doing:'진행 중',done:'완료'})[status]||status}</span>;}
export function Notice({message}){return message?<p className="notice" role="status">{message}</p>:null;}
