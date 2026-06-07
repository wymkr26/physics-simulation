const canvas = document.getElementById('canvas9'); const ctx = canvas.getContext('2d');
function draw() {
    ctx.clearRect(0,0,800,300);
    let v = parseFloat(document.getElementById('volt').value);
    let r = parseFloat(document.getElementById('res').value);
    let current = (v / r).toFixed(2);
    // 회로 선선 테두리
    ctx.strokeStyle='#444'; ctx.lineWidth=4; ctx.strokeRect(150, 50, 500, 200);
    // 배터리 기호 표시
    ctx.fillStyle='#000'; ctx.fillRect(135,130,30,40); ctx.fillText("Battery", 90, 155);
    // 필라멘트 광원 전구 표현
    let glowSize = current * 8;
    if(glowSize > 0) {
        let gradient = ctx.createRadialGradient(400,250, 2, 400,250, glowSize*3);
        gradient.addColorStop(0, 'rgba(255, 235, 59, 1)'); gradient.addColorStop(1, 'rgba(255, 235, 59, 0)');
        ctx.fillStyle = gradient; ctx.beginPath(); ctx.arc(400,250, glowSize*3, 0, Math.PI*2); ctx.fill();
    }
    ctx.fillStyle='#000'; ctx.fillText(`Filament (R=${r}Ω)`, 360, 220);
    document.getElementById('txt9').innerText = `⚡ 계측 대시보드: 인가 전압 ${v}V / 저항 ${r}Ω ➔ 회로 전체에 흐르는 전류 I = ${current} Amperes`;
    requestAnimationFrame(draw);
}
window.onload = draw;