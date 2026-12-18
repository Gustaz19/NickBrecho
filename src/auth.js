const KEY='nick-remembered-session';
// A senha nunca é salva. Sem escolha explícita, a conta fica apenas na memória do React.
export function restoreRememberedSession(){
  sessionStorage.removeItem('nick-session');
  try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved?.user?.email&&Number(saved.expiresAt)>Date.now())return saved.user;}catch{}
  localStorage.removeItem(KEY);return null;
}
export function rememberSession(user,remember){
  clearRememberedSession();
  if(remember)localStorage.setItem(KEY,JSON.stringify({user,expiresAt:Date.now()+6*60*60*1000}));
}
export function clearRememberedSession(){localStorage.removeItem(KEY);sessionStorage.removeItem('nick-session');}
