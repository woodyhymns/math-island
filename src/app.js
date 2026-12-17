(function(island) {
  'use strict';
  const {modules,art,core,voice,lines}=island;
  const {icon,logo,cover}=art;
  const {levels,topics,rounds,groupStart}=core;
  const outlet=document.querySelector('#app'), dialog=document.querySelector('dialog');
  document.querySelector('#meadow').innerHTML=art.landscape();
  const log=core.progress(modules,()=>window.localStorage);
  const maxStars=topics*levels.length;
  const prefersQuiet=matchMedia('(prefers-reduced-motion: reduce)');
  const compactTable=matchMedia(modules.find(m=>m.compactQuery)?.compactQuery||'not all');
  const motionOn=()=>log.state.motion??!prefersQuiet.matches;
  let mod,index,model,feedback,solved,savedFocus,earned;
  function button(action,text,cls='',extra='',tabIndex=0){
    return `<button type="button" tabindex="${tabIndex}" class="${cls}" data-do="${action}" ${extra}>${text}</button>`;
  }
  const glyph=d=>`<svg aria-hidden="true" class="ico" width="23" height="23" viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" fill="none">${d}</svg>`;
  const speaker=(on=true)=>glyph('<path d="M3 9h4l5-5v16l-5-5H3z"/>'+(on?'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>':'<path d="m16 9 6 6m0-6-6 6"/>'));
  const hand=glyph('<path d="M7 12V5a2 2 0 0 1 4 0v6-1a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v3c0 5-3 7-7 7-3 0-5-1-7-4l-3-5c-1-2 2-3 3-2l2 2"/>');
  const soundButton=()=>button('sound',speaker(log.state.sound)+'<span>声音'+(log.state.sound?'开':'关')+'</span>','pill sound',`role="switch" aria-checked="${log.state.sound}" aria-label="语音" title="${log.state.sound?'关闭声音':'打开声音'}"`);
  const retry=()=>'<button class="audio-error" data-do="retryvoice" hidden>没听清？点这里重试</button>';
  const mediaAttr=(channel,label)=>`data-channel="${channel}" data-label="${label}" aria-label="${label}" ${!log.state.sound&&channel!=='hint'?'disabled':''}`;
  const narrator=voice.create(lines,(channel,failed,light)=>{
    if(document.body.dataset.light!==light)document.body.dataset.light=light;
    for(const part of outlet.querySelectorAll('[data-channel]')){
      const playing=part.dataset.channel===channel;
      if(part.classList.contains('reading')===playing)continue;
      part.classList.toggle('reading',playing);
      part.setAttribute('aria-label',playing?'停止播放':part.dataset.label);
    }
    const warning=outlet.querySelector('.audio-error');
    if(warning)warning.hidden=!failed;
  });
  function audioBar(tool,table){
    const ask=tool?(table?'听口诀':'听讲解'):'听题';
    return `<div class="audio-bar" role="group" aria-label="语音帮助">
      ${button('listen',speaker()+'<span>'+ask+'</span>','read-aloud',mediaAttr('listen',ask))}
      ${button('how',hand+'<span>怎么玩</span>','read-aloud',mediaAttr('how','怎么玩'))}
      ${tool?'':button('hint',icon('bulb')+'<span>提示</span>','read-aloud hint-btn',mediaAttr('hint','提示')+(solved?' disabled':''))}
      </div>`+retry();
  }
  function guide(){
    if(mod.compactQuery)return compactTable.matches?'table':'matrix';
    return 'free';
  }
  function read(key,channel){
    if(!log.state.sound||document.hidden||dialog.open)return;
    const q=mod?.lessons[index];
    const id=lines.tasks[q?.id]?.[key]||lines.shared[key];
    let target='';
    if(key==='how'||key==='hint'){
      target=({combine:'fruit',minus:'fruit',ten:'slots',bridge:'yellow',rows:'rows',groups:'add',build:'grid',count:'layers',front:'edge',top:'edge',turn:'turn'})[q?.kind]||'';
    }
    if(key==='slots'||key.startsWith('slots')||key.startsWith('move'))target='slots';
    if(key==='put'||key==='plus')target='more';
    if(key==='fix')target='less';
    if(key==='paint'||key==='erase')target='bad';
    narrator.speak(id,channel,target);
  }
  function readOpening(){
    if(!mod)return;
    read(index===-1?guide():'ask',index===-1?'how':'listen');
  }
  function currentLine(){
    const q=mod?.lessons[index];
    if(feedback&&q)return voice.feedbackKey(q,model,feedback);
    return 'how';
  }
  window.addEventListener('pagehide',narrator.stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)narrator.stop()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')narrator.stop()});
  const toolButton=m=>button('tool-'+m.id,icon(m.toolIcon)+m.tool,'soft tool');
  const current=()=>core.coords(index===-1?log.resume(mod):index);
  function tiers(l,part='level'){
    return `<div class="tiers" role="group" aria-label="练习难度">${levels.map((label,j)=>button(part+'-'+j,
      `<span class="peaks" aria-hidden="true">${'<i></i>'.repeat(j+1)}</span>`+label,'tier',`aria-pressed="${j===l}"`)).join('')}</div>`;
  }
  function motionButton(){
    const on=motionOn();
    return button('motion','动效<span class="toggle" aria-hidden="true"></span>','pill motion',`role="switch" aria-label="动效" aria-checked="${on}" title="${on?'关闭动效':'开启动效'}"`);
  }
  function header(){
    const count=modules.reduce((n,m)=>n+log.stars(m),0);
    const brand=mod?`<div class="location">${button('home',icon('back',24)+'<span>首页</span>','pill back','aria-label="回到首页"')}<strong>${mod.title}</strong></div>`:
      `<span class="brand">${logo}数学小岛</span>`;
    return `<header>${brand}${mod&&index!==-1?tiers(current().level):''}
      <nav>${motionButton()}${button('record',icon('star',26)+`<b>${count} / ${maxStars*modules.length}</b><span>学习足迹</span>`,'pill stars','aria-label="学习足迹，已收集 '+count+' 颗星"')}
      ${soundButton()}${mod?'':button('parents',icon('book')+'<span>家长指南</span>','pill guide','aria-label="家长指南"')}</nav></header>
      ${log.persistent?'':'<p class="notice">无法保存进度，目前只在这次打开时记录。</p>'}`;
  }
  function home(){
    return `<main class="home"><h1 tabindex="-1"><svg width="41" height="42" aria-hidden="true" viewBox="0 0 41 42"><path d="M33 17 29 4M21 24 7 13m10 23L4 34" stroke="#ffb039" stroke-width="6" stroke-linecap="round"/></svg>今天想玩<span>什么<svg aria-hidden="true" viewBox="0 0 120 14"><path d="M4 10Q53-1 116 7" stroke="#ffd158" fill="none" stroke-width="7" stroke-linecap="round"/></svg></span>？${button('intro',speaker(),'intro',mediaAttr('intro','听听怎么玩'))}</h1>${retry()}
      <div class="cards">${modules.map(m=>{
        const n=log.stars(m), all=maxStars, last=log.state[m.id].current;
        const label=n===all?'再玩一次':last||log.state[m.id].done.length?'继续闯关':'开始闯关';
        return `<section class="card ${m.id}">
          <button type="button" tabindex="0" class="scene" data-do="start-${m.id}" aria-label="进入${m.title}">${cover(m.id)}</button>
          <div class="details"><div class="row"><h2>${m.title}</h2><span class="counter">${icon('star',23)}${n} / ${all}</span></div>
          <p>${m.tagline}</p><div class="actions">${button('start-'+m.id,label+icon('arrow'),'primary')}${toolButton(m)}</div></div>
        </section>`;
      }).join('')}</div></main>`;
  }
  function route(){
    const {level,topic,round}=current(), tool=index===-1;
    if(tool)return `<div class="route free">${button('start-'+mod.id,icon('back')+'回到闯关','soft tool')}</div>`;
    const buttons=Array.from({length:topics},(_,j)=>{
      const q=mod.lessons[groupStart(level,j)];
      const n=log.score(mod,level,j);
      return button('go-'+j,n===rounds?icon('star',27):j+1,
        'step '+(j===topic?'current':''),
        `aria-label="第 ${j+1} 关，${q.title}，已做 ${n} 题" ${j===topic?'aria-current="step"':''} title="${q.title}"`);
    }).join('');
    return `<div class="route"><div class="steps" role="group" aria-label="选择关卡">${buttons}</div>
      <div class="round-tag"><b>第 ${round+1} / ${rounds} 题</b><div class="dots" aria-label="本关完成 ${log.score(mod,level,topic)} 题">${[0,1,2].map(j=>`<i class="${log.done(mod,groupStart(level,topic)+j)?'filled':''}"></i>`).join('')}</div></div>
      ${button('shuffle',icon('swap',20)+'<span>换一题</span><b>'+(round+1)+' / 3</b>','quiet shuffle','aria-label="本关第 '+(round+1)+' 题，共 3 题，换一题"')}${toolButton(mod)}</div>`;
  }
  function lesson(){
    const tool=index===-1, q=mod.lessons[index];
    const table=tool&&!!mod.compactQuery;
    const description=table&&compactTable.matches?'先选排数，再点算式。':tool?mod.toolText:q.prompt;
    return `<main class="lesson ${tool?'explore':''} ${table?'facts':''}">
      ${route()}
      <section class="desk">
        <div class="task">${art.panorama(mod.id,solved)}
          <div class="task-copy"><h1 tabindex="-1">${tool?mod.toolTitle:q.title}</h1>
          <p>${description.replace(/(\d+ 个[红黄]苹果|\d+ ＋ \d+|\d+ 个苹果|\d+°)/g,'<span class="phrase">$1</span>')}</p></div>
        </div>
        ${tool?'':audioBar(false,false)}
        <div id="activity">${activity()}</div>
        ${tool?audioBar(true,table):''}
      </section></main>`;
  }
  function activity(){
    const board=mod.render(model,index,solved,button);
    if(index===-1)return board;
    const q=mod.lessons[index];
    const next=solved?log.nextIndex(mod,index):-1;
    const fb=feedback||{};
    const nextLabel=next<0?'':core.coords(next).level!==q.level?'去'+levels[core.coords(next).level]:core.coords(next).topic===q.topic?'下一题':'下一关';
    const badge=earned?'获得一颗星！':solved?'答对了！':'';
    const filled=log.score(mod,q.level,q.topic);
    return board+`<div class="response ${fb.type||''}">
          <div class="explain">${button('repeat',speaker(),'cue',mediaAttr('repeat','重听讲解'))}<span>${badge?'<b>'+badge+'</b>':''}${fb.msg||q.tip}${solved&&filled<rounds?'<small class="more">再完成 '+(rounds-filled)+' 题就能得星。</small>':''}</span></div>
          <div class="controls">${solved?
            button('again',icon('replay')+'重玩','quiet')+(next<0?button('record','查看足迹'+icon('star'),'primary'):button('next',nextLabel+icon('arrow'),'primary')):
            button('again',icon('replay')+'重来','quiet')+(q.check?button('check','检查'+icon('check'),'primary'):'')}</div>
          </div>`;
  }
  function render({redirect=false,animated=false,activityOnly=false}={}){
    const old=document.activeElement?.dataset?.do;
    document.documentElement.dataset.motion=motionOn()?'on':'off';
    document.body.className=(mod?'inside '+mod.id:'welcome')+(animated?' react':'');
    // A move, hint or retry cannot change the prompt, route, header or mascot.
    if(activityOnly)outlet.querySelector('#activity').innerHTML=activity();
    else outlet.innerHTML=header()+(mod?lesson():home());
    const target=redirect?'h1':solved&&animated?'[data-do="next"], .response [data-do="record"]':old?'[data-do="'+old+'"]':'';
    if(dialog.open&&savedFocus?.dataset.do){
      savedFocus=outlet.querySelector('[data-do="'+savedFocus.dataset.do+'"]');
    }
    if(target&&!dialog.open){
      let focus=outlet.querySelector(target);
      if(!focus&&outlet.querySelector('.tables'))focus=outlet.querySelector('.tablegrid button.sel');
      if(!focus||focus.disabled){
        const alternatives={add:'less',less:'add',undo:'clear',clear:'undo'};
        focus=outlet.querySelector('[data-do="'+alternatives[old]+'"]:enabled')||
          outlet.querySelector('.editable:enabled,.tile:enabled,.choice:enabled,.controls button:enabled')||outlet.querySelector('h1');
      }
      if(focus?.closest('.tablegrid,.rowpad')){
        for(const item of focus.parentElement.querySelectorAll('button'))item.tabIndex=item===focus?0:-1;
      }
      focus?.focus({preventScroll:true});
    }
    if(redirect)window.scrollTo(0,0);
    document.querySelector('#announcement').textContent=(earned?'获得一颗星！':solved?'答对了！':'')+(feedback?.msg||'');
  }
  compactTable.addEventListener('change',()=>{
    if(index!==-1||!mod?.compactQuery)return;
    narrator.stop();
    const wasInside=document.activeElement?.closest('.tables');
    render();
    if(wasInside&&!dialog.open)document.activeElement?.scrollIntoView({block:'nearest'});
  });
  function open(m,i){
    mod=m;index=i;feedback=null;solved=false;earned=false;
    if(m){
      model=m.initial(i);
      if(i!==-1)log.enter(m,i);
    }
    render({redirect:true});
    readOpening();
  }
  function records(l){
    return `${tiers(l,'showlevel')}<p>每关 3 题，完成得 1 颗星。各模块总星数包含三档。</p>
      ${modules.map(m=>`<section class="record ${m.id}"><div class="row"><h3>${m.title}</h3><b>共 ${log.stars(m)} / ${maxStars} 星</b></div>
      <div class="list">${Array.from({length:topics},(_,j)=>{
        const q=m.lessons[groupStart(l,j)], n=log.score(m,l,j);
        return button('pick-'+m.id+'-'+groupStart(l,j),`<span>${j+1}. ${q.title}</span>`+(n===rounds?icon('star')+'<span class="sr">已完成</span>':'<small>'+n+' / 3</small>'),'entry');
      }).join('')}</div></section>`).join('')}
      <p class="small">${log.persistent?'只记录本机完成情况。自由探索不计星。':'进度只在本次打开时保留。'}</p>`;
  }
  function showDialog(name){
    const parents=name==='parents';
    savedFocus=document.activeElement;
    dialog.innerHTML=`<div class="dialog-top"><h2 id="dialog-title">${parents?'家长指南':'学习足迹'}</h2>
      ${button('close',icon('close'),'close','aria-label="关闭" autofocus')}</div>
      <div class="dialog-body">${parents?`
      <h3>从孩子会的地方开始</h3><p>假设孩子约 6–8 岁、能数到 10。可以帮忙读题。先动手摆，试着讲一讲方法，再换一题。</p>
      <h3>一次只练一小组</h3><p>点上方的「起步、进阶、挑战」换难度，点数字换关卡。每关 3 题，做完得 1 颗星。换题保留已答对的记录，未完成的摆放会重置。星星不代表已掌握。</p>
      <h3>一起试一试</h3><p>请孩子用瓶盖摆出 8 加 5，问“移了几个？总数变了吗？”再用真积木搭出小台阶，看看从上面能看到几格。</p>
      <h3>听题和提示</h3><p>点进关卡会自动读题。点喇叭重听，播放中再点可停止。点小手听玩法，点灯泡听提示。换题或动手操作会打断上一句。九九表可点算式听口诀。语音是预先合成的普通话，离线可播，不录音。顶部喇叭可关闭声音，本浏览器会记住选择。</p>
      <h3>动效与保存</h3><p>顶部可以开关动效。首次打开时跟随系统的减少动态效果设置。每次答对都会记录。本候选的进度和开关只保存在本浏览器，与旧版本分开，各自从零起步。移动文件或清理浏览数据可能使记录消失。</p>`:records(mod?current().level:0)}</div>`;
    dialog.showModal();
    dialog.scrollTop=0;
  }
  dialog.addEventListener('close',()=>{if(savedFocus?.isConnected)savedFocus.focus({preventScroll:true});});
  dialog.addEventListener('click',e=>{if(e.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  }});
  prefersQuiet.addEventListener('change',()=>{if(log.state.motion===null){narrator.stop();render();}});
  // Arrow keys move focus without committing a different pair. Tab leaves each pad.
  outlet.addEventListener('keydown',e=>{
    const pad=e.target.closest('.rowpad,.tablegrid');
    if(!pad||e.altKey||e.metaKey||e.shiftKey)return;
    const buttons=Array.from(pad.querySelectorAll('button'));
    const from=buttons.indexOf(e.target);
    if(from<0)return;
    const width=buttons.filter(b=>b.offsetTop===buttons[0].offsetTop).length;
    const col=from%width;
    let to=from;
    switch(e.key){
      case 'ArrowLeft': if(col)to--;break;
      case 'ArrowRight': if(col<width-1&&from+1<buttons.length)to++;break;
      case 'ArrowUp': if(from>=width)to-=width;break;
      case 'ArrowDown': if(from+width<buttons.length)to+=width;break;
      case 'Home': to=e.ctrlKey?0:from-col;break;
      case 'End': to=e.ctrlKey?buttons.length-1:Math.min(buttons.length-1,from+width-1-col);break;
      default:return;
    }
    e.preventDefault();
    for(const b of buttons)b.tabIndex=-1;
    buttons[to].tabIndex=0;
    buttons[to].focus({preventScroll:true});
    buttons[to].scrollIntoView({block:'nearest'});
  });
  // Some touch engines synthesize a button click even when the finger landed in a
  // gutter. Compare both raw touch points with the hit-tested button before acting.
  let touch=null;
  function targetAt(point){
    return document.elementFromPoint(point.clientX,point.clientY)?.closest('button[data-do]')||null;
  }
  document.addEventListener('touchstart',e=>{
    touch=null;
    touch={start:e.touches.length===1?targetAt(e.touches[0]):null,end:null,time:e.timeStamp};
  },{capture:true,passive:true});
  document.addEventListener('touchend',e=>{
    if(touch){touch.end=targetAt(e.changedTouches[0]);touch.time=e.timeStamp;}
  },{capture:true,passive:true});
  document.addEventListener('touchcancel',()=>{touch=null;},{passive:true});
  document.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')touch=null;},true);
  document.addEventListener('click',e=>{
    const el=e.target.closest('button[data-do]');
    const last=touch;
    touch=null;
    if(!el||el.disabled)return;
    if(last&&e.detail>0&&e.timeStamp-last.time<800&&
      (last.start!==el||last.end!==el))return;
    const action=el.dataset.do;
    const [kind,id,num]=action.split('-');
    if(kind==='retryvoice'){
      const bad=narrator.failed;
      if(bad&&log.state.sound)narrator.speak(bad.id,bad.channel,bad.light);
      return;
    }
    if(el.dataset.channel&&el.dataset.channel===narrator.active){narrator.stop();return;}
    narrator.stop();
    if(kind==='sound'){
      log.sound(!log.state.sound);render();
      if(log.state.sound){if(!mod)read('intro','intro');else if(solved)read('yes','repeat');else readOpening();}
      return;
    }
    if(kind==='intro')return read('intro','intro');
    if(kind==='listen'){
      if(index===-1)return read(mod.compactQuery?voice.fact(model):'freehint','listen');
      return read('ask','listen');
    }
    if(kind==='how')return read(index===-1?guide():mod.lessons[index].kind==='build'&&model.mode<0?'freehint':'how','how');
    if(kind==='repeat')return read(currentLine(),'repeat');
    if(['home','start','next','pick','level','go'].includes(kind))log.refresh();
    if(kind==='motion'){log.motion(!motionOn());return render();}
    if(kind==='close')return dialog.close();
    if(kind==='record'||kind==='parents'){
      el.focus({preventScroll:true});
      const before=JSON.stringify(log.state);
      log.refresh();
      if(before!==JSON.stringify(log.state))render();
      return showDialog(kind);
    }
    if(kind==='showlevel'){
      dialog.querySelector('.dialog-body').innerHTML=records(+id);
      dialog.querySelector('[data-do="'+action+'"]').focus({preventScroll:true});
      return;
    }
    if(kind==='home')return open(null);
    if(['start','tool','pick'].includes(kind)){
      const m=modules.find(x=>x.id===id);
      if(dialog.open)dialog.close();
      const at=core.coords(+num);
      return open(m,kind==='tool'?-1:kind==='pick'?log.first(m,at.level,at.topic):log.resume(m));
    }
    const {level,topic,round}=current();
    if(kind==='level')return level===+id?undefined:open(mod,log.first(mod,+id,topic));
    if(kind==='go')return topic===+id?undefined:open(mod,log.first(mod,level,+id));
    if(kind==='shuffle')return open(mod,groupStart(level,topic)+(round+1)%rounds);
    if(kind==='again')return open(mod,index);
    if(kind==='next'){
      const next=log.nextIndex(mod,index);
      if(next<0){render();return showDialog('record');}
      return open(mod,next);
    }
    if(solved)return;
    const bad=model.bad;
    feedback=mod.act(model,index,action);
    if(kind==='mode')model.bad=bad;
    if(feedback&&kind==='cell')feedback.limit=true;
    if(feedback?.type==='success'){
      solved=true;earned=log.complete(mod,index);
    }
    render({animated:!!feedback,activityOnly:!solved});
    if(index===-1&&mod.compactQuery){
      if(kind==='fact'||kind==='swap')read(voice.fact(model),'listen');
      document.querySelector('#announcement').textContent=outlet.querySelector('.equation').textContent+'，'+outlet.querySelector('.caption').textContent;
    }
    if(feedback){
      if(index===-1)read(model.mode===1?'full':'plus','listen');
      else read(currentLine(),kind==='hint'?'hint':'repeat');
      const bar=outlet.querySelector('.response');
      if(bar&&bar.getBoundingClientRect().bottom>innerHeight)bar.scrollIntoView({block:'nearest'});
    }
  });
  render();
})(Island);
