const KEY='typing:attempts';
export function getAttempts(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
export function saveAttempt(attempt){const list=getAttempts();list.unshift(attempt);localStorage.setItem(KEY,JSON.stringify(list.slice(0,250)));}
export function clearAttempts(){localStorage.removeItem(KEY)}
