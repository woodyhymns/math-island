(function(root){
  'use strict';
  // Heights in three rows, from the back of the board to its front.
  const banks=[
    ['stair','搭个小台阶',[
      '000 000 120','000 000 021','000 000 112',
      '000 000 123','000 000 321','000 010 022',
      '000 020 123','000 120 233','000 021 321']],
    ['corner','拐弯的小楼',[
      '000 100 110','000 001 011','000 010 110',
      '000 200 111','000 002 112','000 011 210',
      '001 002 123','100 200 321','000 022 131']],
    ['count','藏起来的积木',[
      '000 010 121','000 011 112','000 120 211',
      '110 121 011','011 120 221','010 222 111',
      '111 131 111','121 231 110','112 133 211']],
    ['top','从上面看',[
      '000 010 111','000 002 011','000 210 010',
      '100 110 021','001 021 110','111 020 010',
      '010 132 101','200 131 120','011 120 231']],
    ['front','从正面看',[
      '000 000 121','000 000 012','000 000 211',
      '000 032 110','000 201 112','000 013 220',
      '321 110 101','102 231 110','132 211 102']],
    ['turn','在脑海里转一转',[
      '000 000 110','000 001 011','000 100 211',
      '001 011 120','110 100 210','000 112 010',
      '010 211 100','100 121 101','110 021 001']]
  ];
  const zeros=()=>Array(9).fill(0);
  const rotate=grid=>grid.map((_,i)=>grid[3*(2-i%3)+Math.floor(i/3)]);
  function turn(grid,n){
    for(let j=0;j<n;j++)grid=rotate(grid);
    return grid;
  }
  const footprint=grid=>grid.map(h=>Number(h>0));
  const heights=grid=>[0,1,2].map(c=>Math.max(grid[c],grid[c+3],grid[c+6]));
  function front(grid){
    const cols=heights(grid);
    return grid.map((_,i)=>Number(cols[i%3]>=3-Math.floor(i/3)));
  }
  const sum=grid=>grid.reduce((a,b)=>a+b,0);
  function solve(q){
    if(q.kind==='count')return sum(q.target);
    if(q.kind==='front')return front(q.target);
    if(q.kind==='top')return footprint(q.target);
    if(q.kind==='turn')return footprint(turn(q.target,q.turns));
    return q.target.slice();
  }
  function question(topic,level,round){
    const [slug,title,shapes]=banks[topic];
    const target=shapes[level*3+round].replaceAll(' ','').split('').map(Number);
    const kind=topic<2?'build':slug;
    const turns=level===2?2:1;
    const q={id:[slug,level,round].join('.'),kind,title,topic,level,round,target,turns,check:kind!=='count'};
    const layers=[1,2,3].slice(0,Math.max(...target)).map(z=>target.filter(h=>h>=z).length);
    const split=layers.join(' ＋ '), total=sum(target);
    const prompts=[
      ['照着左边的台阶，搭一个一样的。','点方格搭积木。数字是这一摞的高度。','先找标着「前」的边，从前排开始搭。',`前排从左到右有 ${target.slice(6).join('、')} 块。`],
      [layers.length===1?'照着左边搭，看看哪里拐了弯。':'先搭底层，再找出哪里要叠高。','照着左边搭。选「拿走」可以改。','先看底层的拐角，再看每一摞的高度。',`底层占 ${layers[0]} 格，整个造型有 ${total} 块。`],
      ['这里一共有几块积木？被挡住的也要数。','转一转，或分层看。选出所有积木的总数。','一层一层地数，再把每层的数量加起来。',`从下往上数，${split} ＝ ${total} 块。`],
      ['从正上方看，哪些格子有积木？','点格子涂色，再点一次取消。注意「前」的位置。','上下叠在一起只占一格。只看底层试试。',`有 ${layers[0]} 摞，从上面看就占 ${layers[0]} 格。`],
      ['站在「前」这一边，涂出正面看到的形状。','从底边往上涂。前后重合时，看最高的一摞。','从左往右看，每列都找出最高的一摞。',`从左到右，三列的高度是 ${heights(target).join('、')} 块。`],
      [`从上方看，顺时针转 ${turns*90}°，涂出转后的俯视图。`,'先想一想，再点「转给我看」试试。',turns===1?'原来的前排会转到左边，左边的一列会转到后排。':'转半圈，前后、左右都要对调。',turns===1?'转四分之一圈，前排到了左边，左列到了后排。':'转半圈，前排到了后面，左列到了右边。']
    ];
    [q.prompt,q.tip,q.hint,q.why]=prompts[topic];
    if(kind==='count'){
      const shift=(round+2*level+1)%4;
      q.options=Array.from({length:4},(_,k)=>total+((k+shift)%4)-2);
    }
    return q;
  }
  const lessons=[0,1,2].flatMap(l=>banks.flatMap((_,t)=>[0,1,2].map(r=>question(t,l,r))));
  const initial=()=>({grid:zeros(),undo:[],mode:1,bad:-1,rot:0,layer:0,choice:null});
  const where=(i,kind)=>(kind==='front'?['最上层','中间层','最下层']:['后排','中排','前排'])[Math.floor(i/3)]+['左边','中间','右边'][i%3];
  function act(s,i,action){
    const q=lessons[i], build=!q||q.kind==='build';
    const [key,v]=action.split('-'), n=Number(v);
    s.bad=-1;
    if(s.undo.length>60)s.undo.shift();
    if(key==='hint'){
      let msg=q.hint;
      if(q.kind==='top'&&s.layer)msg='现在只显示底层。哪一格有积木，就涂哪一格。';
      if(q.kind==='turn'&&s.rot)msg='现在已转好。找出每一摞积木所在的格子。';
      if(q.kind==='count'&&s.layer)msg='先数这一层，再把它和其他层的块数加起来。';
      return {type:'hint',msg};
    }
    if(key==='cell'){
      const value=s.grid[n];
      if(build&&((value===0 && s.mode<0)||(value===3 && s.mode>0))){
        const msg=value?'这摞已经有 3 块了。试试别的格子。':'这里还是空的。选「放上」再搭。';
        if(!q)s.message=msg;
        return {type:'hint',msg};
      }
      s.undo.push(s.grid.slice());
      s.grid[n]=build?value+s.mode:1-value;
      if(build)s.layer=0;
      s.message='';
    }
    if(key==='mode'){s.mode=n===0?-1:1;s.message='';}
    if(key==='clear'){s.undo.push(s.grid.slice());s.grid=zeros();s.message='';}
    if(key==='undo'&&s.undo.length){s.grid=s.undo.pop();s.message='';}
    if(key==='rotate'){
      if(!q){
        s.undo.push(s.grid.slice());
        s.grid=rotate(s.grid);
        s.message='';
      }else s.rot=q.kind==='turn'?q.turns-s.rot:(s.rot+1)%4;
    }
    if(key==='layer')s.layer=n;
    if(key==='base')s.layer=s.layer?0:1;
    if(key==='answer'){
      s.choice=n;
      if(n===solve(q)){s.layer=0;return {type:'success',msg:q.why};}
      s.layer=1;
      return {type:'error',msg:n<solve(q)?'还不够。先数底层，再数上面的每一层。':'选的数大了。按层数一数，每块只算一次。'};
    }
    if(key==='check'){
      const expected=solve(q);
      const j=expected.findIndex((h,k)=>h!==s.grid[k]);
      if(j<0){
        s.layer=0;if(q.kind==='turn')s.rot=q.turns;
        return {type:'success',msg:q.why};
      }
      s.bad=j;
      if(build)s.layer=0;
      const more=expected[j]>s.grid[j];
      return {type:'error',msg:(q.kind==='turn'&&!s.rot?'想想转动后，':'')+'看'+where(j,q.kind)+'的格子，'+(build?(more?'这里还要再放积木。':'这里搭高了，拿走一块试试。'):(more?'这里也能看到积木，试着涂上。':'这里看不到积木，试着取消涂色。'))};
    }
  }
  function cameraTop(grid){
    return Math.min(76,...grid.map((n,j)=>132+(j%3+Math.floor(j/3))*20.4-n*43.6));
  }
  function scene(grid,caption,layer=0,top=cameraTop(grid)){
    const w=40, h=w*.51, rise=w*1.09;

    const order=[0,1,3,2,4,6,5,7,8];
    const place=i=>[160+(i%3-Math.floor(i/3))*w,156+(i%3+Math.floor(i/3))*h];
    let paths=order.map(i=>{
      const [x,y]=place(i);
      return `<path d="M${x} ${y-h}l40 ${h}-40 ${h}-40 -${h}Z" fill="${i%2?'#d2e5f4':'#deedf8'}" stroke="#95b7cc" stroke-width="1.6" stroke-linejoin="round"/>`;
    }).join('');
    for (const i of order){
      const [x,y]=place(i);
      for(let z=1;z<=grid[i];z++){
        if(!layer||layer===z)paths+=root.Island.art.cube(x,y-(layer?1:z)*rise,w,[0,3,2][z-1]);
      }
    }
    return `<figure><figcaption>${caption}</figcaption><svg role="img" aria-label="${caption}，靠近前边的一排在左下方" viewBox="23 ${top} 274 ${287-top}">
      <path d="M40 199.8l120 61.2 120-61.2v10l-120 61.2-120-61.2Z" fill="#96b6d4" transform="translate(0 -3)"/>
      ${paths}<g transform="translate(95 245) rotate(27)"><path d="M-58-11H70" stroke="#216aac" stroke-width="6" stroke-linecap="round"/>
      <text text-anchor="middle" y="16" font-size="27" font-weight="900" fill="#114b82">前</text></g></svg></figure>`;
  }
  function render(s,i,solved,btn){
    const {icon}=root.Island.art;
    const tool=i===-1,q=lessons[i], kind=tool?'build':q.kind;
    const locked=solved?'disabled':'';
    const model=tool?s.grid:turn(q.target,s.rot);
    if(kind==='count'){
      const labels=['全部','底层','第二层','第三层'].slice(0,Math.max(...model)+1);
      const label=labels[s.layer];
      return `<div class="workspace count"><div class="manip">${scene(model,label,s.layer)}</div>
        <div class="answer-area"><div class="switches">${labels.map((str,j)=>btn('layer-'+j,str,'switch '+(s.layer===j?'on':''),locked+' aria-pressed="'+(s.layer===j)+'"')).join('')}</div>
          ${btn('rotate',icon('rotate')+'转一转','soft',locked)}
          <div class="choices">${q.options.map(v=>btn('answer-'+v,v,'choice '+(s.choice===v?(solved?'right':'wrong'):''),locked)).join('')}</div>
        </div></div>`;
    }
    const build=kind==='build';
    const grid=`<div class="plan ${build?'build':kind}" aria-label="${build?'积木高度':'涂色格'}">
       ${s.grid.map((v,j)=>btn('cell-'+j,build?(v||icon('plus',18)):v?icon('check',26):'',
       'tile h'+v+(s.bad===j?' mismatch':''),
       `${locked} aria-label="${where(j,kind)}，${build?v+' 块':v?'已涂':'空白'}" ${build?'':'aria-pressed="'+!!v+'"'}`)).join('')}
       </div><div class="edge">${kind==='front'?'正视图 · 底边':build?'前':'俯视图 · 前'}</div>`;
    const cap=kind==='turn'?(s.rot?'转后':'转前'):kind==='build'?'照着搭':kind==='front'?'看正面':'看上面';
    const sharedTop=Math.min(cameraTop(model),cameraTop(s.grid));
    const suffix=s.layer?' · '+['','底层','第二层','第三层'][s.layer]:'';
    const visual=tool?scene(model,'共 '+sum(model)+' 块'):scene(model,cap+suffix,s.layer,sharedTop)+(build?scene(s.grid,'我搭的'+suffix,s.layer,sharedTop):'');
    const undo=btn('undo',icon('back',17)+'撤销','quiet',s.undo.length?locked:'disabled');
    return `<div class="workspace ${build&&!tool?'builder':''} ${tool?'sandbox':''}">
      <div class="manip"><div class="models">${visual}</div>
        <div class="view-tools">
        ${!tool&&kind==='build'&&q.level>0?`<div class="switches">${['全部','底层','第二层','第三层'].slice(0,Math.max(...model,...s.grid)+1).map((label,j)=>btn('layer-'+j,label,'switch '+(s.layer===j?'on':''),locked+' aria-pressed="'+(s.layer===j)+'"')).join('')}</div>`:
          !tool&&kind!=='front'&&!(q.topic===0&&q.level===0)?btn('base',icon('layers')+(s.layer?'看全部':'看底层'),'soft',locked):''}
        ${kind==='turn'?btn('rotate',icon('rotate')+(s.rot?'回到转前':'转给我看'),'soft',locked):''}
        ${tool?btn('rotate',icon('rotate')+'顺时针转 90°','soft'):''}</div></div>
      <div class="answer-area">
        ${build?`<div class="switches">${btn('mode-1','＋ 放上','switch '+(s.mode===1?'on':''),locked+' aria-pressed="'+(s.mode===1)+'"')}${btn('mode-0','− 拿走','switch '+(s.mode===-1?'on':''),locked+' aria-pressed="'+(s.mode===-1)+'"')}</div>`:''}
        ${grid}
        ${tool?`<div class="controls">${undo}${btn('clear',icon('replay',17)+'清空','quiet',sum(s.grid)?'':'disabled')}</div><div class="small">${s.message||'每格最多 3 块，换个造型试试。'}</div>`:''}
      </div></div>`;
  }
  const space={id:'space',title:'立体空间思维',tagline:'搭积木，转一转，换个角度看世界。',tool:'自由搭建',toolIcon:'cube',
    toolTitle:'自由搭积木',toolText:'点格子搭一座小城，转一转，猜猜哪一摞会来到前面。',lessons,initial,act,render,rotate,front,footprint,turn,solve};
  if(typeof module!=='undefined')module.exports=space;
  else root.Island.modules.push(space);
})(globalThis);
