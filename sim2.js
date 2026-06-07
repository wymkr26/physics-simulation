const canvas2 = document.getElementById('canvas2');
const ctx2 = canvas2.getContext('2d');

let ballY, initialY, velocity, animation2;
let maxEnergy, currentPE, currentKE, currentTE;
const floorY = 350;

function resetSim2() {
    cancelAnimationFrame(animation2);
    initialY = floorY - parseInt(document.getElementById('heightSlider').value);
    ballY = initialY;
    velocity = 0;
    currentTE = 0;
    
    // 기초 에너지 공식 정의 (mgh 대용)
    maxEnergy = (floorY - initialY);
    currentPE = maxEnergy;
    currentKE = 0;
    
    updateBars();
    draw2();
}

function draw2() {
    ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
    
    // 바닥 평면 그리기
    ctx2.fillStyle = '#bc8f8f';
    ctx2.fillRect(0, floorY, canvas2.width, 10);

    // 낙하 물체 (사과 콘셉트 원형)
    ctx2.beginPath();
    ctx2.arc(250, ballY, 15, 0, Math.PI * 2);
    ctx2.fillStyle = '#e53935';
    ctx2.fill();
    ctx2.closePath();
}

function updateSim2() {
    let useFriction = document.getElementById('frictionCheck').checked;
    
    // 중력 가속도 효과 적용
    velocity += 0.4;
    if (useFriction) {
        velocity *= 0.98; // 간단한 공기항력 시뮬레이션
    }
    ballY += velocity;

    // 바닥 충돌 처리
    if (ballY >= floorY - 15) {
        ballY = floorY - 15;
        currentKE = 0;
        currentPE = 0;
        if(useFriction) currentTE = maxEnergy; 
        updateBars();
        draw2();
        cancelAnimationFrame(animation2);
        return;
    }

    // 에너지 계산 변환식
    currentPE = Math.max(0, floorY - 15 - ballY);
    let totalMechanicNow = maxEnergy - currentPE;
    
    if(useFriction) {
        currentTE = totalMechanicNow * 0.15; // 마찰로 손실된 부분 누적
        currentKE = Math.max(0, totalMechanicNow - currentTE);
    } else {
        currentKE = totalMechanicNow;
        currentTE = 0;
    }

    updateBars();
    draw2();
    animation2 = requestAnimationFrame(updateSim2);
}

function updateBars() {
    let kePercent = (currentKE / maxEnergy) * 100;
    let pePercent = (currentPE / maxEnergy) * 100;
    let tePercent = (currentTE / maxEnergy) * 100;

    document.getElementById('keBar').style.width = kePercent + '%';
    document.getElementById('keBar').innerText = `KE: ${Math.round(currentKE)}J`;
    
    document.getElementById('peBar').style.width = pePercent + '%';
    document.getElementById('peBar').innerText = `PE: ${Math.round(currentPE)}J`;

    document.getElementById('teBar').style.width = tePercent + '%';
    document.getElementById('teBar').innerText = `Thermal: ${Math.round(currentTE)}J`;
}

document.getElementById('dropBtn').addEventListener('click', updateSim2);
document.getElementById('resetBtn2').addEventListener('click', resetSim2);
document.getElementById('heightSlider').addEventListener('input', resetSim2);

window.onload = resetSim2;