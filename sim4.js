const canvas = document.getElementById('canvas4'); const ctx = canvas.getContext('2d');
let rx, ry, rv, active=false, step=0;
function reset() { rx = 400; ry = 300; active=false; step=0; draw(); }
function draw() {
    ctx.clearRect(0,0,800,400);
    ctx.fillStyle='#4caf50'; ctx.beginPath(); ctx.arc(400,350,60,0,Math.PI*2); ctx.fill(); // 지구
    ctx.fillStyle='#ffffff'; ctx.fillRect(rx-5, ry-10, 10, 20); // 로켓
    if(active) {
        let v = parseFloat(document.getElementById('escV').value);
        if(v >= 11) { ry -= v*0.5; document.getElementById('txt4').innerText = "🚀 속도가 충분합니다! 중력장을 뚫고 우주로 대탈출 성공!"; }
        else { 
            step += 0.1; ry -= (v*0.6 - 1.5*step); 
            if(ry >= 290) { ry=290; active=false; document.getElementById('txt4').innerText = "💥 추락! 탈출 속도 부족으로 행성 중력에 잡혔습니다."; }
        }
        draw(); requestAnimationFrame(draw);
    }
}
document.getElementById('launchBtn').addEventListener('click', () => { active=true; draw(); });
document.getElementById('resetBtn').addEventListener('click', reset); window.onload = reset;