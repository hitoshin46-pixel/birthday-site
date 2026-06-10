window.addEventListener("DOMContentLoaded", () => {

    const secretPhotos = [1, 10, 23, 40];
    const track = document.querySelector('.slider-track');

    if (!track) {
        console.error("slider-track not found");
        return;
    }

    for (let i = 1; i <= 46; i++) {

        const isSecret = secretPhotos.includes(i);

        const wrapper = document.createElement("div");
        wrapper.className = "slide-wrapper";

        const img = document.createElement("img");
        img.src = `${i}.jpg`;
        img.className = "slide";

        if (isSecret) {
            img.classList.add("secret-photo");
        }

        wrapper.appendChild(img);
        track.appendChild(wrapper);
    }

});

const targetPass = "0611";
let inputPass = "";

const bgm = document.getElementById('bgm');
const musicToggleBtn = document.getElementById('music-toggle');

// --- キラキラパーティクルエフェクト ---
const canvas = document.getElementById('sparkle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = `rgba(255, 255, 255, ${Math.random() * 0.7})`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
    }
    requestAnimationFrame(animateParticles);
}
animateParticles();

// スライダーの傾き調整
const slides = document.querySelectorAll('.slide-wrapper');
slides.forEach(slide => {
    slide.style.setProperty('--r', Math.random());
});

// --- パスワード入力 ---
function press(num) {
    if (inputPass.length < 4) {
        inputPass += num;
        updateDots();
    }
}

function clearInput() {
    inputPass = "";
    updateDots();
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        if (i < inputPass.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    });
}

function check() {
    if (inputPass === targetPass) {
        bgm.play().catch(e => console.log("Music play failed:", e));
        
        document.getElementById('login-screen').classList.remove('active');
        document.getElementById('surprise-screen').classList.add('active');
        
        // ★パスワード成功時に音楽切り替えボタンを表示★
        musicToggleBtn.classList.remove('hidden');
    } else {
        alert("Incorrect password... (>_<)");
        clearInput();
    }
}

// ★音楽の再生・停止を切り替える関数★
function toggleMusic() {
    if (bgm.paused) {
        bgm.play();
        musicToggleBtn.innerText = "🔊";
    } else {
        bgm.pause();
        musicToggleBtn.innerText = "🔇";
    }
}

// ケーキ演出
function igniteSurprise() {
    const end = Date.now() + (5 * 1000);
    const colors = ['#ffffff', '#ff80ab', '#ff1744', '#fff176'];
    const shapes = ['circle', 'square', 'heart', 'star'];

    (function frame() {
        confetti({ 
            particleCount: 6, angle: 60, spread: 55, origin: { x: 0, y: 0.8 }, colors: colors, 
            shapes: [shapes[Math.floor(Math.random()*4)]], scalar: 1.2
        });
        confetti({ 
            particleCount: 6, angle: 120, spread: 55, origin: { x: 1, y: 0.8 }, colors: colors, 
            shapes: [shapes[Math.floor(Math.random()*4)]], scalar: 1.2
        });
        
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    document.getElementById('cake').style.display = 'none';
    document.querySelector('.cake-section .instruction').style.display = 'none';
    document.getElementById('slider-container').classList.remove('hidden');
    
    setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 300);
}

/* ==========================
   Final Video Surprise
========================== */



const memoryVideo =
    document.getElementById("memory-video");

const videoOverlay =
    document.getElementById("video-overlay");


document.addEventListener("click", (e) => {

    const img = e.target.closest(".secret-photo");
    if (!img) return;

    // BGMを弱める
    fadeAudio(bgm, 0.2, 1000);

    // 動画表示
    memoryVideo.classList.add("active");
    videoOverlay.classList.add("active");

    memoryVideo.play();
});

function fadeAudio(audio, targetVolume, duration = 1000) {
    const start = audio.volume;
    const step = (targetVolume - start) / (duration / 50);

    const timer = setInterval(() => {

        audio.volume += step;

        if (
            (step < 0 && audio.volume <= targetVolume) ||
            (step > 0 && audio.volume >= targetVolume)
        ) {
            audio.volume = targetVolume;
            clearInterval(timer);
        }

    }, 50);
}

document.addEventListener("DOMContentLoaded", () => {

    const name = document.getElementById("secret-name");

    const video = document.getElementById("memory-video");
    const overlay = document.getElementById("video-overlay");
    const bgm = document.getElementById("bgm");

    name.addEventListener("click", () => {

        // BGMを少し下げる
        if (bgm) {
            fadeAudio(bgm, 0.2, 1000);
        }

        // 動画表示
        video.classList.add("active");
        overlay.classList.add("active");

        video.play().catch(() => {});
    });

});

const backButton = document.getElementById("back-button");
const video = document.getElementById("memory-video");
const overlay = document.getElementById("video-overlay");

function showVideo() {
    video.classList.add("active");
    overlay.classList.add("active");
    backButton.classList.add("show");
    fadeAudio(bgm, 0.1, 82000); // 0.15 = かなり小さめ
    video.play().catch(()=>{});
}

function hideVideo() {
    video.pause();
    video.classList.remove("active");
    overlay.classList.remove("active");
    backButton.classList.remove("show");
}

backButton.addEventListener("click", hideVideo);

backButton.classList.add("show");

document.getElementById("final-message").classList.remove("hidden");