const left = document.getElementById("left");
const right = document.getElementById("right");
const mountain = document.getElementById("mountain");
const label = document.getElementById("label");

let pos = 0;
let layers = [];
let blockSize = 30;
let currentBlocks = 1;
let loop = null;
let isMoving = false;

function drawMountain() {
    mountain.innerHTML = "";
    const centerX = 0;
    let y = 0;

    for (let i = layers.length - 1; i >= 0; i--) {
        const blocks = layers[i];
        const startX = centerX - (blocks * blockSize) / 2;

        for (let j = 0; j < blocks; j++) {
            const block = document.createElement("div");
            block.className = "block";
            block.style.left = startX + j * blockSize + "px";
            block.style.bottom = y + "px";
            mountain.appendChild(block);
        }

        y += blockSize;
    }
}

function addLayer() {
    layers.push(currentBlocks);
    currentBlocks += 2;
    drawMountain();
}

function animate() {
    isMoving = true;

    if (pos < 180) {
        pos += 2;
        left.style.left = pos + "px";
        right.style.right = pos + "px";
    } else {
        isMoving = false;
        clearInterval(loop);
        loop = null;
        label.innerText = "Wala na nag bunggo 😔😔 na";

        document.querySelectorAll('.plate-img').forEach(img => img.style.opacity = 0);

        const topRightText = document.getElementById("top-right-text");
        if (topRightText) topRightText.style.display = "block";

        buildMountainGradually();
    }
}

function buildMountainGradually() {
    if (currentBlocks <= 15) {
        addLayer();
        setTimeout(buildMountainGradually, 300);
    } else {
        if (!mountain.querySelector('.mountain-img')) {
            const mountainImg = document.createElement("img");
            mountainImg.src = "the_rock.avif";
            mountainImg.alt = "Mountain Inside";
            mountainImg.className = "mountain-img";
            mountainImg.style.position = "absolute";
            mountainImg.style.left = "50%";
            mountainImg.style.transform = "translateX(-50%)";
            mountainImg.style.width = "140px";
            mountainImg.style.height = "90px";

            const mountainHeight = layers.length * blockSize;
            mountainImg.style.bottom = (mountainHeight / 3) + "px";

            mountain.appendChild(mountainImg);
        }
    }
}

function start() {
    if (!loop) {
        label.innerText = "hala..";
        loop = setInterval(animate, 25);
    }
}

function reset() {
    clearInterval(loop);
    loop = null;
    pos = 0;
    currentBlocks = 1;
    layers = [];
    left.style.left = "0px";
    right.style.right = "0px";
    mountain.innerHTML = "";
    label.innerText = "Press START";

    document.querySelectorAll('.plate-img').forEach(img => img.style.opacity = 1);

    const topRightText = document.getElementById("top-right-text");
    if (topRightText) topRightText.style.display = "none";
}