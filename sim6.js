const canvas = document.getElementById('canvas6'); const ctx = canvas.getContext('2d');
function draw() {
    ctx.clearRect(0,0,800,400);
    let b = parseInt(document.getElementById('magB').value);
    // 자기력선 루프 표현
    ctx.strokeStyle='rgba(255,0,0,0.3)'; ctx.lineWidth=2;
    for(let i=1; i<=b*3; i++) {
        ctx.beginPath(); ctx.ellipse(400,200, 100 + i*30, 40 + i*15, 0, 0, Math.PI*2); ctx.stroke();
    }
    // 막대 자석
    ctx.fillStyle='#f44336'; ctx.fillRect(320, 185, 80, 30); ctx.fillStyle='#fff'; ctx.fillText("N", 350, 205); // N극
    ctx.fillStyle='#3f51b5'; ctx.fillRect(400, 185, 80, 30); ctx.fillStyle='#fff'; ctx.fillText("S", 440, 205); // S극
    requestAnimationFrame(draw);
}
window.onload = draw;