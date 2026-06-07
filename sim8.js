const canvas = document.getElementById('canvas8'); const ctx = canvas.getContext('2d');
function draw() {
    ctx.clearRect(0,0,800,300);
    let t = parseFloat(document.getElementById('temp').value);
    let pistonX = 200 + t * 1.5;
    // 기체 방 외곽선
    ctx.strokeStyle='#333'; ctx.lineWidth=6; ctx.strokeRect(50, 50, 500, 150);
    // 내부 기체 압축/팽창 컬러 색감
    ctx.fillStyle=`rgba(244, 67, 54, ${t/350})`; ctx.fillRect(53, 53, pistonX - 53, 144);
    // 피스톤 헤드
    ctx.fillStyle='#9e9e9e'; ctx.fillRect(pistonX, 45, 20, 160);
    // 피스톤 축
    ctx.fillRect(pistonX+20, 115, 300, 20);
    let workDone = Math.round(t * 1.25);
    document.getElementById('txt8').innerText = `⚙️ 기체 부피 상태 수치: 외부로 밀어낸 거리 ΔV ➔ 완료한 기체의 일(W) = ${workDone} Joules`;
    requestAnimationFrame(draw);
}
window.onload = draw;