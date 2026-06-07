const canvas = document.getElementById('canvas10'); const ctx = canvas.getContext('2d');
let flowX = 150;
function draw() {
    ctx.clearRect(0,0,800,300);
    let mode = document.getElementById('circuitMode').value;
    ctx.strokeStyle='#333'; ctx.lineWidth=4;
    if(mode === 'series') {
        // 직렬 기본 도선 구조
        ctx.strokeRect(150, 80, 500, 140);
        ctx.fillStyle='#ff9800'; ctx.fillRect(300, 70, 50, 20); ctx.fillRect(450, 70, 50, 20);
        flowX += 1.5; if(flowX > 650) flowX = 150;
        document.getElementById('txt10').innerText = "🔌 직렬 특징: 저항이 한 줄로 연결되어 합성 저항이 커지므로 전하의 흐름(전류) 속도가 느립니다.";
    } else {
        // 병렬 도선 분기 구조
        ctx.beginPath(); ctx.moveTo(150,150); ctx.lineTo(300,150); ctx.lineTo(300,80); ctx.lineTo(500,80); ctx.lineTo(500,150); ctx.lineTo(650,150);
        ctx.moveTo(300,150); ctx.lineTo(300,220); ctx.lineTo(500,220); ctx.lineTo(500,150); ctx.stroke();
        ctx.fillStyle='#9c27b0'; ctx.fillRect(370, 70, 50, 20); ctx.fillRect(370, 210, 50, 20);
        flowX += 4; if(flowX > 650) flowX = 150;
        document.getElementById('txt10').innerText = "⚡ 병렬 특징: 전기가 흐르는 길이 여러 갈래로 분산되어 합성 저항이 작아지므로 전체 전류 속도가 매우 빠릅니다.";
    }
    // 흐르는 전하 입자 노란색 점 시각화
    ctx.fillStyle='#ffeb3b'; ctx.beginPath(); ctx.arc(flowX, 80, 6, 0, Math.PI*2); ctx.fill();
    requestAnimationFrame(draw);
}
window.onload = draw;