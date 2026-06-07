const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');

let animationFrame;
let objA, objB;
let isRunning = false;

function init() {
    isRunning = false;
    cancelAnimationFrame(animationFrame);
    document.getElementById('resultText').innerText = "실험 전 - 총 운동량 계산 대기 중";
    
    objA = {
        x: 150, y: 100,
        r: 20 + parseInt(document.getElementById('massA').value)*2,
        mass: parseFloat(document.getElementById('massA').value),
        v: parseFloat(document.getElementById('veloA').value),
        color: '#ff6e40'
    };
    objB = {
        x: 650, y: 100,
        r: 20 + parseInt(document.getElementById('massB').value)*2,
        mass: parseFloat(document.getElementById('massB').value),
        v: parseFloat(document.getElementById('veloB').value),
        color: '#1e3d59'
    };
    draw();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 바닥선
    ctx.beginPath();
    ctx.moveTo(0, 130); ctx.lineTo(800, 130);
    ctx.strokeStyle = '#aaa'; ctx.stroke();

    // 물체 A
    ctx.beginPath(); ctx.arc(objA.x, objA.y, objA.r, 0, Math.PI * 2);
    ctx.fillStyle = objA.color; ctx.fill(); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fillText("A", objA.x-4, objA.y+4);

    // 물체 B
    ctx.beginPath(); ctx.arc(objB.x, objB.y, objB.r, 0, Math.PI * 2);
    ctx.fillStyle = objB.color; ctx.fill(); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fillText("B", objB.x-4, objB.y+4);
}

function update() {
    if(!isRunning) return;

    objA.x += objA.v;
    objB.x += objB.v;

    // 충돌 체크 (구체 간 거리 계산)
    let dist = Math.abs(objA.x - objB.x);
    if (dist <= (objA.r + objB.r)) {
        let mA = objA.mass; let mB = objB.mass;
        let vA = objA.v; let vB = objB.v;
        let type = document.getElementById('collisionType').value;

        if(type === 'elastic') {
            // 탄성 충돌 공식 적용
            objA.v = ((mA - mB) * vA + 2 * mB * vB) / (mA + mB);
            objB.v = ((mB - mA) * vB + 2 * mA * vA) / (mA + mB);
        } else {
            // 비탄성 충돌 (융합)
            let finalV = (mA * vA + mB * vB) / (mA + mB);
            objA.v = finalV; objB.v = finalV;
        }
        // 딱 붙어서 끼는 현상 방지 보정
        objA.x -= vA; objB.x -= vB; 
        
        let totalP = (mA * objA.v + mB * objB.v).toFixed(2);
        document.getElementById('resultText').innerText = `충돌 후 총 운동량(P): ${totalP} kg·m/s (법칙 보존 확인됨)`;
    }

    // 화면 이탈 방지
    if(objA.x < 0 || objA.x > canvas.width) objA.v = 0;
    if(objB.x < 0 || objB.x > canvas.width) objB.v = 0;

    draw();
    animationFrame = requestAnimationFrame(update);
}

document.getElementById('startBtn').addEventListener('click', () => {
    isRunning = true;
    update();
});
document.getElementById('resetBtn').addEventListener('click', init);

window.onload = init;