/* Run before the first paint, including local file navigation. */
;(()=>{
 const key='shuang-nocturne',body=document.body
 function apply(dark){
  body.classList.toggle('dark',dark)
  for(const button of document.querySelectorAll('[data-theme]')){
   const name=dark?'切换至浅色主题':'切换至深色主题'
   button.querySelector('use')?.setAttribute('href',dark?'#sun':'#moon')
   button.title=name
   button.setAttribute('aria-label',name)
  }
  window.dispatchEvent(new Event('palettechange'))
 }
 function sync(){
  try{apply(localStorage.getItem(key)!=='light')}catch{apply(true)}
 }
 sync()
 document.addEventListener('DOMContentLoaded',sync)
 window.addEventListener('pageshow',e=>{if(e.persisted)sync()})
 window.addEventListener('storage',e=>{if(e.key===key)sync()})
 document.addEventListener('click',e=>{
  if(!e.target.closest('[data-theme]'))return
  const dark=!body.classList.contains('dark')
  apply(dark)
  try{localStorage.setItem(key,dark?'dark':'light')}catch{}
 })
})()
