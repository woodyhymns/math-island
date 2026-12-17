// All clips are local complete phrases, including the direction and quantity words.
(function(root){
  'use strict';
  function feedbackKey(q,s,event){
    if(event.type==='success')return 'yes';
    if(q.kind==='build'&&event.type==='hint'&&event.limit)return s.mode===1?'full':'plus';
    if(event.type==='hint'){
      switch(q.kind){
        case 'ten':return s.n?10-q.a===s.n?'tenDone':'slots'+(10-q.a-s.n):'hint';
        case 'bridge':return s.n?10-q.a===s.n?'bridgeDone':'move'+(10-q.a-s.n):'hint';
        case 'minus':return !s.n?'hint':s.n===q.b?'minusDone':s.n<q.b?'minusLess':'minusMore';
        case 'groups':return !s.n?'hint':s.n*q.b===q.a?'groupsDone':s.n*q.b<q.a?'groupsMore':'groupsLess';
        case 'count':return s.layer?'slice':'hint';
        case 'top':return s.layer?'topBase':'hint';
        case 'turn':return s.rot?'turned':'hint';
        default:return 'hint';
      }
    }
    switch(q.kind){
      case 'combine':return 'again';
      case 'ten':return s.n?'slots'+(10-q.a-s.n):'empty';
      case 'minus':return s.n===q.b?'minusDone':s.n<q.b?'minusLess':'minusMore';
      case 'bridge':return s.n<10-q.a?'bridgeMore':'bridgeDone';
      case 'rows':return s.choice===q.a+q.b?'rows':'hint';
      case 'groups':return s.n*q.b<q.a?'groupsMore':'groupsLess';
      case 'build':return s.grid[s.bad]<q.target[s.bad]?'put':'fix';
      case 'count':return s.choice<q.target.reduce((x,y)=>x+y,0)?'countLess':'countMore';
      default:
        if(q.kind==='turn'&&!s.rot)return s.grid[s.bad]?'turnErase':'turnPaint';
        return s.grid[s.bad]?'erase':'paint';
    }
  }
  function fact(s){return 'times'+Math.min(s.rows,s.cols)+Math.max(s.rows,s.cols)}
  function create(data,render,player=()=>new Audio()){
    let active=null,failed=null;
    function stop(){
      const old=active;
      active=failed=null;
      if(old){
        old.media.onended=old.media.onerror=old.media.onplaying=old.media.ontimeupdate=null;
        old.media.pause();
        old.media.removeAttribute('src');
        old.media.load();
      }
      render(null,null,'');
    }
    function speak(id,channel,light=''){
      stop();
      if(!data.tracks[id])return;
      const media=player();
      const token={id,channel,light,media};
      active=token;
      function end(error){
        if(active!==token)return;
        stop();
        if(error){failed={id,channel,light};render(null,failed,'');}
      }
      function tick(){
        if(active!==token)return;
        const cues=data.times[id];
        const step=cues?.find(([start,end])=>media.currentTime>=start&&media.currentTime<end);
        render(channel,null,cues?(step?.[2]||''):light);
      }
      media.onended=()=>end(false);
      media.onerror=()=>end(true);
      media.onplaying=tick;
      media.ontimeupdate=tick;
      media.preload='auto';
      media.src='voice/'+id+'.mp3';
      render(channel,null,'');
      try{media.play().catch(()=>end(true));}catch{end(true)}
    }
    return {speak,stop,get active(){return active?.channel},get failed(){return failed}};
  }
  const api={feedbackKey,fact,create};
  if(typeof module!=='undefined')module.exports=api;
  else root.Island.voice=api;
})(globalThis);
