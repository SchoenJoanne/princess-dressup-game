// 月光露台的衣橱。所有图案使用角色坐标，缩略图和照片共用同一份图稿。
(() => {
  const D = window.GAME_DATA;
  const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('');
  const mirror = svg => svg + '<g transform="translate(300 0) scale(-1 1)">'+svg+'</g>';
  const path = (d,fill,stroke='none',weight=1) => '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+weight+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const dot = (x,y,r,c) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const at = (x,y,s,svg,a=0) => '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+svg+'</g>';
  const grad = (id,colors,axis='x') => {
    const radial = axis==='r';
    const tag = radial?'radialGradient':'linearGradient';
    const dir = radial?'cx=".47" cy=".38" r=".65"':axis==='x'?'':'x2="0" y2="1"';
    return '<'+tag+' id="'+id+'" '+dir+'>'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</'+tag+'>';
  };
  const gold = 'url(#gold)', light='#fff4bd', ink='#683548', shadow='#ae5739';
  const star=path('M0-9Q1-1 6 0Q1 1 0 9Q-1 1-6 0Q-1-1 0-9','#fffde0');
  const gem=(x,y,r,color)=>at(x,y,r/10,
    path('M0-12Q17 1 0 12Q-17 1 0-12',color,gold,2.5)+
    path('M0-9L-5 1L0-1L5 1Z','#ffffff88')+dot(-2,-3,1.7,'white'));
  // 给原画衣橱里的布料添加缎面光泽，所有同色单品共用一种渐变。
  const fabrics = new Map();
  function satin(svg) {
    return svg.replace(/fill="(#[a-f0-9]{6})"/gi,(attr,color)=>{
      if (['#ffffff','#4a3340','#000000'].includes(color)) return attr;
      const key = 'silk-'+color.slice(1);
      if (!fabrics.has(key)) {
        const mix = (target,t) => '#'+color.slice(1).match(/../g).map((hex,i)=>
          Math.round(parseInt(hex,16)*(1-t)+target[i]*t).toString(16).padStart(2,'0')).join('');
        const deep=mix([67,20,75],.28);
        fabrics.set(key,grad(key,[deep,color,mix([255,250,235],.39),color,deep]));
      }
      return 'fill="url(#'+key+')"';
    });
  }
  for (const list of [D.TOPS,D.BOTTOMS,D.DRESSES,D.HEADWEAR,D.BAGS,D.SHOES]) {
    for(const item of list) {
      item.svg=satin(item.svg);
      if (item.thumb) item.thumb=satin(item.thumb);
    }
  }
  D.satinDefs = [...fabrics.values()].join('');
  for(const h of D.HAIRS) {
    h.front=h.front.replaceAll('{{HAIR_FILL}}','url(#curl)');
    h.back=h.back.replaceAll('{{HAIR_FILL}}','url(#tress)');
  }
  D.royalDefs = (hair,skin) =>
    grad('gold',['#ad5627','#ffdc72','#ffffc6','#f5b340','#ffed99','#be6627'])+
    grad('goldVert',['#fff9b6','#ffcf57','#c2691c','#fff5ac'],'y')+
    grad('tress',[hair.stroke,hair.fill,hair.stroke],'y')+
    grad('curl',[hair.stroke,hair.fill,hair.fill,hair.stroke])+
    grad('skinSoft',[skin.top,skin.top,skin.bottom,skin.bottom],'r')+
    grad('iris',['#311c38','#6a3555','#bb643f','#ffc966'],'y')+
    '<radialGradient id="blush"><stop stop-color="#fb617a" stop-opacity=".58"/><stop offset="1" stop-color="#ff6676" stop-opacity="0"/></radialGradient>';

  // 明亮的眼神、鼻尖与笑弧
  const lash = path('M140 103C136 91 123 87 114 94Q108 95 105 90Q106 97 112 98Q108 99 106 97Q108 102 113 101C116 90 133 91 140 103','#301c31');
  const eye = path('M113 100C115 88 135 89 140 104C137 114 116 114 113 100','#fff7ed','#914947',.7)+
    '<ellipse cx="128.5" cy="101.6" rx="9.4" ry="10.2" fill="url(#iris)" stroke="#431e30" stroke-width="1.2"/>'+
    dot(129,100,6.4,'#231729')+dot(125,97.5,3,'white')+dot(133,105,1.65,'#fffed0')+
    path('M124 108Q128 111 131 109','none','#ffd787',1.2)+lash;
  const closed=path('M112 106Q123 89 139 103Q124 93 112 106','#31182b')+
    path('M117 101Q111 102 109 97Q110 104 115 103','#31182b');
  const expression=(arr,id,svg)=>{arr.find(x=>x.id===id).svg=svg};
  expression(D.EYES,'classic',mirror(eye));
  expression(D.EYES,'sparkle',mirror(eye.replace('url(#iris)','#148d95')+at(132,105,.49,star)));
  expression(D.EYES,'starry',mirror(eye.replace('url(#iris)','#8358ad')+at(130,101,.88,star)));
  expression(D.EYES,'happy',mirror(closed));
  expression(D.EYES,'wink',eye+'<g transform="translate(300 0) scale(-1 1)">'+closed+'</g>');
  expression(D.BROWS,'natural',mirror(path('M111 86Q122 76 136 83Q139 86 135 86Q123 80 111 86','#68334a')));
  expression(D.MOUTHS,'laugh',path('M136 124Q150 129 164 123Q151 145 136 124','#872844','#9f3e45',1.25)+
    path('M138 125Q150 129 162 124Q154 132 138 125','white')+path('M144 131Q150 128 156 131Q151 136 144 131','#ff8395'));
  D.portrait=mirror('<ellipse cx="99" cy="107" rx="9" ry="12" fill="url(#skin-grad)" stroke="#a6554b" stroke-width="1.5"/>'+path('M94 106Q98 98 101 110','#e8927e')+
    dot(98,118,4,'url(#goldVert)')+dot(97,117,1.7,'white'))+
    path('M98 97C98 60 120 48 150 48S202 62 202 97C202 122 182 141 159 149Q150 153 141 149C118 141 98 122 98 97','url(#skinSoft)','#a6554b',1.55)+
    mirror('<ellipse cx="117" cy="116" rx="15" ry="9" fill="url(#blush)"/>'+dot(116,115,1,'#ffffffbb')+dot(112,114,.65,'#ffffffbb'))+
    path('M149 109Q143 116 151 116Q158 115 153 113','#e3836977')+path('M148 112L151 112','none','#fff6db',1.6);

  // 头发保留发色占位符，发丝的高光随每个发髻旋转。
  const lock=(d)=>path(d,'url(#curl)','{{HAIR_STROKE}}',1.4);
  const glint=d=>path(d,'#ffdbab52');
  const fringe=lock('M99 105C77 59 117 22 161 40C201 33 223 79 202 110Q201 79 166 64C149 81 104 66 99 105')+
    path('M164 48C151 78 86 61 98 120C75 58 126 42 164 48','url(#tress)')+
    glint('M92 82Q100 40 159 45C113 46 115 68 92 82M99 80C124 56 141 71 160 53C143 76 124 60 99 80M169 46Q203 43 205 84Q197 55 169 46')+
    path('M164 53C175 80 194 62 201 96Q196 81 182 78C167 74 164 64 164 53','{{HAIR_STROKE}}')+
    path('M99 76Q111 57 134 56M177 48Q199 55 201 72','none','#ffe5ba65',1.25);
  const wave=lock('M118 52C65 67 95 117 71 147C33 192 87 201 55 228C84 226 93 206 82 191C106 211 79 247 57 238C103 276 149 235 151 202L151 64Z')+
    path('M110 123C78 147 121 159 86 206Q114 194 115 164C112 192 97 204 84 215Q144 209 131 150','{{HAIR_STROKE}}')+
    path('M105 131Q92 160 94 176Q86 144 105 131M113 154Q121 193 89 207Q113 192 113 154','#ffce9d66')+
    glint('M94 78C86 122 92 136 77 155C53 186 87 197 66 221C96 198 64 180 85 159C107 131 91 118 94 78')+
    path('M89 130C85 158 65 163 72 181M95 189Q111 225 79 241','none','#ffedcd66',1.6);
  const bun=at(151,49,1,lock('M-34 10C-53-33 16-49 32-18Q48 5 27 15Z')+
    glint('M-32-4Q-21-35 14-27Q-20-22-32-4M-14-8Q8-37 28-14Q10-26-14-8'));
  const shortCurl=lock('M107 56Q69 66 86 130C94 157 69 151 76 135Q55 154 77 171Q85 179 99 171Q90 187 78 179C92 209 135 182 136 152L136 65Z')+
    glint('M90 81Q75 103 91 137Q97 161 77 157C97 174 106 146 95 131Q85 105 90 81');
  const hairStyles=[
    ['cascade','流光卷发',mirror(wave)],
    ['swan','天鹅发髻',bun+mirror(lock('M111 48Q69 77 100 133Q73 163 101 167Q82 157 103 137L148 144L150 44Z'))],
    ['lily','花瓣卷发',mirror(shortCurl)]
  ];
  D.HAIRS.unshift(...hairStyles.map(([id,name,back])=>({id,name,back,front:fringe})));

  const styles=[
    // 配色由亮至暗，最后一色是宝石
    ['rose','玫瑰晨星','cascade','chestnut','curtsy','#fff2ee','#ff9cb6','#e83f81','#962968','#e12466'],
    ['tide','月光蓝绸','swan','black','relaxed','#e9ffff','#88e6ff','#458bdf','#453698','#0d91c4'],
    ['orchid','紫藤花语','lily','peach','model','#fff4fe','#e0b0ff','#a569ed','#5822a2','#813ad1'],
    ['leaf','翡翠蝶梦','cascade','black','wave','#ffffde','#9bf7de','#27bdb8','#116678','#0ba286'],
    ['sun','蜜糖日出','lily','chestnut','relaxed','#fffade','#ffdf86','#ff9856','#c64343','#ff6a26'],
    ['ruby','绯红乐章','swan','blonde','classic','#ffeecb','#ff8d7f','#ce204c','#6d143f','#cc2545']
  ];
  const flower=(x,y,s,c,h)=>at(x,y,s,repeat(6,i=>'<ellipse cy="-4" ry="5.6" rx="3.8" transform="rotate('+i*60+')" fill="'+c+'" stroke="'+h+'" stroke-width=".65"/>')+
    dot(0,0,4,'url(#goldVert)')+dot(-1,-1,1.5,'white'));
  const tiara=(c,i)=>{
    const high=[17,11,18,14,13,19][i];
    return mirror(path('M110 57Q121 45 119 31Q140 59 150 '+high+'L150 49Q128 48 110 57',gold,'#b66a35',1)+
      path('M115 54Q132 32 137 37Q146 41 135 48Q125 48 131 41','none',light,1.75)+
      gem(125,45,4.5,c)+dot(119,31,3,light)+dot(136,34,2.8,light)+
      path('M109 57Q127 48 150 48','none','url(#goldVert)',4))+
      gem(150,35,11,c)+dot(150,high,3.25,'url(#goldVert)')+at(147,29,.7,star)+at(118,30,.45,star);
  };
  const halo=repeat(18,i=>at(150+123*Math.sin(i*17),30+(i*89)%331,.2+i%4*.105,star));
  D.SCENES.unshift({id:'terrace',name:'月光城堡',icon:'🏰',svg:halo});
  const gowns=[],crowns=[],sets=[];
  styles.forEach(([id,name,hair,hairColor,pose,white,pale,mid,dark,jewel],i)=>{
    const silk='url(#'+id+'Silk)', voile='url(#'+id+'Veil)',velvet='url(#'+id+'Deep)';
    const defs='<defs>'+grad(id+'Silk',[dark,mid,pale,white,pale,mid,dark])+
      grad(id+'Veil',[white,pale,mid],'y')+grad(id+'Deep',[mid,dark],'y')+'</defs>';
    const edge=[354,361,345,335,355,362][i], w=[124,112,119,115,126,108][i];
    const hem='M'+(150-w)+' '+edge+'Q150 '+(edge+44)+' '+(150+w)+' '+edge;
    const base=path('M126 216C'+(127-w*.46)+' 229 '+(158-w)+' 276 '+hem.slice(1)+'C'+(142+w)+' 276 '+(173+w*.46)+' 229 174 216Z',silk,dark,1.9);
    const folds=mirror(repeat(3,j=>{
      const x=150-(j+1)*w*.26, y=edge+20-j*j*3;
      return path('M'+(145-j*8)+' 229Q'+(x+14)+' 283 '+(x-10)+' '+y+'Q'+(x+9)+' '+(y+6)+' '+(x+15)+' '+y+'Z',dark+'46')+
       path('M'+(140-j*8)+' 244Q'+(x+7)+' 296 '+(x-14)+' '+(y-4)+'Q'+x+' 336 '+(140-j*8)+' 244',white+'9a');
    }));
    const tiers=(n,dy)=>repeat(n,j=>{
      const y=edge-18-(n-j-1)*dy, width=w-5-(n-j-1)*dy*.27;
      return at(150,y,width/120,
        path('M-120 0Q-90 40-60 10Q-30 48 0 13Q30 48 60 10Q90 40 120 0','none',gold,2.5)+
        [-60,0,60].map(x=>gem(x,12,4,jewel)).join(''));
    });
    const panels=mirror(path('M149 222Q118 306 '+(157-w)+' '+(edge-15)+'Q'+(162-w)+' 261 128 218Z',velvet,gold,2)+
      path('M141 231Q105 302 '+(164-w)+' '+(edge-28)+'Q85 279 141 231',pale+'98'));
    const petals=mirror(path('M150 218Q132 282 58 295Q68 236 127 215Z',voile,gold,2)+
      path('M141 221Q102 239 70 283Q91 244 141 221',white+'b0')+
      path('M147 222Q124 277 65 289','none',white,1.5));
    const train=mirror(path('M134 218Q63 214 45 288Q22 328 17 360Q61 383 115 343L150 219Z',velvet,gold,1.6));
    const vines=mirror(path('M149 227Q121 289 88 303C53 318 87 346 98 323C106 301 71 315 88 323M88 303Q80 265 115 257','none',gold,1.5)+
      flower(90,300,.98,pale,white)+flower(105,286,.65,mid,white)+flower(75,310,.52,white,pale));
    const gems=repeat(37,j=>{
      const t=(j*31%39)/39,x=150+Math.sin(254*j)*(.8*w*t+18);
      return at(x,232+(edge-230)*t,.25+j%5*.08,j%3?star:dot(0,0,2.6,white));
    });
    const flounces=mirror(repeat(3,k=>at(150,223+k*34,1+k*.1,
      path('M0 0Q-63-5-91 59Q-70 81-23 56Q-7 46 0 0',voile,gold,2)+
      path('M-86 59Q-42 75-10 34','none',white,2)+flower(-61,60,0.65,mid,white))));
    const wings=mirror(path('M150 226Q90 189 52 241Q71 282 140 251Q90 256 79 291Q135 306 150 226',silk,gold,2)+
      path('M65 240Q92 217 130 233Q85 227 65 240M91 281Q115 263 133 259Q109 264 91 281',white));
    const ribbon=mirror(path('M145 223Q118 289 121 378L90 372Q102 274 139 222Z',velvet,gold,2)+
      repeat(5,k=>at(127-k*5,262+k*23,0.82,star)));
    const skirt=[petals+vines+tiers(1,0),panels+tiers(2,17),tiers(1,0)+flounces,
      panels+vines+wings,petals+tiers(2,16)+vines,panels+ribbon+tiers(1,0)][i];
    const bodice=path('M137 160Q150 170 163 160','none',gold,1.7)+gem(150,165,3.3,jewel)+path('M118 167Q150 180 182 167L174 217L150 231L126 217Z',silk,dark,1.6)+
      mirror(path('M120 174Q135 183 145 220L126 215Z',velvet)+
      path('M122 173Q139 192 145 222M124 215L150 225','none',gold,2.8))+
      mirror(i%2?path('M129 169Q103 148 103 199Q110 189 127 187Z',silk,gold,1.5):
        path('M128 171C115 145 90 183 110 191Q127 193 128 171',silk,dark,1.35))+
      mirror(path('M110 166Q127 168 150 181L150 193Q123 176 110 166',voile,gold,1.2))+
      gem(150,186,6,jewel)+gem(150,222,8,jewel)+
      mirror(flower(126,218,.73,pale,white)+flower(135,221,.49,white,mid))+
      repeat(3,j=>dot(150,197+6*j,1.65,light));
    const dress=defs+(i===5?train:'')+base+folds+path(hem,'none',gold,3)+skirt+gems;
    const crown='crown-'+id;
    gowns.push({id,name:name+'裙',svg:dress,bodice,tint:pale,view:'8 149 284 242'});
    crowns.push({id:crown,name:name+'冠',svg:tiara(jewel,i),view:'89 0 122 72',tint:pale});
    sets.push({id:'set-'+id,name,pose,hairColor,scene:'terrace',tint:pale,
      outfit:{hair,headwear:crown,dress:id,top:null,bottom:null,shoes:'satin',bag:'none',handheld:i===5?'magic-wand':'none'}});
  });
  const slipper=mirror(path('M142 371C142 384 148 394 133 395L115 395C102 392 112 382 121 379Q136 386 142 371','#ae4971',gold,1.6)+
    path('M115 388Q121 383 130 388','none','#ffbfd1',2)+gem(123,383,5,'#ee6597'));
  D.SHOES.splice(1,0,{id:'satin',name:'缎带舞鞋',svg:slipper,view:'93 352 114 59'});
  D.DRESSES.unshift(...gowns);
  D.HEADWEAR.splice(1,0,...crowns);
  D.SETS.unshift(...sets);
  D.CATEGORIES.push({id:'scene',label:'背景',icon:'🏰'});
})();
