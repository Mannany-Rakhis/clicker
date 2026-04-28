let energy = 0;
let energyPerClick = 1;
let autoClicker = false;
let upgradeCosts = {1: 10, 2: 25, 3: 50, 4: 100, 5: 200, 6: 300, 7: 500};
const clickBtn = document.getElementById('clickButton');
const countDisplay = document.getElementById('count');
const clickIcons = ["🌌", "🚀", "💥", "⚡", "🌠", "🌋", "🌀", "🌟", "🔥", "💫"];
let currentIconIndex = 0;

clickBtn.addEventListener('click', () => {
  energy += energyPerClick;
  updateDisplay();
  showFloatingText("+" + energyPerClick);
});

function showFloatingText(text) {
  const float = document.createElement("div");
  float.className = "floating";
  float.innerText = text;
  float.style.left = `${Math.random() * window.innerWidth}px`;
  float.style.top = `${Math.random() * 200 + 100}px`;
  document.body.appendChild(float);
  setTimeout(() => float.remove(), 1000);
}

function updateDisplay() {
  countDisplay.innerText = "Energie : " + energy;
  updateUpgradeCosts();
}

function updateUpgradeCosts() {
  for (let i = 1; i <= 7; i++) {
    const span = document.getElementById("cost" + i);
    if (span) span.innerText = upgradeCosts[i];
  }
}

function buyUpgrade(id) {
  switch (id) {
    case 1:
    case 2:
    case 4:
    case 5:
    case 6:
      if (energy >= upgradeCosts[id]) {
        energy -= upgradeCosts[id];
        energyPerClick += [0, 1, 5, 0, 10, 25, 50][id];

        if (id === 2) createLasers(1);
        if (id === 4 || id === 6) createLasers(10);
        if (id === 5) {
          for (let i = 0; i < 15; i++) {
            setTimeout(() => createLasers(1), i * 100);
          }
        }
        if (id === 6) {
          changeClickButtonIcon();
          screenShake();
          flashEffect();
          activateWarpSpeed();
        }

        changeColor();
        if (id !== 3) upgradeCosts[id] = Math.ceil(upgradeCosts[id] * 1.05);
      }
      break;
    case 3:
      if (!autoClicker && energy >= upgradeCosts[3]) {
        energy -= upgradeCosts[3];
        autoClicker = true;
        setInterval(() => {
          energy += energyPerClick;
          updateDisplay();
        }, 1000);
        changeColor();
      }
      break;
    case 7:
      if (energy >= upgradeCosts[7]) {
        energy -= upgradeCosts[7];
        spawnStars();
        upgradeCosts[7] = Math.ceil(upgradeCosts[7] * 1.05);
        changeColor();
      }
      break;
  }
  updateDisplay();
}

function screenShake() {
  document.body.classList.add('shake');
  setTimeout(() => {
    document.body.classList.remove('shake');
  }, 500);
}

function flashEffect() {
  const flash = document.createElement("div");
  flash.style.position = "fixed";
  flash.style.top = "0";
  flash.style.left = "0";
  flash.style.width = "100vw";
  flash.style.height = "100vh";
  flash.style.backgroundColor = "white";
  flash.style.opacity = "0.8";
  flash.style.zIndex = "9999";
  flash.style.transition = "opacity 0.3s ease";
  document.body.appendChild(flash);
  setTimeout(() => {
    flash.style.opacity = "0";
    setTimeout(() => flash.remove(), 300);
  }, 100);
}

function activateWarpSpeed(duration = 3000) {
  document.body.classList.add("warp");
  setTimeout(() => {
    document.body.classList.remove("warp");
  }, duration);
}

function changeColor() {
  document.body.style.backgroundColor = `hsl(${Math.random() * 360}, 60%, 10%)`;
}

function createLasers(amount = 1) {
  for (let i = 0; i < amount; i++) {
    const laser = document.createElement('div');
    laser.className = 'laser';

    laser.style.top = `${Math.random() * window.innerHeight}px`;
    laser.style.animationDuration = `${1 + Math.random() * 2}s`;
    laser.style.animationTimingFunction = 'linear';
    laser.style.background = `linear-gradient(to right, hsl(${Math.random() * 360}, 100%, 50%), hsl(${Math.random() * 360}, 100%, 50%))`;

    document.body.appendChild(laser);
    setTimeout(() => laser.remove(), 5000);
  }
}

function changeClickButtonIcon() {
  currentIconIndex = (currentIconIndex + 1) % clickIcons.length;
  clickBtn.innerHTML = clickIcons[currentIconIndex];
}

function spawnStars() {
  for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * window.innerWidth + 'px';
    star.style.top = Math.random() * window.innerHeight + 'px';
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 2000);
  }
}
