import {useCallback,useEffect,useState} from 'react';
// key가 바뀌거나 새 요청이 생기면 이전 응답이 현재 화면을 덮어쓰지 못하게 취소합니다.
export function useResource(loader,key) {
  const [state,setState]=useState({data:null,loading:true,error:''});
  const [revision,setRevision]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();let current=true;
    setState({data:null,loading:true,error:''});
    loader(controller.signal).then(data=>{if(current)setState({data,loading:false,error:''});}).catch(error=>{if(current&&error.name!=='AbortError')setState({data:null,loading:false,error:error.message});});
    return ()=>{current=false;controller.abort();};
  },[loader,key,revision]);
  const reload=useCallback(()=>setRevision(n=>n+1),[]);
  return {...state,reload};
}
