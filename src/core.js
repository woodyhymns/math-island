(function (root) {
  'use strict';
  const key='math-island.rc.0.3.0.1';
  const levels=['起步','进阶','挑战'];
  const topics=6, rounds=3;
  const groupStart=(level,topic)=>(level*topics+topic)*rounds;
  const coords=i=>({level:Math.floor(i/(topics*rounds)),topic:Math.floor(i/rounds)%topics,round:i%rounds});
  function progress(modules,storage) {
    const state={motion:null,sound:true},pending=new Set();
    let persistent=true;
    const ids=new Map(modules.map(m=>[m.id,new Set(m.lessons.map(q=>q.id))]));
    for(const m of modules)state[m.id]={done:[],current:null};

    // For sequential writes across tabs, read the latest progress *before* scoring.
    // A rejected save keeps both completed questions and pending fields in memory.
    function refresh(){
      try{
        const db=storage(), raw=db.getItem(key);
        if(raw===null)return db;
        const data=JSON.parse(raw);
        if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Unknown progress format');
        if(!pending.has('sound')&&typeof data.sound==='boolean')state.sound=data.sound;
        if(!pending.has('motion')&&typeof data.motion==='boolean')state.motion=data.motion;
        for(const m of modules){
          const incoming=data[m.id],valid=ids.get(m.id),local=state[m.id];
          if(!incoming)continue;
          if(Array.isArray(incoming.done)){
            const all=new Set(local.done);
            for(const id of incoming.done)if(valid.has(id))all.add(id);
            local.done=[...all];
          }
          if(!pending.has(m.id)&&(incoming.current===null||valid.has(incoming.current)))local.current=incoming.current;
        }
        return db;
      }catch{persistent=false;return null;}
    }
    function edit(field,apply){
      const db=refresh();
      pending.add(field);
      const result=apply();
      if(db){
        try{
          db.setItem(key,JSON.stringify(state));
          pending.clear();persistent=true;
        }catch{persistent=false;}
      }
      return result;
    }
    refresh();
    function done(m,i){return state[m.id].done.includes(m.lessons[i].id);}
    function score(m,level,topic){
      const start=groupStart(level,topic);
      return m.lessons.slice(start,start+rounds).filter(q=>state[m.id].done.includes(q.id)).length;
    }
    function stars(m){
      let count=0;
      for(let l=0;l<levels.length;l++)for(let t=0;t<topics;t++)if(score(m,l,t)===rounds)count++;
      return count;
    }
    function first(m,l,t){
      const start=groupStart(l,t);
      for(let r=0;r<rounds;r++)if(!done(m,start+r))return start+r;
      return start;
    }
    function nextIndex(m,i){
      const {level,topic}=coords(i);
      if(score(m,level,topic)<rounds)return first(m,level,topic);
      for(let j=1;j<=m.lessons.length;j++){
        const k=(i+j)%m.lessons.length;
        if(!done(m,k))return k;
      }
      return -1;
    }
    function enter(m,i){edit(m.id,()=>{state[m.id].current=m.lessons[i].id;});}
    function complete(m,i){
      return edit(m.id,()=>{
        const track=state[m.id],fresh=!done(m,i);
        if(fresh)track.done.push(m.lessons[i].id);
        const next=nextIndex(m,i);
        track.current=next<0?null:m.lessons[next].id;
        const {level,topic}=coords(i);
        return fresh&&score(m,level,topic)===rounds;
      });
    }
    function resume(m){
      const index=m.lessons.findIndex(q=>q.id===state[m.id].current);
      if(index>=0)return index;
      return Math.max(0,m.lessons.findIndex((q,i)=>!done(m,i)));
    }
    function sound(value){edit('sound',()=>{state.sound=value;});}
    function motion(value){edit('motion',()=>{state.motion=value;});}
    return {state,refresh,done,score,stars,first,enter,complete,nextIndex,resume,motion,sound,get persistent(){return persistent;}};
  }
  const core={key,levels,topics,rounds,groupStart,coords,progress};
  if(typeof module!=='undefined')module.exports=core;
  else root.Island={core,modules:[]};
})(globalThis);
