"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const glyphs={
 screen:'M3 4h18v13H3zM12 17v4m-5 0h10M10 8l5 2.5-5 2.5Z',
 play:'M6 4.5q0-1.5 1.5-.6l13 7.3q1.3.8 0 1.6l-13 7.3Q6 21 6 19.5Z',
 search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5L21 21',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
 bookmark:'M5 4q0-1.5 1.5-1.5h11Q19 2.5 19 4v17L12 16.5 5 21Z',
 photos:'M6 5h15v14H6zM2 8v13h16M7 16l4-4 4 4 2-2 4 4M16 9h.5',
 link:'M10 5H4v15h15v-6M10 14 20 4m-7 0h7v7',
 top:'M5 14l7-7 7 7',minus:'M5 12h14',plus:'M5 12h14m-7-7v14',x:'M5 5l14 14M19 5 5 19',
 open:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',
 bulb:'M8 17c0-4-3-4-3-8a7 7 0 1 1 14 0c0 4-3 4-3 8ZM10 21h4',
 book:'M12 6Q8 3 2 4v15q5-1 10 2 5-3 10-2V4Q16 3 12 6v15',
 bot:'M5 7h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2zm4 5v3m6-3v3M12 7V3m-2 0h4M1 12v3m22-3v3',
 eye:'M1 12Q12-4 23 12 12 28 1 12Zm14 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 game:'M6 6h12q3 0 4 10 0 6-6-1H8q-6 7-6 1Q3 6 6 6Zm2 3v4m-2-2h4m5 1h.3m2-2h.3',
 life:'M3 11 12 3l9 8v9h-6v-6H9v6H3Zm11-5h1',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 groups:'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-12 12a8 6 0 0 1 16 0m0-15q5 3 0 6m1 4q3 1 3 5',
 sparkle:'M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Zm9-1v6m-3-3h6',
 prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',check:'M4 12l5 5L20 6'
};
function icon(n,fill=false){return '<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="'+(fill||n==='play'?'currentColor':'none')+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[n]+'"/></svg>'}
$$('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
const names=['全部','机器人','感知识别','创意交互','智能生活','开发制造','开源社区'],symbols=['grid','bot','eye','game','life','chip','groups'];
const hues=['',['#224ccb','#ecf1ff'],['#007369','#e1f7f1'],['#7941b0','#f4edff'],['#a54d0e','#fff0df'],['#126285','#e2f5fc'],['#a0366c','#fceaf3']];
const all=records.filter(x=>x.id!==6995),get=id=>records.find(r=>r.id===+id), doc=r=>r.media.find(n=>n>=7200), vid=n=>!!durations[n], hasVid=r=>r.media.some(vid);
const fmt=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.round(t)%60).padStart(2,'0');
const docList=all.filter(doc).sort((a,b)=>doc(a)-doc(b)), byId=ids=>ids.map(get).filter(Boolean);
const chapters=[[0,6974,'桌面机器人'],[5,6978,'音乐列车'],[11,6973,'多足机器人'],[16,7040,'纸盒人'],[20,7058,'口袋电磁炉'],[24,7055,'苹果抓握'],[30,7091,'电路板质检'],[36,6974,'机器人方阵']];
const spotlight=byId([6974,6978,7055,7091,7006,7078,6992,7040,7070,7085]);
const makerRows=all.filter(r=>r.sources.length&&!['型号待核实','作者待核实','型号比对'].includes(r.status));
const pages={all:'全部展品',docs:'展品册',makers:'展商索引',saved:'我的收藏'};
const desc={all:'',docs:'按拍摄顺序整理的 18 张册页。点击可放大阅读，也能查看关联实拍。',makers:'按展商和团队查业务、展品与来源。仅列出能对应公开资料的项目。',saved:'保存在当前浏览器，可用演示模式依次讲解。'};
const hero=$('#hero'), results=$('#results'), q=$('#q'), vf=$('#videoFilter'), detail=$('#detail'),zoom=$('#zoom'),movie=$('#movie'),choose=$('#choose');
let page='all',layout='grid',cat=0,saved=[],filtered=[],seq=[],pos=0,fi=0,deck=false,toastTimer,scale=1,muted=true;
try{saved=JSON.parse(localStorage.getItem('fair26save')||'[]').filter(id=>all.some(r=>r.id===id))}catch{}
function note(s){let n=$('#toast');clearTimeout(toastTimer);n.textContent=s;n.style.opacity=1;toastTimer=setTimeout(()=>n.style.opacity=0,1800)}
function saveLabel(){$('#saved').innerHTML=icon('bookmark',page==='saved')+'<span><span class="smhide">我的</span>收藏</span>'+(saved.length?'<small>'+saved.length+'</small>':'')}
function save(id){
 const yes=saved.includes(id);saved=yes?saved.filter(n=>n!==id):[...saved,id];
 let stored=true;try{localStorage.setItem('fair26save',JSON.stringify(saved))}catch{stored=false}
 saveLabel();
 $$('[data-save="'+id+'"]').forEach(b=>{b.classList.toggle('saved',!yes);b.setAttribute('aria-pressed',String(!yes));b.setAttribute('aria-label',yes?'收藏':'取消收藏');b.innerHTML=icon('bookmark',!yes)+(b.classList.contains('mark')?'':(yes?'收藏':'已收藏'))});
 if(!detail.open)note(!stored?'当前会话有效':yes?'已取消收藏':'已加入我的收藏');
 if(page==='saved')render()
}
function label(r){let [c,b]=hues[r.c];return '<span class="label" style="--tone:'+c+';--tint:'+b+'">'+names[r.c]+'</span>'}
const source=([t,u])=>'<a class="link" href="'+u+'" target="_blank" rel="noopener noreferrer">'+t+icon('link')+'</a>';
function coverNum(r){return page==='docs'?doc(r):r.id}
const focus={6974:'22% 56%',6978:'50% 55%',7032:'50% 50%',7070:'50% 49%',7006:'50% 46%',7047:'50% 39%',7089:'50% 52%',7093:'50% 32%',7205:'50% 65%',7216:'50% 42%',7011:'59% 48%',7026:'50% 65%',7213:'50% 38%',6992:'50% 33%',6988:'50% 48%',7094:'50% 50%',7076:'50% 54%',7207:'50% 41%',7201:'50% 35%',7045:'50% 61%',7014:'50% 34%',7059:'50% 52%',7085:'50% 39%'};
function card(r,i){
 let id=coverNum(r),star=saved.includes(r.id),n=r.media.length,v=vid(id),md=v?icon('play')+fmt(durations[id]):id>=7200?icon('book')+'展品册':icon('photos')+(n>1?n+' 张':'照片');
 return '<article class="card"><div class="cover"><img src="t/'+id+'.jpg" alt="" style="object-position:'+(focus[id]||'50% 50%')+'" loading="'+(i<8?'eager':'lazy')+'"><span class="mediaLabel">'+md+'</span></div><button data-save="'+r.id+'" class="mark '+(star?'saved':'')+'" aria-pressed="'+star+'" aria-label="'+(star?'取消收藏':'收藏')+' '+r.title+'">'+icon('bookmark',star)+'</button><div class="copy"><div class="meta">'+label(r)+'<span>'+r.brand+'</span></div><h3><button data-open="'+r.id+'" class="open">'+r.title+'</button></h3><p>'+r.s+'</p></div></article>'
}
function maker([name,list]){
 let r=list[0],biz={'Seeed Studio 矽递科技':'提供开源硬件、边缘视觉和机器人开发平台，从相机模组、应用库延伸到机械臂与实训套件。','aily Project':'为嵌入式硬件提供图形化编程和屏幕界面开发工具，支持从搭程序、做界面到在开发板上运行。'}[name]||r.biz;
 return '<article class="makerRow"><img loading="lazy" alt="" src="t/'+r.id+'.jpg"><div><h3>'+name+'</h3><p>'+biz+'</p>'+list.map(x=>'<button data-open="'+x.id+'">'+x.title+'</button>').join('')+source(r.sources[0])+'</div></article>'
}
function pool(){return page==='saved'?byId(saved):page==='docs'?docList:page==='makers'?makerRows:all}
function render(){
 const norm=s=>s.toLowerCase().replace(/[ ··.\-_/]/g,'');
 const words=q.value.trim().split(/\s+/).map(norm);
 filtered=pool().filter(r=>(!cat||cat===r.c)&&(!vf.checked||hasVid(r))&&words.every(w=>norm([r.title,r.s,r.model,r.brand,r.biz,r.ev,r.idea,r.status,names[r.c],...r.media].join(' ')).includes(w)));
 let total=filtered.length;
 results.className=page==='makers'?'makers':page+' '+layout;
 if(page==='makers'){let groups=new Map();for(let r of filtered){if(!groups.has(r.brand))groups.set(r.brand,[]);groups.get(r.brand).push(r)}total=groups.size;results.innerHTML=[...groups].sort((a,b)=>a[0].localeCompare(b[0],'zh-CN')).map(maker).join('')}
 else results.innerHTML=filtered.map(card).join('');
 $('#heading').innerHTML=(page==='all'?(words[0]?'搜索结果':cat?names[cat]:vf.checked?'现场视频':pages.all):pages[page])+'<small aria-live="polite">'+total+'</small>';
 let empty=!total,blank=page==='saved'&&!saved.length;
 $('#empty').hidden=!empty;$('#empty h3').textContent=blank?'还没有收藏的展品':'没有找到匹配的内容';
 $('#empty p').textContent=blank?'点击展品右上角的书签，就能把它加入演示清单。':'试试其他关键词，或清除当前筛选。';
 $('#reset').textContent=blank?'浏览展品':'清除筛选';
 $$('#cats button').forEach(b=>{b.classList.toggle('sel',+b.dataset.cat===cat);b.setAttribute('aria-pressed',String(+b.dataset.cat===cat))});
 $$('[data-layout]').forEach(b=>{b.classList.toggle('sel',b.dataset.layout===layout);b.setAttribute('aria-pressed',String(b.dataset.layout===layout))})
}
function go(next,scroll=true){
 page=next;cat=0;q.value='';vf.checked=false;hero.hidden=page!=='all';$('#end').hidden=page!=='all';$('#sub').textContent=desc[page];
 $('.layouts').hidden=page==='makers';$('.videoFilter').hidden=page==='docs';$('#cats').scrollLeft=0;
 $$('[data-page]').forEach(b=>{b.classList.toggle('sel',b.dataset.page===page);if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 saveLabel();render();if(scroll)window.scrollTo(0,0)
}
$('#cats').innerHTML=names.map((n,i)=>'<button data-cat="'+i+'">'+icon(symbols[i])+n+'</button>').join('');
$('#num').textContent=all.length;q.oninput=render;vf.onchange=render;$('#reset').onclick=()=>go(page==='saved'&&!saved.length?'all':page);
$('#snap').onclick=()=>start([get(6995)]);
go('all',false);
function ctrl(a,title,sym,cl=''){return '<button class="'+cl+'" data-a="'+a+'" aria-label="'+title+'" title="'+title+'">'+icon(sym)+'</button>'}
function start(list,idx=0,pres=false){
 if(!list.length)return;
 deck=pres;seq=[...list];pos=idx;muted=true;detail.classList.toggle('deckMode',deck);show();
 if(!detail.open)detail.showModal();
 if(deck&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});
}
function stopVideo(){let vid=$('#body video');if(vid){muted=vid.muted;vid.pause()}}
function show(){
 stopVideo();let r=seq[pos],star=saved.includes(r.id);
 fi=page==='docs'&&!deck&&doc(r)?r.media.indexOf(doc(r)):0;
 $('#detailBar').innerHTML='<div><b>'+(deck?'演示模式':r.id===6995?'现场掠影':page==='docs'?'展品册':'展品详情')+'</b>'+(seq.length>1?'<em>　'+(pos+1)+' / '+seq.length+'</em>':'')+'</div><div>'+(r.id===6995?'':'<button data-save="'+r.id+'" aria-pressed="'+star+'" class="'+(star?'saved':'')+'">'+icon('bookmark',star)+(star?'已收藏':'收藏')+'</button>')+(!deck&&seq.length>1?ctrl('deck','从这里开始演示','screen'):'')+ctrl('close',deck?'退出演示':'关闭','x','close')+'</div>';
 $('#body').innerHTML='<section class="media"><div class="stage"></div><div class="strip"></div></section><section class="description"><div class="meta">'+label(r)+(r.status?'<span>'+r.status+'</span>':'')+'</div><h2 id="title">'+r.title+'</h2><p class="model">'+r.brand+(r.model?'　·　'+r.model:'')+'</p><p class="lead">'+r.s+'</p><h4>'+(r.id===6995?'关于大会':r.sources.length?'项目与业务':'现场观察')+'</h4><p>'+r.biz+'</p>'+(r.ev?'<p class="evidence">'+r.ev+'</p>':'')+'<div class="idea"><h4>'+icon('bulb')+'团队可以试什么</h4><p>'+r.idea+'</p></div>'+(r.sources.length?'<div class="refs"><h4>延伸阅读</h4>'+r.sources.map(source).join('')+'</div>':'')+'</section>';
 detail.setAttribute('aria-labelledby','title');
 $('#bottom').hidden=seq.length===1;
 $('#bottom').innerHTML='<button data-a="prev" class="outline" '+(!pos?'disabled':'')+'>'+icon('prev')+'上一个</button><span class="smhide">方向键切换　·　Esc 关闭</span><button data-a="'+(pos===seq.length-1?'close':'next')+'" class="outline">'+(pos===seq.length-1?'结束浏览':'下一个'+icon('next'))+'</button>';
 $('#body').scrollTop=0;
 display();
}
function display(){
 let r=seq[pos],n=r.media[fi],stage=$('.stage'),strip=$('.strip');stopVideo();
 stage.innerHTML=vid(n)?'<video controls playsinline preload="metadata" poster="t/'+n+'.jpg" src="m/'+n+'.mp4" aria-label="'+r.title+' 实拍视频"></video>':'<img data-a="zoom" alt="'+r.title+(n>=7200?' 展品册':' 现场照片')+'" src="m/'+n+'.jpg"><button data-a="zoom">'+icon('open')+'放大查看</button>';
 let v=stage.querySelector('video');if(v){v.muted=muted;v.play().catch(()=>{})}
 strip.hidden=r.media.length<=1;
 strip.innerHTML=r.media.map((id,i)=>'<button class="'+(i===fi?'sel':'')+'" data-fi="'+i+'" aria-label="'+(id>=7200?'展品册':vid(id)?'视频':'照片')+' '+(i+1)+'" aria-pressed="'+(i===fi)+'"><img alt="" src="t/'+id+'.jpg"><small>'+(vid(id)?icon('play')+fmt(durations[id]):id>=7200?'展品册':'照片')+'</small></button>').join('');
 requestAnimationFrame(()=>{let s=strip.querySelector('.sel');if(s)strip.scrollLeft=s.offsetLeft-strip.offsetLeft-strip.clientWidth/2+s.clientWidth/2})
}
function shift(by){if(pos+by<0||pos+by>=seq.length)return;pos+=by;show()}
function changeScale(v){
 let z=$('#zoomArea'),img=z.querySelector('img');if(!img)return;
 let x=(z.scrollLeft+z.clientWidth/2)/Math.max(1,z.scrollWidth),y=(z.scrollTop+z.clientHeight/2)/Math.max(1,z.scrollHeight);
 scale=Math.max(1,Math.min(5,v));img.style.height=img.style.width=scale*100+'%';img.style.cursor=scale===1?'zoom-in':'zoom-out';z.scrollTop=z.scrollHeight*y-z.clientHeight/2;z.scrollLeft=z.scrollWidth*x-z.clientWidth/2;
 $('#zoom [data-a=normal]').textContent=scale*100+'%';$('#zoom [data-a=minus]').disabled=scale===1;$('#zoom [data-a=plus]').disabled=scale===5
}
function enlarge(){
 let r=seq[pos],n=r.media[fi];$('#ztitle').textContent=(n>=7200?'展品册':'现场照片')+' · '+(fi+1)+' / '+r.media.length;
 $('#zoomArea').innerHTML='<img src="m/'+n+'.jpg" alt="'+r.title+'">';zoom.showModal();changeScale(1);
 $('#zoomArea img').onclick=()=>changeScale(scale>1?1:2.5)
}
function present(){
 $('#choices').innerHTML=[[spotlight,'sparkle','精选导览','从桌面机器人到数控加工'],[filtered,'grid','当前浏览结果','按当前筛选顺序播放'],[saved,'bookmark','我的收藏','按收藏先后顺序播放']].map(([l,g,n,t],i)=>'<button data-seq="'+i+'" '+(!l.length?'disabled':'')+'>'+icon(g)+'<span><b>'+n+' · '+l.length+' 项</b><small>'+t+'</small></span></button>').join('')+'<p>用左右方向键或底部按钮翻页。视频默认静音，可在播放器内开启原声。</p>';choose.showModal()
}
$('#present').onclick=present;
const player=$('#movie video');
const tourURL=player.src, movieTitle=movie.querySelector('.bar b'), originalTitle=movieTitle.textContent;
let tourFile, seekId=0;
async function playChapter(time){
 const id=++seekId;
 movieTitle.textContent=originalTitle;
 // Some static hosts serve an entire MP4 even when the browser requests a byte range.
 const ranges=player.seekable;
 const ready=Array.from({length:ranges.length},(_,i)=>ranges.start(i)<=time&&time<=ranges.end(i)).some(Boolean);
 if(time && !ready && !player.src.startsWith('blob:') && location.protocol!=='file:'){
  movieTitle.textContent='正在加载章节…';
  try{
   tourFile??=fetch(tourURL).then(res=>{
    if(!res.ok)throw Error('Video unavailable');
    return res.blob();
   }).then(blob=>URL.createObjectURL(blob));
   const src=await tourFile;
   if(id!==seekId||!movie.open)return;
   player.src=src;
   movieTitle.textContent=originalTitle;
  }catch{
   tourFile=null;
   if(id===seekId && movie.open)movieTitle.textContent='章节加载失败，请重试';
   return;
  }
 }
 player.currentTime=time;
 player.play().catch(()=>{});
}
$('#tour').onclick=()=>{movie.showModal();player.currentTime=0;player.play().catch(()=>{})};
$('#chapters').innerHTML=chapters.map(([t,id,n])=>'<button data-time="'+t+'">'+n+'</button>').join('');
player.ontimeupdate=()=>{$$('[data-time]').forEach((b,i)=>b.classList.toggle('sel',player.currentTime>=chapters[i][0]&&player.currentTime<(chapters[i+1]?.[0]||99)))};
movie.onclose=()=>{++seekId;player.pause();movieTitle.textContent=originalTitle};
detail.onclose=()=>{stopVideo();$('#body').innerHTML='';if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});detail.classList.remove('deckMode');deck=false};
function closeDialog(d){if(d===detail&&document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});d.close()}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,[data-a]');
 if(!b){if(e.target.tagName==='DIALOG'){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(e.target)}return}
 let d=b.dataset;
 if(d.page)return go(d.page);
 if(d.cat){cat=+d.cat;render();return}
 if(d.save)return save(+d.save);
 if(d.layout){layout=d.layout;render();return}
 if(d.open)return start(filtered,filtered.indexOf(get(d.open)));
 if(d.fi){fi=+d.fi;display();return}
 if(d.time!==undefined)return playChapter(+d.time);
 if(d.seq){choose.close();return start([spotlight,filtered,byId(saved)][+d.seq],0,true)}
 switch(d.a){
 case 'close':closeDialog(b.closest('dialog'));break;
 case 'prev':shift(-1);break;case 'next':shift(1);break;
 case 'deck':start(seq,pos,true);break;
 case 'zoom':enlarge();break;case 'normal':changeScale(1);break;case 'plus':changeScale(scale+.5);break;case 'minus':changeScale(scale-.5);break
 }
});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey)return;
 if(zoom.open){if(['+','='].includes(e.key))changeScale(scale+.5);if(e.key==='-')changeScale(scale-.5);return}
 if(detail.open&&e.target.tagName!=='VIDEO'){
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
 if(e.key===' '&&e.target.tagName!=='BUTTON'&&$('#body video')){e.preventDefault();let v=$('#body video');v.paused?v.play():v.pause()}return}
 if(!document.querySelector('dialog[open]')&&e.key==='/'&&e.target!==q){e.preventDefault();q.focus()}
});
window.addEventListener('scroll',()=>{$('#toTop').hidden=scrollY<650},{passive:true});$('#toTop').onclick=()=>window.scrollTo(0,0);

