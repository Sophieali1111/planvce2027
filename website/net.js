window.PlannerNet=(()=>{const C=window.PLANNER_CONFIG;return async(f,a)=>{const r=await fetch(C.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify(a)});
 const t=await r.text();if(!r.ok){const e=new Error('http '+r.status);e.bad=/bad link/.test(t);e.busy=/busy/.test(t);throw e}return t?JSON.parse(t):null}})();
