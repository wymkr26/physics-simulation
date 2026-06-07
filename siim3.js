const canvas = document.getElementById('canvas3'); const ctx = canvas.getContext('2d');
let angle = 0;
function draw() {
    ctx.clearRect(0,0,800,400);
    ctx.fillStyle='#ffb74d'; ctx.beginPath(); ctx.arc(400,200,25,0,Math.PI*2); ctx.fill(); // 태양
    let r = parseFloat(document.getElementById('radius').value);
    let x = 400 + r * Math.cos(angle); let y = 200 + r * Math.sin(angle);
    ctx.strokeStyle='#333355'; ctx.beginPath(); ctx.arc(400,200,r,0,Math.PI*2); ctx.stroke(); // 궤도선
    ctx.fillStyle='#64b5f6'; ctx.beginPath(); ctx.arc(x,y,10,0,Math.PI*2); ctx.fill(); // 행성
    angle += 0.02;
    let computedMass = (r * r * 0.15).toFixed(1);
    document.getElementById('txt3').innerText = `🔭 관측 결과: 궤도 반지름 ${r}km 일 때, 중심 천체의 추정 질량계수 M = ${computedMass} × 10^24 kg`;
    requestAnimationFrame(draw);
}
document.getElementById('calcBtn').addEventListener('click', () => {}); window.onload = draw;