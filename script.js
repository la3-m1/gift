const heartsContainer = document.querySelector(".hearts");
const starsContainer = document.querySelector(".stars");
let isOpened = false;

function openGift(){
    if(isOpened) return; 
    isOpened = true;
    document.getElementById("container").classList.add("open");
    burstFlowers();
    setTimeout(() => { document.querySelector(".gift-message").classList.add("show"); }, 300);

    setTimeout(() => switchScene(".scene1", ".scene2"), 5000);
    setTimeout(() => switchScene(".scene2", ".scene3"), 11000);
    setTimeout(() => switchScene(".scene3", ".scene4"), 14000);
}

function switchScene(oldScene, newScene) {
    const oldS = document.querySelector(oldScene);
    const newS = document.querySelector(newScene);
    oldS.style.opacity = "0";
    setTimeout(() => {
        oldS.style.display = "none";
        newS.style.display = "flex";
        setTimeout(() => { 
            newS.style.visibility = "visible"; 
            newS.style.opacity = "1"; 
            // إذا كان المشهد السابع، نتأكد من التمرير للأعلى
            if(newScene === ".scene7") newS.scrollTop = 0;
        }, 50);
    }, 700);
}

document.querySelector('.yes-btn').addEventListener('click', () => {
    switchScene(".scene4", ".scene5");
});

document.querySelector('.no-btn').addEventListener('click', () => {
    switchScene(".scene4", ".scene6");
});

document.querySelector('.kiss-btn').addEventListener('click', () => {
    switchScene(".scene6", ".scene-kiss");
});

function fromKissToChoice() {
    switchScene(".scene-kiss", ".scene6");
}

function backToChoice() {
    switchScene(".scene5", ".scene4");
}

const bgMusic = document.getElementById('bgMusic');
const playerControls = document.getElementById('playerControls');
const vinylImg = document.getElementById('vinylImg');
const progressBar = document.getElementById('progressBar');
const playBtn = document.getElementById('playBtn');

// ابحث عن هذا الجزء في ملف script.js واستبدله بهذا الكود:

document.querySelector('.something-btn').addEventListener('click', () => {
    switchScene(".scene6", ".scene7");
    
    // تشغيل الأغنية فوراً عند الضغط لضمان عملها في كل الأجهزة
    bgMusic.play().then(() => {
        vinylImg.classList.add('spinning');
    }).catch(error => {
        console.log("الآيفون منع التشغيل التلقائي، سيحتاج المستخدم للضغط على Play");
    });

    // إظهار شريط التحكم فوراً (حذفنا الـ 30000ms أو الـ 30 ثانية)
    playerControls.style.display = 'flex'; 
});

bgMusic.addEventListener('timeupdate', () => {
    const progress = (bgMusic.currentTime / bgMusic.duration) * 100;
    progressBar.style.width = progress + "%";
});

playBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        playBtn.innerText = "⏸";
    } else {
        bgMusic.pause();
        playBtn.innerText = "▶";
    }
});

function burstFlowers(){
    const gift = document.getElementById("giftImg");
    const rect = gift.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    for(let i = 0; i < 150; i++){
        const img = document.createElement("img");
        img.src = "pip.png"; 
        img.classList.add("petal");
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 500 + 150;
        img.style.left = centerX + "px";
        img.style.top = centerY + "px";
        img.style.setProperty("--x", Math.cos(angle) * distance + "px");
        img.style.setProperty("--y", Math.sin(angle) * distance + "px");
        img.style.width = (Math.random() * 20 + 10) + "px";
        document.body.appendChild(img);
        setTimeout(() => { img.style.opacity = "0"; setTimeout(() => img.remove(), 1000); }, 2500);
    }
}

function createHeart(){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 18 + 10 + "px";
    heart.style.animationDuration = Math.random() * 5 + 4 + "s";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 9000);
}
setInterval(createHeart, 500);

for(let i = 0; i < 80; i++){
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDuration = Math.random() * 3 + 1 + "s";
    starsContainer.appendChild(star);
}