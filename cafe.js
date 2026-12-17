function cafeAnimations(root, all) {
 const {animate, stagger, utils}=window.anime
 const enter=(elements,offset=26,delay=0)=>animate(elements,{
   opacity:[0.12,1],y:[offset,0],duration:720,delay,ease:'outCubic'
 })
 const title=root.querySelector('h1')
 title.setAttribute('aria-label',title.innerText.replace(/\s+/g,' '))
 for(const parent of [title,title.querySelector('em')]){
   for(const node of [...parent.childNodes])if(node.nodeType===3){
     node.replaceWith(...node.textContent.split(/(\s+)/).map(word=>{
       if(!word.trim())return word
       const group=document.createElement('span')
       group.style.whiteSpace='nowrap'
       group.setAttribute('aria-hidden','true')
       for(const letter of word){
         const glyph=document.createElement('span')
         glyph.style.display='inline-block'
         glyph.textContent=letter
         group.append(glyph)
       }
       return group
     }))
   }
 }
 enter(all('h1 span span'),20,stagger(32))
 enter(all('.framer-1q91fqk > :not(h1)'),18,stagger(75,{start:130}))
 enter('.visual',30)
 enter(all('.visual > div'),16,stagger(105,{start:300}))
 const observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries)if(isIntersecting){
     observer.unobserve(target)
     if(target.matches('.gallery,.quotes'))enter([...target.children],32,stagger(110))
     else enter(target)
   }
 },{rootMargin:'0px 0px -3% 0px'})
 all('[data-reveal]').forEach(el=>observer.observe(el))
 const hero=root.querySelector('.visual img')
 let pending=false
 function scroll(){
   if(pending)return
   pending=true
   requestAnimationFrame(()=>{
     pending=false
     utils.set(hero,{y:Math.min(26,Math.max(0,scrollY*.055))})
   })
 }
 addEventListener('scroll',scroll,{passive:true})
 scroll()
 for(const el of all('.btn,.gallery img,.quotes a')){
   let animation
   const bounce=scale=>{
     animation?.pause()
     animation=animate(el,{scale,duration:480,ease:'outBack(1.6)'})
   }
   el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')bounce(1.035)})
   el.addEventListener('pointerdown',()=>bounce(.965))
   for(const event of ['pointerleave','pointerup','pointercancel'])el.addEventListener(event,()=>bounce(1))
 }
}
