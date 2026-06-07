const canvas = document.getElementById('canvas5'); const ctx = canvas.getContext('2d');
function draw() {
    ctx.clearRect(0,0,800,400);
    // 수도꼭지
    ctx.fillStyle='#888'; ctx.fillRect(200,0,40,40);
    let q = parseFloat(document.getElementById('charge').value);
    // 대전 풍선
    ctx.fillStyle='#e91e63'; ctx.beginPath(); ctx.arc(450, 180, 40, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle='#fff'; ctx.fillText(`Q = -${q}`, 435, 185);
    // 물줄기 그리기 (수식 곡선화)
    ctx.beginPath(); ctx.moveTo(220, 40);
    for(let y=40; y<=400; y+=10) {
        let pull = 0; if(y > 100) { pull = (q * (y-40)) / 150; }
        ctx.lineTo(220 + pull, y);
    }
    ctx.strokeStyle='#2196f3'; ctx.lineWidth=4; ctx.stroke();
    requestAnimationFrame(draw);
}
window.onload = draw;