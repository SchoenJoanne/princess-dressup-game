'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const stage = $('#stage'), magic = $('#magic'), rack = $('#rack');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const glyphs = {
    top:'M8 4Q12 10 16 4l6 4-3 5-2-1v9H7v-9l-2 1-3-5z',
    bottom:'M6 3h12l2 18h-6l-2-11-2 11H4zM6 6h12',
    set: 'M3 7l5 5 4-9 4 9 5-5-2 12H5zM6 16h12',
    dress: 'M8 3q4 6 8 0l-2 7q5 3 7 10-9 3-18 0 2-7 7-10zM10 10h4M9 14l-2 6M15 14l2 6',
    hair: 'M12 4C5 3 4 10 5 14q0 5-3 5 4 3 8 0M12 4C19 3 20 10 19 14q0 5 3 5-4 3-8 0M7 11q5-1 6-4l4 4c0 10-10 10-10 0zM9 4q3-6 6 0',
    friend:'M6 13q-2 1-2 4 0 6 8 3 8 3 8-3 0-3-3-4-6-8-11 0zM7 5a2 2.6 0 1 0 4 0 2 2.6 0 1 0-4 0M14 5a2 2.6 0 1 0 4 0 2 2.6 0 1 0-4 0M2 10a1.6 2 0 1 0 3.2 0 1.6 2 0 1 0-3.2 0M19 10a1.6 2 0 1 0 3.2 0 1.6 2 0 1 0-3.2 0',
    room:'M3 21V10l3-5 3 5v11H3M15 21V10l3-5 3 5v11H9M8 8l4-7 4 7M3 11h6m6 0h6M12 20v-4',
    sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q7 8 0 16',
    mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
    undo:'M3 11Q5 4 13 5a8 8 0 1 1-7 13M3 5v6h6',
    shuffle:'M3 6q5 0 9 6t9 6m-4-4 4 4-4 4M3 18q4 0 6-3m6-6q2-3 6-3m-4-4 4 4-4 4',
    burst:'M3 19l11-11 3 3L6 22zM12 10l3 3M6 2v6M3 5h6M20 2v4m-2-2h4M19 15v6m-3-3h6',
    capture:'M3 7h5l2-3h4l2 3h5v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'
  };
  const icon = id => '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[id]+'"/></svg>';
  const tabs = {set:'套装',dress:'服装',hair:'发型',friend:'伙伴',room:'场景'};
  const dailyTabs = {set:'套装',top:'上衣',bottom:'下装',hair:'发型',friend:'伙伴',room:'场景'};
  const places = ['水晶舞厅','玫瑰花园','星梦卧室','冰雪城堡','珍珠宫殿','阳光沙滩','月亮天台','向日葵田','甜点小街','樱花校园','阳光公园','阁楼画室'];
  const pals = ['独自出场','奶油猫','瞌睡鹿','布丁狗','小紫龙'];

  // 每张图集有两套造型。按各自的领口坐标和头发边界分层，保留手中道具。
  // 表项为套装名、发型名、场景、图集、左右界、颈部中心、分层高度、头部左右界、底色。
  const looks = [
    ['玫瑰舞会','玫瑰金冠',0,'rose',0,761,402,274,178,605,'#ffbbd5'],
    ['海洋之心','蓝宝双髻',4,'rose',761,1536,1139,275,930,1340,'#a8e1ff'],
    ['星月魔法','星月编发',6,'luna',0,756,401,274,253,600,'#c8b4ff'],
    ['森林花仙','蝴蝶花环',1,'luna',756,1536,1138,274,914,1330,'#a7ecd6'],
    ['蜜糖花语','蜜糖金卷',7,'sun',0,750,410,292,180,633,'#ffd88a'],
    ['冬日颂歌','丝绒蝴蝶结',3,'sun',750,1536,1132,290,938,1250,'#ffadba'],
    ['原画公主','皇冠双马尾',1,'daisy',0,768,410,277,180,615,'#fff093'],
    ['云朵睡衣','星星眼罩',2,'daisy',768,1536,1133,281,923,1354,'#dbb4ff'],
    ['珍珠人鱼','珊瑚贝壳',4,'shell',0,830,406,285,200,533,'#b0e8ff'],
    ['海岛假日','爱心墨镜',5,'shell',830,1536,1150,282,937,1343,'#ffca95']
  ].map(([name,hair,room,sheet,left,right,x,y,a,b,wash],id)=>({name,hair,room,sheet,left,right,x,y,a,b,wash,id}));
  // 日常衣柜的领口和腰线是两个独立锚点。左右手随上衣，鞋袜随下装。
  const outfits = [
    ['草莓周末','草莓短袖','星星牛仔裤','粉圈马尾',8,'day',0,544,306,282,305,459,'#ffbdd4'],
    ['雏菊同学','雏菊开衫','学院格裙','发夹双辫',9,'day',544,1030,783,282,782,462,'#ffe19c'],
    ['薄荷运动','云朵卫衣','紫运动裤','薄荷发带',10,'day',1030,1536,1278,282,1278,478,'#a4ebdd'],
    ['小熊暖冬','小熊毛衣','灯芯绒裙','熊耳帽',11,'cozy',0,526,285,278,285,449,'#ffd6ae'],
    ['海风假日','海军条纹衫','白色短裤','红结短发',5,'cozy',526,1016,773,278,771,453,'#bbdeff'],
    ['蝴蝶舞会','紫花衬衣','星光纱裙','蝴蝶丸子头',11,'cozy',1016,1536,1272,278,1272,446,'#e6c2fe'],
    ['樱桃球手','樱桃球衣','蓝百褶裙','棒球帽',9,'play',0,534,294,281,294,460,'#ffb7ae'],
    ['向阳写生','牛仔衬衫','黄阔腿裤','小狗双辫',7,'play',534,1020,775,281,777,461,'#ffe58e'],
    ['柠檬野餐','柠檬衬衣','红格长裙','波点发带',10,'play',1020,1536,1276,281,1276,458,'#ffc5af']
  ].map(([name,top,bottom,hair,room,sheet,left,right,x,y,waistX,waistY,wash],id)=>
    ({name,top,bottom,hair,room,sheet,left,right,x,y,waistX,waistY,wash,id}));
  const images = {};
  const asset = name => window.filmAssets?.[name] || 'art/'+name+'.webp';
  const closets = {
    royal:{state:{dress:0,hair:0,friend:0,room:0},tab:'set',history:[]},
    daily:{state:{top:0,bottom:0,hair:0,friend:0,room:8},tab:'set',history:[]}
  };
  let daily=false, state=closets.royal.state, history=closets.royal.history;
  let tab='set', ready=false, sound=true, audio, timer;
  const wardrobe=()=>daily?outfits:looks;
  const sleepy=()=>!daily&&state.hair===7;
  function toast(message,delay=1200) {
    clearTimeout(timer);
    $('#status').textContent=message;
    timer=setTimeout(()=>$('#status').textContent='',delay);
  }

  function chime(notes=[660,988],step=.07) {
    if (!sound) return;
    const Audio = window.AudioContext||window.webkitAudioContext;
    if(!Audio) return;
    audio ||= new Audio();
    if(audio.state==='suspended') audio.resume().catch(()=>{});
    notes.forEach((frequency,i)=>{
      const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime+i*step;
      const duration=frequency<300?.46:.32;
      osc.frequency.value=frequency;
      gain.gain.setValueAtTime(.001,t);
      gain.gain.exponentialRampToValueAtTime(.085,t+.02);
      gain.gain.exponentialRampToValueAtTime(.001,t+duration);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);osc.stop(t+duration+.01);
    });
  }

  // 头部遮罩只切到耳坠下方。翅膀、魔杖、招手的手套留在服装层。
  function outline(ctx,l,extra) {
    ctx.moveTo(l.a,-2);ctx.lineTo(l.b,-2);
    ctx.lineTo(l.b,219);ctx.lineTo(l.x+87,247);
    ctx.lineTo(l.x+87,l.y+extra);
    ctx.lineTo(l.x-87,l.y+extra);
    ctx.lineTo(l.x-87,247);ctx.lineTo(l.a,219);ctx.closePath();
  }
  function piece(ctx,l,part) {
    ctx.save();
    ctx.translate(-l.x,-l.y);
    ctx.beginPath();
    if(part!=='head')ctx.rect(l.left,0,l.right-l.left,1024);
    if(part!=='full')outline(ctx,l,part==='head'?1:-2);
    ctx.clip('evenodd');
    ctx.drawImage(images[l.sheet],0,0);
    ctx.restore();
  }
  function doll(ctx,body,head) {
    if(body===head) piece(ctx,body,'full');
    else {
      piece(ctx,body,'body');
      piece(ctx,head,'head');
    }
  }
  // 切线沿袖口与裙身的空隙经过。云朵卫衣、小熊毛衣、纱裙蝴蝶结单独描边。
  function seam(l,side){
    const edge=(dx,y)=>[l.waistX+side*dx,y];
    if(l.id===2)return [edge(77,l.waistY),edge(90,495),edge(144,585)];
    if(l.id===3)return [edge(75,l.waistY),edge(90,485),edge(141,585)];
    if(l.id===5)return [edge(86,l.waistY),edge(side===1?101:86,455),edge(109,475),edge(169,585)];
    return [edge(82,l.waistY),edge(147,585)];
  }
  function dailyPiece(ctx,l,part) {
    ctx.save();
    ctx.translate(-l.x,-l.y);
    ctx.beginPath();
    if(part==='hair')ctx.rect(l.left,0,l.right-l.left,l.y+1);
    else if(part==='body')ctx.rect(l.left,l.y-2,l.right-l.left,1026-l.y);
    else if(part==='top'){
      ctx.moveTo(l.left,l.y-2);ctx.lineTo(l.right,l.y-2);
      ctx.lineTo(l.right,585);
      for(const p of seam(l,1).reverse())ctx.lineTo(...p);
      const curve=[5,4,1,1,5,2,6,5,3][l.id];
      ctx.lineTo(l.waistX+63,l.waistY-curve);
      ctx.quadraticCurveTo(l.waistX,l.waistY+curve-1,l.waistX-63,l.waistY-curve);
      for(const p of seam(l,-1))ctx.lineTo(...p);
      ctx.lineTo(l.left,585);
    } else if(part==='bottom'){
      const x=l.waistX;
      for(const p of seam(l,1))ctx.lineTo(...p);
      ctx.lineTo(x+220,715);ctx.lineTo(x+220,1024);
      ctx.lineTo(x-220,1024);ctx.lineTo(x-220,715);
      for(const p of seam(l,-1).reverse())ctx.lineTo(...p);
    } else ctx.rect(l.left,0,l.right-l.left,1024);
    ctx.closePath();ctx.clip();
    ctx.drawImage(images[l.sheet],0,0);
    ctx.restore();
  }
  function everyday(ctx,top,head,bottom) {
    if(top===bottom){
      if(head===top)return dailyPiece(ctx,top,'set');
      dailyPiece(ctx,top,'body');
      return dailyPiece(ctx,head,'hair');
    }
    ctx.save();
    ctx.translate(top.waistX-top.x-(bottom.waistX-bottom.x),top.waistY-top.y-(bottom.waistY-bottom.y)-8);
    dailyPiece(ctx,bottom,'bottom');
    ctx.restore();
    dailyPiece(ctx,top,'top');
    dailyPiece(ctx,head,'hair');
  }
  // 四格场景和伙伴，取样向内收两像素以避免相邻图案渗色。
  function backdrop(ctx,id,w,h) {
    const pic=images[['palace','seas','town'][Math.floor(id/4)]], cell=pic.width/2;
    const sw=cell*Math.min(1,w/h*1.23)-4;
    const sh=cell*Math.min(1,h/w*1.12)-4;
    const sx=id%2*cell+(cell-sw)/2, sy=(id>>1)%2*cell+(cell-sh)*.65;
    ctx.drawImage(pic,sx,sy,sw,sh,0,0,w,h);
  }
  function pet(ctx,id,x,y,size) {
    const [sx,sy,w,h]=[[0,0,620,597],[629,0,625,589],[0,605,620,649],[628,609,626,645]][id-1];
    ctx.drawImage(images.friends,sx,sy,w,h,x-size/2,y-size*h/w,size,size*h/w);
  }
  function shadow(ctx,x,y,w,h) {
    ctx.save();
    ctx.translate(x,y);ctx.scale(w,h);
    const shade=ctx.createRadialGradient(0,0,0,0,0,1);
    shade.addColorStop(0,'#31112c83');shade.addColorStop(.65,'#44163847');shade.addColorStop(1,'#43233c00');
    ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  function paint(ctx,w,h,top,base) {
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality='high';
    backdrop(ctx,state.room,w,h);
    const body=daily?outfits[state.top]:looks[state.dress],head=wardrobe()[state.hair];
    const bottom=outfits[state.bottom];
    const size=Math.min((h-top-base)*.97,w*(daily?(state.friend?1.22:1.55):(state.friend?1.06:1.19)));
    const feet=h-base-Math.max(0,h-base-top-size)*.29;
    const fullHeight=daily?body.waistY-body.y+1012-bottom.waistY+head.y+22-(body===bottom?0:8):1040;
    const scale=size/fullHeight;
    const center=w/2+(state.friend?Math.min(w*.05,size*.06):0);
    const cx=daily?center:center+(body.x-(body.left+body.right)/2)*scale*.55;
    const cy=feet-(daily?fullHeight-head.y-22:1012-body.y)*scale;
    shadow(ctx,center,feet-size*.018,size*(daily||body.id===7?.17:.395),size*.052);
    ctx.save();
    ctx.translate(cx,cy);ctx.scale(scale,scale);
    if(daily)everyday(ctx,body,head,bottom);else doll(ctx,body,head);
    ctx.restore();
    if(state.friend){
      const pw=Math.min(size*.285,w*.285), px=Math.max(pw*.56,center-size*.398);
      shadow(ctx,px,feet+size*.007,pw*.58,pw*.125);
      pet(ctx,state.friend,px,feet+size*.019,pw);
    }
    return {cx,cy,size,feet};
  }
  let layout, width=0,height=0;
  function render() {
    if(!images.rose||!images.palace)return;
    const r=stage.getBoundingClientRect(),dpr=Math.min(2,Math.max(1.5,window.devicePixelRatio||1));
    width=r.width;height=r.height;
    if(!width||!height)return;
    for(const c of [stage,magic]){
      c.width=Math.round(width*dpr);c.height=Math.round(height*dpr);
      c.getContext('2d').scale(dpr,dpr);
    }
    const top=$('header').getBoundingClientRect().bottom+3;
    const base=height-$('#tools').getBoundingClientRect().top+13;
    layout=paint(stage.getContext('2d'),width,height,top,base);
    const clothes=daily?[outfits[state.top].top,outfits[state.bottom].bottom]:[looks[state.dress].name];
    stage.setAttribute('aria-label',[...clothes,wardrobe()[state.hair].hair,places[state.room],pals[state.friend]].join('，'));
    $('#undo').disabled=!history.length;
  }

  function preview(c,id) {
    const ctx=c.getContext('2d'),l=wardrobe()[id];
    ctx.imageSmoothingQuality='high';
    if(tab==='room') {
      ctx.beginPath();ctx.roundRect(8,18,284,260,30);ctx.clip();backdrop(ctx,id,300,300);
    } else if(tab==='friend') {
      if(id)pet(ctx,id,150,275,240);
      else{
        ctx.strokeStyle='#a8799b';ctx.lineWidth=10;ctx.beginPath();ctx.arc(150,150,82,0,2*Math.PI);ctx.moveTo(92,92);ctx.lineTo(208,208);ctx.stroke();
      }
    } else if(daily){
      const [zoom,offset]={set:[.28,8+.28*l.y],hair:[.69,244],top:[.84,45],bottom:[.47,18-.47*(l.waistY-l.y)]}[tab];
      ctx.translate(150,offset);ctx.scale(zoom,zoom);
      if(tab==='top'){
        ctx.beginPath();ctx.roundRect(-177,9,354,l.waistY-l.y+11,36);ctx.clip();
      }
      dailyPiece(ctx,l,tab);
    } else {
      const factor=tab==='hair'?.68:tab==='dress'?.346:.28;
      ctx.translate(150,tab==='hair'?224:tab==='dress'?27:8+factor*l.y);
      ctx.scale(factor,factor);
      if(tab==='hair'){ctx.beginPath();ctx.arc(0,-100,203,0,Math.PI*2);ctx.clip();doll(ctx,looks[0],l);}
      else if(tab==='dress'){
        // 只显示手臂以下的服装，上半截魔杖无需作为独立道具展示。
        ctx.beginPath();ctx.rect(-450,-20,900,830);ctx.clip();piece(ctx,l,'body');
      } else piece(ctx,l,'full');
    }
  }
  function current(){
    if(daily&&tab==='set')return state.top===state.bottom&&state.hair===state.top?state.top:-1;
    return tab==='set'?(state.hair===state.dress?state.dress:-1):state[tab];
  }
  function mark(reveal=false) {
    const selected=current();
    Array.from(rack.children).forEach((b,i)=>{
      b.setAttribute('aria-pressed',i===selected);
      if(i===selected&&reveal)b.scrollIntoView({block:'nearest',inline:'nearest'});
    });
  }
  function openTab(key) {
    tab=key;
    for(const b of $('nav').children)b.setAttribute('aria-pressed',b.dataset.key===key);
    const names=tab==='room'?places:tab==='friend'?pals:wardrobe().map(l=>l[tab]||l.name);
    rack.replaceChildren();
    names.forEach((label,i)=>{
      const b=document.createElement('button'), c=document.createElement('canvas');
      b.dataset.index=i;b.setAttribute('aria-label',label);
      c.width=c.height=300;c.setAttribute('aria-hidden','true');
      if(tab!=='room'&&tab!=='friend')b.style.setProperty('--wash',wardrobe()[i].wash);
      b.append(c,label);rack.append(b);
      if(ready) preview(c,i);
    });
    rack.scrollTo(0,0);mark(true);
  }

  // 舞台上的星尘和烟花独立绘制，不移动或拉伸人物图层。
  const stars=[];
  let last=0, enchantedAt=-2000;
  function sparkle(ctx,x,y,r,angle) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    ctx.beginPath();ctx.moveTo(0,-r);
    for(let i=0;i<4;i++){ctx.quadraticCurveTo(r*.14,-r*.14,r,0);ctx.rotate(Math.PI/2)}
    ctx.fill();ctx.restore();
  }
  function spray(x,y,n=24) {
    if(reduce.matches)return;
    for(let i=0;i<n;i++){
      const a=Math.random()*Math.PI*2,s=(.14+Math.random()*.33)*Math.min(width,height);
      stars.push({x,y,t:performance.now(),dx:Math.cos(a)*s,dy:Math.sin(a)*s,r:4+Math.random()*10,color:['#fff7bb','#fff','#ffc6ed','#89fbff'][i%4]});
    }
    if(stars.length>180)stars.splice(0,stars.length-180);
  }
  function effects(now) {
    requestAnimationFrame(effects);
    if(!ready||!layout||now-last<32||document.hidden||$('#classicFrame')||$('#album').open)return;
    last=now;
    const ctx=magic.getContext('2d');ctx.clearRect(0,0,width,height);
    if(reduce.matches)return;
    ctx.fillStyle='#fffada';ctx.shadowColor='#ffcd56';ctx.shadowBlur=8;
    for(let i=0;i<24;i++){
      const k=(now/3900+i*.618)%1;
      ctx.globalAlpha=Math.sin(k*Math.PI)**3*.9;
      sparkle(ctx,(.05+.9*((i*17%24)/24))*width+Math.sin(k*5)*7,((i*37%70+24)*.01-.16*k)*height,2+6*(i%4)/3,k);
    }
    // 环绕礼服的金色星轨只绘制在前景，星光随纵深变化。
    const phase=(now-enchantedAt)/1060;
    if(phase>=0&&phase<1.24) {
      const {cx,size,feet}=layout;
      for(let step=0;step<=64;step++){
        const t=phase-step/270;
        if(t<0||t>1)continue;
        const angle=Math.PI*(5*t+.3), depth=Math.sin(angle);
        if(depth<-.05)continue;
        const x=cx+size*(.43-.29*t)*Math.cos(angle);
        const y=feet-size*(t*.96+.02-.052*depth);
        ctx.fillStyle=step%3?'#fff5b6':'#fff';
        ctx.globalAlpha=(1-step/65)*Math.min(1,depth*4+.2);
        sparkle(ctx,x,y,step===0?11:2+depth*1.6,phase);
      }
    }
    if(sleepy()){
      ctx.fillStyle='#fff';ctx.shadowColor='#755097';ctx.font='bold '+Math.max(16,layout.size*.043)+'px Georgia';
      for(let i=0;i<3;i++){
        const t=(now/2600+i/3)%1;ctx.globalAlpha=Math.sin(t*Math.PI);
        ctx.fillText('z',layout.cx+layout.size*(.12+t*.07),layout.cy-layout.size*(.07+t*.16));
      }
    }
    for(let i=stars.length-1;i>=0;i--){
      const s=stars[i],t=(now-s.t)/970;
      if(t>=1){stars.splice(i,1);continue}
      const p=1-(1-t)**3;
      ctx.globalAlpha=1-t*t;ctx.fillStyle=s.color;
      sparkle(ctx,s.x+s.dx*p,s.y+s.dy*p+125*t*t,s.r*(1-t*.7),t*3);
    }
    ctx.globalAlpha=1;ctx.shadowBlur=0;
  }
  function change(next,undo=false) {
    if(!ready)return;
    if(!undo&&Object.keys(state).some(k=>state[k]!==next[k])){
      history.push(state);if(history.length>60)history.shift();
    }
    enchantedAt=performance.now();
    state=next;render();mark(true);
    spray(layout.cx,layout.cy+layout.size*.25);
    if(sleepy())chime([218,176,226],.37);
    else chime([523,659,784,1046]);
  }
  function buildTabs(){
    $('nav').replaceChildren();
    for(const [key,label] of Object.entries(daily?dailyTabs:tabs)){
      const btn=document.createElement('button');
      btn.dataset.key=key;btn.innerHTML=icon(key)+label;btn.setAttribute('aria-label',label);
      btn.onclick=()=>{if(ready){openTab(key);chime([659])}};
      $('nav').append(btn);
    }
  }
  buildTabs();
  for(const button of $('#closets').children){
    const mode=button.dataset.mode;
    button.insertAdjacentHTML('afterbegin',icon(mode==='daily'?'top':'set'));
    button.onclick=()=>{
      if(!ready||daily===(mode==='daily'))return;
      Object.assign(daily?closets.daily:closets.royal,{state,tab});
      daily=mode==='daily';
      ({state,tab,history}=closets[mode]);
      $('aside').classList.toggle('daily',daily);
      for(const b of $('#closets').children)b.setAttribute('aria-pressed',b===button);
      buildTabs();openTab(tab);change(state);
    };
  }
  rack.onclick=e=>{
    const btn=e.target.closest('button');if(!btn||!ready)return;
    const i=Number(btn.dataset.index);
    if(daily&&tab==='set')change({...state,top:i,bottom:i,hair:i,room:outfits[i].room});
    else if(tab==='set')change({...state,dress:i,hair:i,room:looks[i].room});
    else change({...state,[tab]:i});
  };
  $('#studio').onclick=e=>{
    if(!ready||e.target.closest('button'))return;
    spray(e.clientX,e.clientY,30);chime([880,1174]);
  };
  $('#sound').innerHTML=icon('sound');
  $('#sound').onclick=()=>{
    sound=!sound;$('#sound').innerHTML=icon(sound?'sound':'mute');$('#sound').setAttribute('aria-pressed',sound);chime();
  };
  for(const b of $('#tools').children)b.insertAdjacentHTML('afterbegin',icon(b.id));
  $('#undo').onclick=()=>{if(history.length)change(history.pop(),true)};
  $('#shuffle').onclick=()=>{
    const pick=n=>Math.floor(Math.random()*n);
    if(daily)return change({top:(state.top+1+pick(outfits.length-1))%outfits.length,bottom:pick(outfits.length),hair:pick(outfits.length),room:pick(places.length),friend:pick(pals.length)});
    change({dress:(state.dress+1+pick(looks.length-1))%looks.length,hair:pick(looks.length),room:pick(places.length),friend:pick(pals.length)});
  };
  $('#burst').onclick=()=>{
    if(!ready)return;
    enchantedAt=performance.now();
    for(let i=0;i<3;i++)spray(width*(.2+i*.3),height*(i===1?.27:.46),52);
    chime([523,659,784,988,1174,1568],.1);
    if(reduce.matches)toast('星愿成真！');
  };
  $('#capture').onclick=()=>{
    if(!ready)return;
    const canvas=document.createElement('canvas');
    canvas.width=1080;canvas.height=1440;
    const ctx=canvas.getContext('2d');
    paint(ctx,1080,1440,75,112);
    ctx.strokeStyle='#ffeaba';ctx.lineWidth=3;
    ctx.beginPath();ctx.roundRect(22,22,1036,1396,42);ctx.stroke();
    ctx.fillStyle='#ffefbe';
    for(const x of [62,1018])for(const y of [64,1376])sparkle(ctx,x,y,24,0);
    $('#save').href=$('#print').src=canvas.toDataURL('image/png');
    $('#album').showModal();chime([1100,784],.045);
  };
  $('#back').onclick=()=>$('#album').close();
  $('#classic').onclick=()=>{
    if($('#classicFrame'))return;
    const f=document.createElement('iframe');
    f.id='classicFrame';f.title='经典版换装屋';
    if(window.classicPage)f.srcdoc=window.classicPage;else f.src='classic.html?v=13b';
    document.body.append(f);$('main').inert=true;
  };
  window.addEventListener('message',e=>{
    const f=$('#classicFrame');
    if(f&&e.source===f.contentWindow&&e.data==='exit-classic'){
      f.remove();$('main').inert=false;$('#classic').focus();render();
    }
  });
  new ResizeObserver(render).observe(stage);
  async function load() {
    const sheets=new Set(['rose','palace',...looks.map(l=>l.sheet),'friends','seas',...outfits.map(l=>l.sheet),'town']);
    try {
      await Promise.all([...sheets].map(async name=>{
        const pic=new Image();pic.src=asset(name);
        await pic.decode();images[name]=pic;
        if((name==='rose'||name==='palace')&&images.rose&&images.palace){
          render();
          $('#status').textContent='正在整理衣柜…';
        }
      }));
      ready=true;$('#status').textContent='';render();openTab('set');
      requestAnimationFrame(effects);
    } catch(err){
      $('#status').textContent='图片加载失败，点这里重试';
      $('#status').style.pointerEvents='auto';
      $('#status').onclick=()=>location.reload();
    }
  }
  load();
})();
