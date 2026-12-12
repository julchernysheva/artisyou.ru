import * as T from 'three';
import {buildAgent} from './models.js';
import {OrbitControls} from './vendor/OrbitControls.js';

const $=s=>document.getElementById(s),host=$('scene');
const specs=[
['observer','Наблюдатель',[-3,6,-3],'Распознаёт формы.','Видит форму, но не подтверждает адрес.'],
['interpreter','Толкователь',[0,6,0],'Продолжает речь.','Связная речь не подтверждает присутствие адресата.'],
['predictor','Предсказатель',[3,6,-3],'Строит прогнозы.','Продлевает прошлые закономерности в пустой адрес.'],
['navigator','Навигатор',[-3,3,3],'Находит маршруты.','Сохраняет маршрут после исчезновения точки прибытия.'],
['keeper','Хранитель',[3,3,3],'Сохраняет данные и копии.','Следы сохранены; контекст может быть утрачен.'],
['generator','Генератор',[-3,-1,3],'Создаёт новые формы.','Завершённая форма не возвращает утраченный адрес.'],
['recommender','Рекомендатель',[0,-1,3],'Выделяет предложения и направляет внимание.','Принимает активность за присутствие адресата.'],
['censor','Цензор',[3,-1,3],'Пропускает или задерживает сигнал.','Может сузить допустимую речь до молчания.']
];
const scene=new T.Scene();scene.background=new T.Color('#efefea');const camera=new T.OrthographicCamera(-8,8,8,-8,.1,100);const target=new T.Vector3(0,2.5,0);camera.position.set(15,14.75,15);camera.lookAt(target);
let renderer;try{renderer=new T.WebGLRenderer({antialias:true});}catch(e){$('error').hidden=false;throw e;}renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;host.prepend(renderer.domElement);renderer.domElement.setAttribute('aria-label','Объёмное пространство восьми праагентов. Выберите прибор по подписи.');renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();document.body.dataset.ready='false';$('error').hidden=false;$('error').textContent='3D недоступно. Ниже сохранены все восемь описаний.';});
const controls=new OrbitControls(camera,renderer.domElement);controls.target.copy(target);controls.enableDamping=!matchMedia('(prefers-reduced-motion: reduce)').matches;controls.enablePan=true;controls.minZoom=.65;controls.maxZoom=3;controls.minPolarAngle=.3;controls.maxPolarAngle=1.45;controls.update();
scene.add(new T.HemisphereLight('#fffdf6','#817d72',2.2));const sun=new T.DirectionalLight('#fffaf0',3);sun.position.set(-5,14,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10});sun.shadow.normalBias=.025;scene.add(sun);
const light=new T.MeshStandardMaterial({color:'#a1a0a0',roughness:.9}),dark=new T.MeshStandardMaterial({color:'#464646',roughness:.9}),blue=new T.MeshStandardMaterial({color:'#1254ff',roughness:.6});
const architecture=new T.Group();scene.add(architecture);
function block(w,h,d,x,y,z,mat=light){const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;architecture.add(o);const outline=new T.LineSegments(new T.EdgesGeometry(o.geometry),new T.LineBasicMaterial({color:'#747169',transparent:true,opacity:.45}));o.add(outline);return o;}
// Two open architectural frames, joined by stairs. Based on the supplied left reference.
for(const y of [-1,6]){block(7.3,.65,1.3,0,y-.38,-3);block(1.3,.65,7.3,3,y-.38,0);block(1.3,.65,4.3,-3,y-.38,1.5);block(7.3,.65,1.3,0,y-.38,3);}
block(1.3,.65,4.3,0,5.62,1.5);block(1.3,4.5,1.3,0,3.4,0,dark);
block(1.3,6.8,1.3,-3,2.22,-3,dark);
block(1.3,.5,7.3,-3,2.68,0);block(1.3,.5,2.1,3,2.68,3);
function stairs(x,z0,y0,z1,y1){const steps=12;for(let i=0;i<steps;i++){const t=(i+.5)/steps;block(1.3,.24,Math.abs(z1-z0)/steps+.025,x,y0+(y1-y0)*t-.12,z0+(z1-z0)*t);}}
stairs(3,-1.5,6,2.3,3);stairs(-3,-.8,3,2.3,-1);
for(const [x,y,z,h] of [[-1.4,2,2,6],[1.5,5,-2,5]]){block(.12,h,.12,x,y,z,dark);block(.75,.12,.75,x,y-h*.22,z);}
const ground=new T.Mesh(new T.PlaneGeometry(200,200),new T.ShadowMaterial({opacity:.06}));ground.rotation.x=-Math.PI/2;ground.position.y=-4.5;ground.receiveShadow=true;scene.add(ground);
const objects=[];let selected=null;
for(const [id,name,p,fn,limit] of specs){const parent=new T.Group();parent.position.set(...p);scene.add(parent);const model=buildAgent(id);parent.add(model);const ring=new T.Mesh(new T.TorusGeometry(1.06,.022,8,64),blue);ring.rotation.x=-Math.PI/2;ring.position.y=-.04;ring.visible=false;parent.add(ring);const hit=new T.Mesh(new T.BoxGeometry(2,2,1.6),new T.MeshBasicMaterial({visible:false}));hit.position.y=.8;hit.userData.id=id;parent.add(hit);const b=document.createElement('button');b.className='label';b.textContent=name;b.setAttribute('aria-label','Выбрать: '+name);b.dataset.id=id;b.onclick=()=>select(id);$('labels').append(b);objects.push({id,name,p,fn,limit,parent,model,ring,hit,b});}
const mobile=matchMedia('(max-width: 700px), (max-height: 520px) and (max-width: 1000px)');
let detail=false,previous,source;
objects.forEach((o,i)=>{
 const n=String(i+1).padStart(2,'0');
 o.b.dataset.number=n;
 const choice=document.createElement('button');
 choice.innerHTML='<span>'+n+'</span>'+o.name;
 choice.setAttribute('aria-label',n+' '+o.name);choice.onclick=()=>select(o.id);
 $('picker').append(choice);
});
function inspect(o){
 if(!detail) {
  previous={pos:camera.position.clone(),target:controls.target.clone(),zoom:camera.zoom};
  source=document.activeElement;
 }
 detail=true;document.body.classList.add('detail');
 renderer.shadowMap.needsUpdate=true;architecture.visible=ground.visible=false;
 for(const a of objects){a.parent.visible=a===o;a.ring.visible=false;}
 const box=new T.Box3().setFromObject(o.model);
 const center=box.getCenter(new T.Vector3());
 const radius=box.getSize(new T.Vector3()).length()/2;
 controls.target.copy(center);camera.position.copy(center).add(new T.Vector3(15,11,15));
 controls.maxZoom=16;controls.enablePan=false;
 resize();camera.zoom=Math.min(camera.right,camera.top)*.93/radius;
 camera.updateProjectionMatrix();controls.update();
 $('close').focus({preventScroll:true});
}
function restore(){
 if(!detail)return;
 detail=false;document.body.classList.remove('detail');
 renderer.shadowMap.needsUpdate=true;architecture.visible=ground.visible=true;
 objects.forEach(a=>a.parent.visible=true);
 controls.enablePan=true;controls.maxZoom=3;
 camera.position.copy(previous.pos);controls.target.copy(previous.target);camera.zoom=previous.zoom;
 camera.updateProjectionMatrix();controls.update();
}
$('overview').onclick=closePanel;
mobile.addEventListener('change',()=>{closePanel();resize()});
function select(id){selected=id;for(const o of objects){o.ring.visible=o.id===id;o.b.classList.toggle('active',o.id===id);o.b.setAttribute('aria-pressed',String(o.id===id));}const o=objects.find(o=>o.id===id);$('name').textContent=o.name;$('function').textContent=o.fn;$('limit').textContent=o.limit;$('panel').hidden=false;host.dataset.selected=id;$('article-link').href='https://artisyou.ru/bogobot/?node='+id.toUpperCase();if(mobile.matches)inspect(o);}
function closePanel(){dirty=true; const was=detail;restore();$('panel').hidden=true; if(was)source?.focus?.({preventScroll:true});else objects.find(o=>o.id===selected)?.b.focus({preventScroll:true}); for(const a of objects){a.ring.visible=false;a.b.classList.remove('active');a.b.setAttribute('aria-pressed','false')}selected=null;delete host.dataset.selected; } $('close').onclick=closePanel;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('panel').hidden)closePanel();});function rotate(angle){camera.position.sub(controls.target).applyAxisAngle(new T.Vector3(0,1,0),angle).add(controls.target);controls.update();}function zoom(f){dirty=true;camera.zoom=T.MathUtils.clamp(camera.zoom*f,.65,3);camera.updateProjectionMatrix();}$('left').onclick=()=>rotate(-.35);$('right').onclick=()=>rotate(.35);$('plus').onclick=()=>zoom(1.25);$('minus').onclick=()=>zoom(.8);$('fit').onclick=()=>{closePanel();camera.position.set(15,14.75,15);camera.zoom=1;controls.target.copy(target);camera.updateProjectionMatrix();controls.update();$('panel').hidden=true;};
let down=null;const ray=new T.Raycaster();renderer.domElement.addEventListener('pointerdown',e=>{down=e.isPrimary&&!detail?[e.clientX,e.clientY]:null});renderer.domElement.addEventListener('pointerup',e=>{if(detail||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const hit=ray.intersectObjects(objects.map(o=>o.hit));if(hit.length)select(hit[0].object.userData.id);});
function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);const size=mobile.matches?Math.max(7.7,5.75*h/w):Math.max(8.2,6.5*h/w);camera.left=-size*w/h;camera.right=size*w/h;camera.top=size;camera.bottom=-size;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(host);resize();
window.agentQA={get models(){return objects.map(o=>{let meshes=0,sprites=0;o.model.traverse(n=>{if(n.isMesh)meshes++;if(n.isSprite)sprites++;});return {id:o.id,meshes,sprites,position:o.parent.position.toArray()};});},get render(){return {calls:renderer.info.render.calls,triangles:renderer.info.render.triangles};}};
let dirty=true;
document.addEventListener('visibilitychange',()=>dirty=true);
renderer.domElement.addEventListener('pointercancel',()=>down=null);
function fitDetail(){
 if(!detail)return;
 const box=new T.Box3().setFromObject(objects.find(o=>o.id===selected).model);
 camera.zoom=Math.min(16,Math.min(camera.right,camera.top)*1.98/box.getSize(new T.Vector3()).length());
 camera.updateProjectionMatrix();dirty=true;
}
new ResizeObserver(fitDetail).observe(host);
controls.addEventListener('change',()=>dirty=true);
new ResizeObserver(()=>dirty=true).observe(host);
document.addEventListener('click',()=>dirty=true,true);
document.addEventListener('pointerup',()=>dirty=true,true);
function frame(){requestAnimationFrame(frame);if(document.hidden)return;controls.update();if(!dirty)return;dirty=false;for(const o of objects){const p=o.parent.position.clone();p.y-=.35;p.project(camera);o.b.style.left=((p.x+1)*host.clientWidth/2+(mobile.matches&&o.id==='observer'?34:0))+'px';o.b.style.top=(1-p.y)*host.clientHeight/2+'px';o.b.hidden=p.x< -1||p.x>1||p.y< -1||p.y>1;}if(mobile.matches&&!detail){
 const seen=[];
 for(const a of objects){
 const x=parseFloat(a.b.style.left),y=parseFloat(a.b.style.top);
 a.b.hidden=x<16||x>host.clientWidth-16||y>host.clientHeight-32||y<0||seen.some(([u,v])=>Math.abs(x-u)<33&&Math.abs(y-v)<33);
 if(!a.b.hidden)seen.push([x,y]);
 }}
host.dataset.zoom=camera.zoom;host.dataset.camera=camera.position.toArray().map(v=>v.toFixed(2)).join(',');renderer.render(scene,camera);}frame();

document.body.dataset.ready='true';
