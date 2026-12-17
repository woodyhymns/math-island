(function(root){
  'use strict';
  // Each column of three prompts practices the same strategy at a new difficulty.
  const sets=[
    ['combine','苹果合起来',[[3,2],[2,2],[2,4], [4,3],[5,3],[4,5], [6,4],[3,6],[7,3]]],
    ['ten','凑成十',[9,8,7, 6,5,4, 3,2,1].map(a=>[a,10])],
    ['minus','拿走一些',[[5,1],[6,3],[8,2], [10,4],[12,2],[14,3], [13,5],[14,6],[16,9]]],
    ['bridge','先凑十，再相加',[[9,2],[9,4],[9,7], [8,5],[8,6],[7,5], [6,7],[5,8],[5,9]]],
    ['rows','一共有几个',[[2,3],[2,4],[3,2], [3,4],[3,5],[4,3], [4,6],[5,5],[6,4]]],
    ['groups','分成几排',[[6,3],[6,2],[8,4], [12,3],[20,5],[15,3], [20,4],[30,6],[36,6]]]
  ];
  function solve(q){
    switch(q.kind){
      case 'combine':case 'bridge':return q.a+q.b;
      case 'ten':return q.b-q.a;
      case 'minus':return q.a-q.b;
      case 'rows':return q.a*q.b;
      case 'groups':return q.a/q.b;
    }
  }
  function rhyme(a,b){
    const cn='零一二三四五六七八九',p=a*b;
    return cn[Math.min(a,b)]+cn[Math.max(a,b)]+(p<10?'得'+cn[p]:(p>10&&p<20?'':cn[Math.floor(p/10)])+'十'+(p%10?cn[p%10]:''));
  }
  function question(topic,level,round){
    const [kind,title,pairs]=sets[topic], [a,b]=pairs[level*3+round];
    const q={id:[kind,level,round].join('.'),kind,title,a,b,topic,level,round};
    const ans=solve(q), need=10-a;
    const prompts=[
      [`${a} 个红苹果，${b} 个黄苹果，一共有几个？`,'点苹果做记号，再选出总数。',`先数 ${a} 个红苹果，再从 ${a+1} 接着数黄苹果。`,`合起来正好有 ${ans} 个苹果！`],
      [`已经有 ${a} 个红苹果，再放几个就满 10 个？`,'点空格放黄苹果，放好后点检查。',a>=5?`第二行有 ${a-5} 个苹果，数一数空格。`:'先填满第一行，再放满第二行。',`满一框了！${a} 和 ${ans} 正好凑成 10。`],
      [`有 ${a} 个苹果，拿走 ${b} 个，还剩几个？`,`点苹果拿走或放回，只数留下的苹果。`,a>10&&ans<10?`先拿走第二框的 ${a-10} 个，再从第一框拿走 ${10-ans} 个。`:'每拿走一个，剩下的就少一个。',`拿走 ${b} 个以后，还剩 ${ans} 个！`],
      [`算一算 ${a} ＋ ${b}，可以先凑十。`,'点黄苹果移到第一框，再选出总数。',`第一框空着 ${need} 格，从第二框移过去 ${need} 个。`,`一框 10 个，另一框 ${ans-10} 个，一共 ${ans} 个。`],
      [`${a} 排苹果，每排 ${b} 个，一共有几个？`,'点一排做记号，再选出总数。',`点一排加 ${b}，一共加 ${a} 次。`,`${a} 个 ${b} 相加，一共 ${ans} 个。`],
      [`${a} 个苹果，每排放 ${b} 个，能放几排？`,'一排一排地放，摆好后点检查。',`每次多 ${b} 个，从 ${b} 开始数，数到 ${a} 为止。`,`正好 ${ans} 排！每排 ${b} 个，合起来是 ${a} 个。`]
    ];
    [q.prompt,q.tip,q.hint,q.why]=prompts[topic];
    q.check=kind==='ten'||kind==='groups';
    if(!q.check){
      const shift=(topic*3+level+round*3+2)%4;
      const alt=kind==='rows'&&a+b!==ans?a+b:ans+2;
      const opts=[ans,ans-1,ans+1,alt===ans-1||alt===ans+1?ans+2:alt];
      q.options=opts.slice(shift).concat(opts.slice(0,shift));
    }
    return q;
  }
  const lessons=[0,1,2].flatMap(l=>sets.flatMap((_,t)=>[0,1,2].map(r=>question(t,l,r))));
  const initial=()=>({marks:[],removed:[],filled:[],moved:[],n:0,choice:null,rows:3,cols:4});
  function transfer(s,q,pos,remove){
    const j=s.filled.indexOf(pos);
    if(remove||j!==-1){
      if(s.n){
        const k=j===-1?s.n-1:j;
        s.filled.splice(k,1);s.moved.splice(k,1);
      }
    }else if(s.n<10-q.a){
      let slot=q.a;
      while(s.filled.includes(slot))slot++;
      if(q.kind==='bridge'){
        let from=9+q.b;
        while(s.moved.includes(from))from--;
        if(s.moved.includes(pos))return;
        s.moved.push(pos>=10?pos:from);
      }
      s.filled.push(pos>=q.a&&pos<10?pos:slot);
    }
    s.n=s.filled.length;
  }
  function act(s,i,action){
    const [key,val]=action.split('-'), n=Number(val);
    if(i===-1){
      if(key==='swap')[s.rows,s.cols]=[s.cols,s.rows];
      if(key==='row')s.rows=n;
      if(key==='fact')[s.rows,s.cols]=[Math.floor(n/10),n%10];
      return;
    }
    const q=lessons[i], {a,b,kind}=q,answer=solve(q);
    if(key==='hint'){
      let msg=q.hint;
      if((kind==='bridge'||kind==='ten')&&s.n){
        const left=10-a-s.n;
        if(left)msg=kind==='bridge'?`第一框还空着 ${left} 格，再移 ${left} 个黄苹果。`:`还有 ${left} 个空格，继续放黄苹果吧。`;
        else msg=kind==='bridge'?'第一框满了！从 10 接着数第二框的苹果。':'满一框了！数数黄苹果，再点检查。';
      }
      if(kind==='minus'&&s.n){
        msg=s.n===b?'拿走的个数正好。只数没有斜线的苹果。':s.n<b?`已经拿走 ${s.n} 个，还要拿走 ${b-s.n} 个。`:`已经拿走 ${s.n} 个，多拿了 ${s.n-b} 个。试试放回去。`;
      }
      if(kind==='groups'&&s.n){
        msg=s.n===answer?'正好分完了。数数有几排，再点检查。':s.n<answer?`已经摆了 ${s.n*b} 个，还有 ${a-s.n*b} 个没摆。`:`多摆了 ${s.n*b-a} 个，试试撤掉一排。`;
      }
      return {type:'hint',msg};
    }
    s.choice=null;
    if(key==='mark'){
      if(s.marks.includes(n))s.marks=s.marks.filter(x=>x!==n);
      else s.marks.push(n);
      return;
    }
    if(kind==='minus'&&['take','add','less'].includes(key)){
      if(key==='take'){
        if(s.removed.includes(n))s.removed=s.removed.filter(x=>x!==n);
        else if(n>=0&&n<a)s.removed.push(n);
      }else if(key==='less')s.removed.pop();
      else if(s.removed.length<a){
        let pos=a-1;
        while(s.removed.includes(pos))pos--;
        s.removed.push(pos);
      }
      s.n=s.removed.length;
      return;
    }
    if(['spot','add','less'].includes(key)){
      if(kind==='ten'||kind==='bridge')transfer(s,q,n,key==='less');
      else s.n=Math.max(0,Math.min(6,s.n+(key==='add'?1:-1)));
      return;
    }
    if(key!=='answer'&&key!=='check')return;
    const value=q.check?s.n:n;
    s.choice=value;
    if(value===answer){
      if(kind==='minus'&&s.n!==b){
        s.removed=Array.from({length:b},(_,j)=>a-1-j);
        s.n=b;
      }
      if(kind==='bridge')while(s.n<10-a)transfer(s,q);
      return {type:'success',msg:q.why};
    }
    const msg={
      combine:value<answer?'选的数小了。看看有没有漏掉的苹果。':'选的数大了。每个苹果只数一次。',
      ten:s.n?`还有 ${answer-s.n} 个空格。试着再放一些黄苹果。`:'找找十格框里哪里还是空的，点一点放入苹果。',
      minus:s.n!==b?`现在拿走了 ${s.n} 个，试着拿走 ${b} 个再数。`:'带斜线的已经拿走了，只数留下的。',
      bridge:s.n<10-a?'第一框还没满，移几个黄苹果试试。':`从 10 接着数，第二框还有 ${b-s.n} 个。`,
      rows:value===a+b?`${a} 是排数，每排 ${b} 个。把 ${a} 个 ${b} 加起来试试。`:`每排 ${b} 个，点亮一排就加 ${b}。`,
      groups:`现在有 ${s.n*b} 个，`+(s.n<answer?'再加一排试试。':`超过 ${a} 了，试着撤掉一排。`)
    }[kind];
    return {type:'error',msg};
  }
  function render(s,i,solved,btn){
    const {icon,apple}=root.Island.art;
    if(i===-1)return table(s,btn,icon,apple);
    const q=lessons[i], {a,b,kind}=q,lock=solved?'disabled':'';
    const blank='<em>'+(solved?solve(q):'?')+'</em>';
    let eq=`${a} ${kind==='rows'?'×':kind==='minus'?'−':'＋'} ${b} ＝ ${blank}`;
    let board='',controls='',pair=false;
    function mover(less,more,max){
      return `<div class="mover">${btn('less',icon('minus',20)+less,'soft',solved||!s.n?'disabled':'')}${btn('add',icon('plus',20)+more,'soft',solved||s.n===max?'disabled':'')}</div>`;
    }
    function frame(start){
      return '<div class="frame">'+Array.from({length:10},(_,j)=>{
        const pos=start+j,red=pos<a;
        let full=red;
        if(kind==='combine')full=pos<a+b;
        if(kind==='ten'||kind==='bridge')full=start===0?red||s.filled.includes(pos):j<b&&!s.moved.includes(pos);
        const mark=s.marks.indexOf(pos);
        const item=full?apple(!red):'';
        if(kind==='combine'&&full)return btn('mark-'+pos,item+(mark>=0?`<b>${mark+1}</b>`:''),'cell fruit '+(red?'red-fruit ':'gold-fruit ')+(mark>=0?'marked':''),`${lock} aria-pressed="${mark>=0}" aria-label="第 ${pos+1} 格，${red?'红':'黄'}苹果"`);
        if((kind==='ten'||kind==='bridge')&&!red&&(!start||full)){
          const label=kind==='ten'?(full?'取回':'放入')+'一个黄苹果':start||!full?'移到第一框':'移回第二框';
          return btn('spot-'+pos,item||icon('plus',23),'cell editable',`${solved||(start&&s.n===10-a)?'disabled':''} aria-label="${label}，第 ${j+1} 格"`);
        }
        if(kind==='minus'&&full){
          const out=s.removed.includes(pos);
          return btn('take-'+pos,item,'cell fruit'+(out?' removed':''),`${lock} aria-pressed="${out}" aria-label="第 ${pos+1} 个苹果，${out?'放回':'拿走'}"`);
        }
        return `<span class="cell">${item}</span>`;
      }).join('')+'</div>';
    }
    if(kind==='combine')board=frame(0);
    if(kind==='ten'){board=frame(0);eq=`${a} ＋ ${blank} ＝ 10`;controls=mover('取回一个','放一个',10-a);}
    if(kind==='minus'){pair=a>10;board=frame(0)+(pair?frame(10):'');controls=mover('放回一个','拿走一个',a);}
    if(kind==='bridge'){pair=true;board=frame(0)+frame(10);controls=mover('移回一个','移过去',10-a);}
    if(kind==='rows'||kind==='groups'){
      const n=kind==='rows'?a:s.n;
      board='<div class="arrays" style="--rows:'+n+'">'+Array.from({length:n},(_,j)=>{
        const row=apple(false).repeat(b);
        return kind==='rows'?btn('mark-'+j,row,'apple-row '+(s.marks.includes(j)?'marked':''),`${lock} aria-pressed="${s.marks.includes(j)}" aria-label="第 ${j+1} 排，${b} 个苹果"`):'<div class="apple-row">'+row+'</div>';
      }).join('')+(!n?'<span class="empty-row">点「加一排」开始摆</span>':'')+'</div>';
      if(kind==='groups'){eq=`${blank} × ${b} ＝ ${a}`;controls=mover('撤一排','加一排',6);}
    }
    let status=['标记了 '+s.marks.length+' 个','放了 '+s.n+' 个黄苹果','已拿走 '+s.n+' 个','已移动 '+s.n+' 个','标记了 '+s.marks.length+' 排','已放 '+s.n+' 排'][q.topic];
    if(solved){
      const ans=solve(q);
      status=[`红苹果 ${a} 个，黄苹果 ${b} 个`,'满满一框，正好十个',`还剩 ${ans} 个`,`10 ＋ ${ans-10} ＝ ${ans}`,Array(a).fill(b).join(' ＋ ')+' ＝ '+ans,`${ans} 排，每排 ${b} 个`][q.topic];
    }
    const choices=q.options?`<div class="choices">${q.options.map(v=>btn('answer-'+v,v,'choice '+(s.choice===v?(solved?'right':'wrong'):''),lock)).join('')}</div>`:'';
    return `<div class="workspace"><div class="manip ${pair?'pair':kind==='groups'?'group-board':''}">${board}</div>
      <div class="answer-area"><div class="equation">${eq}</div><strong class="caption">${status}</strong>${controls}${choices}</div></div>`;
  }
  // The same ordered pair (rows, apples per row) drives both layouts.
  const compactQuery='(max-width: 599px), (max-width: 979px) and (max-height: 520px)';
  function table(s,btn,icon,apple){
    const nums=[1,2,3,4,5,6,7,8,9], {rows:r,cols:c}=s;
    const compact=root.matchMedia(compactQuery).matches;
    function product(a,b){
      const selected=a===r&&b===c;
      const label=compact?`<small>${a} × ${b}</small><b>${a*b}</b>`:a*b;
      return btn('fact-'+(10*a+b),label,selected?'sel':!compact&&(a===r||b===c)?'line':'',
        `aria-label="${a} 乘 ${b} 等于 ${a*b}，${a} 排，每排 ${b} 个" aria-pressed="${selected}"`,selected?0:-1);
    }
    const panel=compact?`
      <div class="factor-pick">
        <div class="pick-title"><span>选排数</span><b>${r} 排</b></div>
        <div class="rowpad" role="group" aria-label="选排数">${nums.map(a=>btn('row-'+a,a,
          a===r?'sel':'',`aria-label="${a} 排" aria-pressed="${a===r}"`,a===r?0:-1)).join('')}</div>
      </div>
      <div class="product-pick">
        <div class="pick-title"><span>选每排的个数</span><b>每排 ${c} 个</b></div>
        <div class="tablegrid" role="group" aria-label="${r} 排，选择每排个数">${nums.map(b=>product(r,b)).join('')}</div>
      </div>`:`
      <div class="tablegrid" role="group" aria-label="九九乘法表，先看左边的排数，再看上方每排的个数">
        <span>×</span>${nums.map(n=>`<span class="${c===n?'sel':''}">${n}</span>`).join('')}
        ${nums.map(a=>`<span class="${a===r?'sel':''}">${a}</span>`+nums.map(b=>product(a,b)).join('')).join('')}
      </div>`;
    return `<div class="workspace tables ${compact?'compact':'matrix'}">
      ${panel}
      <section class="answer-area">
        <div class="summary"><div class="equation">${r} × ${c} ＝ ${r*c}</div>
        <strong class="caption">${r} 排，每排 ${c} 个 · ${rhyme(r,c)}</strong></div>
        ${btn('swap',icon('swap')+'交换行和列','soft')}
        <div class="array-box"><div class="abacus" aria-hidden="true" style="--cols:${c};--extent:${Math.max(r,c)}">${Array.from({length:r},(_,j)=>apple(j%2).repeat(c)).join('')}</div></div>
      </section></div>`;
  }
  const numbers={id:'number',title:'数与运算',tagline:'数苹果，凑成十，找找乘法的规律。',tool:'九九表',toolIcon:'table',
    toolTitle:'九九乘法表',toolText:'点一个格子，看苹果排成几排。交换行和列，总数会变吗？',compactQuery,lessons,initial,act,render,solve,rhyme};
  if(typeof module!=='undefined')module.exports=numbers;
  else root.Island.modules.push(numbers);
})(globalThis);
