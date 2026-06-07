const canvas = document.getElementById('canvas7'); const ctx = canvas.getContext('2d');
let particles = [], barrier = true;
function init() {
    barrier = true; particles = [];
    for(let i=0; i<30; i++) particles.push({x:Math.random()*350+20, y:Math.random()*260+20, vx:Math.random()*4-2, vy:Math.random()*4-2, c:'#f44336'});
    for(let i=0; i<30; i++) particles.push({x:Math.random()*350+420, y:Math.random()*260+20, vx:Math.random()*1-0.5, vy:Math.random()*1-0.5, c:'#2196f3'});
    draw();
}
function draw() {
    ctx.clearRect(0,0,800,300);
    if(barrier) { ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(400,0); ctx.lineTo(400,300); ctx.stroke(); }
    particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if(p.y<5 || p.y>295) p.vy *= -1;
        if(barrier) {
            if(p.c==='#f44336' && p.x>390) p.vx*=-1; if(p.c==='#2196f3' && p.x<410) p.vx*=-1;
        }
        if(p.x<5 || p.x>795) p.vx *= -1;
        ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI*2); ctx.fill();
    });
    requestAnimationFrame(draw);
}
document.getElementById('mixBtn').addEventListener('click', () => { barrier=false; document.getElementById('txt7').innerText="📢 접촉 완료: 에너지가 높은 분자에서 낮은 분자로 열이 이동하여 평형으로 향합니다."; });
document.getElementById('reset7').addEventListener('click', init); window.onload = init;