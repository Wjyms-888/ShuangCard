// Engraved silk contours. Repaint on palette and viewport changes only.
;(()=>{
 const canvas=document.querySelector('.terrain canvas'),g=canvas.getContext('2d')
 function draw(){
  const dark=document.body.classList.contains('dark')
  const w=canvas.clientWidth,h=canvas.clientHeight,k=Math.min(1.6,devicePixelRatio,2400/w)
  canvas.width=w*k;canvas.height=h*k
  g.scale(k,k)
  const colors=dark?['#748984','#57656d','#656070','#9f826c','#354446']:['#a5b7ae','#a8b3bf','#b2acbf','#d5af95','#b1bfb8']
  const ink=dark?'#fff0ce':'#5a534a'
  const cx=w*.5,cy=h*.476
  // Offset, overlapping ridgelines; each family shares a changing curve.
  for(let j=0;j<5;j++){
   const path=t=>{
    const p=new Path2D()
    p.moveTo(-.04*w,h*(.32+j*.11+t*.3))
    p.bezierCurveTo(w*(.24+t*.08),h*(.14+j*.17+t*.58),w*(.4-t*.18),h*(1.04-j*.033-t*.12),w*.58,h*(.68-j*.035+t*.27))
    p.bezierCurveTo(.76*w,h*(.55-j*.09+t*.5),w*(.78+t*.17),h*(.12+j*.15+t*.27),1.03*w,h*(.28+j*.128+t*.3))
    return p
   }
   const p=path(0)
   p.lineTo(w,h*1.1);p.lineTo(0,h*1.1);p.closePath()
   const gradient=g.createLinearGradient(0,0,w,h*.23)
   gradient.addColorStop(0,colors[j]);gradient.addColorStop(.48,colors[(j+1)%5]);gradient.addColorStop(1,colors[(j+4)%5])
   g.fillStyle=gradient;g.globalAlpha=dark?.19:.24;g.fill(p)
   for(let i=0;i<55;i++){
    g.strokeStyle=ink;g.lineWidth=i===0?1:.55
    g.globalAlpha=(i===0?.4:.25)*(1-i/55)**2
    g.stroke(path(i/60))
   }
  }
  const r=Math.min(w*.455,h*.63)
  g.save();g.translate(cx,cy)
  function star(x,y,size){
   g.save();g.translate(x,y);g.scale(size,size);g.fillStyle=ink;g.globalAlpha=.9
   g.beginPath();g.moveTo(0,-1)
   for(let i=0;i<4;i++){g.quadraticCurveTo(.08,-.08,.76,0);g.rotate(Math.PI/2)}
   g.fill();g.restore()
  }
  for(const [angle,a,b] of [[-.37,1,.43],[.34,.87,.59],[-.12,.7,.73]]){
   g.save();g.rotate(angle)
   g.globalAlpha=.36;g.strokeStyle=ink;g.lineWidth=.8
   g.beginPath();g.ellipse(0,0,r*a,r*b,0,0,Math.PI*2);g.stroke()
   const t=angle<-.2?-.37:angle>0?2.2:3.6
   star(Math.cos(t)*r*a,Math.sin(t)*r*b,angle<-.2?12:7)
   g.restore()
  }
  g.restore()
  const tile=document.createElement('canvas');tile.width=tile.height=180
  const c=tile.getContext('2d'),noise=c.createImageData(180,180)
  let seed=725
  for(let i=0;i<noise.data.length;i+=4){
   seed=seed*16807%2147483647
   noise.data[i]=noise.data[i+1]=noise.data[i+2]=seed%256;noise.data[i+3]=255
  }
  c.putImageData(noise,0,0)
  g.globalAlpha=dark?.036:.05;g.fillStyle=g.createPattern(tile,'repeat');g.fillRect(0,0,w,h)
 }
 new ResizeObserver(draw).observe(canvas)
 window.addEventListener('palettechange',draw)
})()
