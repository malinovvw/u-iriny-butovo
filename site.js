const {animate}=Motion;

function activate(root,notice){
 const all=q=>Array.from(root.querySelectorAll(q))
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 const animations=[]
 const play=(el,frames,options)=>{if(!reduced)animations.push(animate(el,frames,options))}
 if(!reduced && window.anime) cafeAnimations(root,all)
 const ticker=root.querySelector('ul:has(.ticker-item)')
 if(ticker){
   ticker.style.opacity=1
   const distance=ticker.scrollWidth/2
   if(distance)play(ticker,{transform:['translateX(0px)','translateX(-'+distance+'px)']},{duration:distance/40,repeat:Infinity,ease:'linear'})
 }
 const menus=all('nav')
 function menu(open){
   if(menus.length!==2)return
   menus[0].hidden=open;menus[1].hidden=!open
   if(open)play(menus[1],{opacity:[.5,1],y:[-10,0]},{duration:.25})
 }
 for(const el of all('[data-framer-name="Menu Button"]')){
   el.role='button';el.tabIndex=0;el.ariaLabel='Меню'
 }
 function toggle(el,open){
   const panel=el.nextElementSibling
   if(!panel)return
   el.ariaExpanded=String(open)
   panel.hidden=!open
   if(open)play(panel,{opacity:[0,1],height:[0,'auto']},{duration:.32})
   const icon=el.querySelector('[data-framer-name="Toggle"]')
   if(icon)icon.replaceWith(el.icons[Number(open)].cloneNode(true))
   el.parentElement.className=el.states[Number(open)]
 }
 for(const section of all('section:has(> *)')){
   const rows=[...section.querySelectorAll('[data-toggle]')]
   if(rows.length<2||rows[0].closest('section')!==section)continue
   const samples=[rows[1],rows[0]]
   const icons=[]
   const states=samples.map(row=>row.parentElement.className)
   for(const row of rows){
     row.icons=icons
     row.states=states
     if(row===rows[0])continue
   }
 }
 root.onclick=e=>{
   const button=e.target.closest('[data-framer-name="Menu Button"]')
   if(button)menu(!button.closest('[data-expanded]'))
   if(e.target.closest('a'))menu(false)
   const el=e.target.closest('[data-toggle]')
   if(!el)return
   const open=el.ariaExpanded!=='true'
   for(const other of el.closest('section').querySelectorAll('[data-toggle]'))toggle(other,other===el&&open)
 }
 root.onkeydown=e=>{
   if(e.key==='Escape')menu(false)
   if(['Enter',' '].includes(e.key)&&e.target.matches('[role=button]')){e.preventDefault();e.target.click()}
 }
 root.onsubmit=e=>{e.preventDefault();notice(true)}
 return ()=>{animations.forEach(a=>a.stop());root.onclick=root.onkeydown=root.onsubmit=null}
}

activate(document.querySelector('#main'))