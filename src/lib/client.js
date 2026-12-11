// Supabase REST와 Auth만 사용하며 로컬 데이터로 자동 대체하지 않습니다.
export function createClient({url,key,transport=fetch}) {
  function config() {
    if(!url || !key) throw new Error('Supabase 연결 설정이 없습니다. README의 연결 준비 순서를 확인해주세요.');
    const parsed=new URL(url);
    if(parsed.protocol!=='https:' || !parsed.hostname.endsWith('.supabase.co') || parsed.username || parsed.password) throw new Error('Supabase 프로젝트의 HTTPS 주소를 사용해주세요.');
    if(key.startsWith('sb_secret_')) throw new Error('서버 비밀키는 브라우저에서 사용할 수 없습니다. 공개용 anon/publishable 키를 설정해주세요.');
    if(key.split('.').length===3) {
      try { if(JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='service_role') throw new Error('SERVICE_ROLE'); }
      catch(error) { if(error.message==='SERVICE_ROLE') throw new Error('service_role 비밀키는 사용할 수 없습니다.'); }
    }
  }
  async function request(path,{token,method='GET',data,signal,prefer}={}) {
    config();let response;
    try { response=await transport(url.replace(/\/$/,'')+path,{method,signal,headers:{apikey:key,Authorization:'Bearer '+(token||key),'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},...(data===undefined?{}:{body:JSON.stringify(data)})}); }
    catch(error) { if(error.name==='AbortError')throw error;throw new Error('연결이 끊겼습니다. 인터넷을 확인하고 다시 시도해주세요.'); }
    if(!response.ok) {
      if(response.status===401 || response.status===403)throw new Error('로그인이 만료됐거나 접근 권한이 없습니다. 다시 로그인하고 테이블 정책을 확인해주세요.');
      if(response.status===400)throw new Error('입력 또는 계정 정보를 확인해주세요.');
      throw new Error(`서버 요청이 실패했습니다 (${response.status}). 잠시 후 다시 시도해주세요.`);
    }
    return response.status===204 ? null : response.json();
  }
  return {
    signIn:(email,password)=>request('/auth/v1/token?grant_type=password',{method:'POST',data:{email,password}}),
    signOut:token=>request('/auth/v1/logout',{method:'POST',token}),
    user:token=>request('/auth/v1/user',{token}),
    list:(token,signal)=>request('/rest/v1/work_items?select=*&order=created_at.desc',{token,signal}),
    detail:async(id,token,signal)=>{
      const rows=await request(`/rest/v1/work_items?select=*&id=eq.${encodeURIComponent(id)}`,{token,signal});
      if(!rows.length)throw new Error('작업을 찾을 수 없습니다. 내 작업 목록에서 다시 선택해주세요.');return rows[0];
    },
    create:async(data,token)=>{const rows=await request('/rest/v1/work_items',{method:'POST',data,token,prefer:'return=representation'});return rows[0];},
    update:async(id,data,token)=>{const rows=await request(`/rest/v1/work_items?id=eq.${encodeURIComponent(id)}`,{method:'PATCH',data,token,prefer:'return=representation'});if(!rows.length)throw new Error('수정할 작업이 없거나 권한이 없습니다.');return rows[0];},
    remove:async(id,token)=>{const rows=await request(`/rest/v1/work_items?id=eq.${encodeURIComponent(id)}`,{method:'DELETE',token,prefer:'return=representation'});if(!rows.length)throw new Error('삭제할 작업이 없거나 권한이 없습니다.');},
  };
}
export function validateItem({title,content,status}) {
  const errors={};
  if(!title.trim() || title.length>100)errors.title='제목은 1~100자로 입력해주세요.';
  if(!content.trim() || content.length>3000)errors.content='내용은 1~3,000자로 입력해주세요.';
  if(!['idea','doing','done'].includes(status))errors.status='올바른 진행 상태를 선택해주세요.';
  return errors;
}
