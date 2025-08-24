let star = 1;
const maxStage = 5;
const starDisplay = document.getElementById('star-count');

document.addEventListener('DOMContentLoaded', () => {
    updateUI(); // 初始化背景为 stage3_0
});

document.getElementById('get-star-btn').addEventListener('click', () => {
    if (star < maxStage) {
        star++;
        updateUI(); // 每次点击调用一次
    } else {
        alert("已经是最高等级！");
    }
});

function updateUI() {
    starDisplay.textContent = `star: ${star}`;

    const fadeLayer = document.getElementById('background-fade-layer');
    const nextBg = `url('images/tree/stage3_${star}.png')`;

    // 防止重复设置相同背景导致闪烁
    if (document.body.style.backgroundImage === nextBg) return;

    // 设置 fadeLayer 为新的背景图，初始透明
    fadeLayer.style.backgroundImage = nextBg;
    fadeLayer.style.opacity = 0;

    // 强制刷新
    void fadeLayer.offsetWidth;

    // 开始淡入
    fadeLayer.style.opacity = 1;

    // 等待过渡完成后再切换真正背景图
    setTimeout(() => {
        document.body.style.backgroundImage = nextBg;
        fadeLayer.style.opacity = 0;
    }, 800);
}
