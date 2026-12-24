
const photos = [
    {
        src: "img/nature/nature1-small.jpg",
        large: "img/nature/nature1-large.jpg",
        alt: "Green mountain landscape",
        category: "Nature",
        credit: "Photo by Maksym Harbar"
    },
    {
        src: "img/nature/nature2-small.jpg",
        large: "img/nature/nature2-large.jpg",
        alt: "Beautiful forest",
        category: "Nature",
        credit: "Photo by Vitaliy Gavrushchenko"
    },
    {
        src: "img/nature/nature3-small.jpg",
        large: "img/nature/nature3-large.jpg",
        alt: "Waterfall in nature",
        category: "Nature",
        credit: "Photo by Massimiliano Morosinotto"
    },
    {
        src: "img/nature/nature4-small.jpg",
        large: "img/nature/nature4-large.jpg",
        alt: "Mountain lake",
        category: "Nature",
        credit: "Photo by Tetiana Gry"
    },
    {
        src: "img/city/city1-small.jpg",
        large: "img/city/city1-large.jpg",
        alt: "City buildings",
        category: "City",
        credit: "Photo by Timo Wagner"
    },
    {
        src: "img/city/city2-small.jpg",
        large: "img/city/city2-large.jpg",
        alt: "Busy city street",
        category: "City",
        credit: "Photo by Queensland Australia"
    },
    {
        src: "img/city/city3-small.jpg",
        large: "img/city/city3-large.jpg",
        alt: "City skyline",
        category: "City",
        credit: "Photo by Queensland Australia"
    },
    {
        src: "img/city/city4-small.jpg",
        large: "img/city/city4-large.jpg",
        alt: "City at night",
        category: "City",
        credit: "Photo by Henning Witzel"
    },
    {
        src: "img/food/food1-small.jpg",
        large: "img/food/food1-large.jpg",
        alt: "Fresh healthy food",
        category: "Food",
        credit: "Photo by Dalya Shaya"
    },
    {
        src: "img/food/food2-small.jpg",
        large: "img/food/food2-large.jpg",
        alt: "Pizza on a plate",
        category: "Food",
        credit: "Photo by Odiseo Castrejon"
    },
    {
        src: "img/food/food3-small.jpg",
        large: "img/food/food3-large.jpg",
        alt: "Fresh fruits",
        category: "Food",
        credit: "Photo by Joseph Gonzalez"
    },
    {
        src: "img/food/food4-small.jpg",
        large: "img/food/food4-large.jpg",
        alt: "Delicious dessert",
        category: "Food",
        credit: "Photo by Anh Nguyen"
    }
];

let shown = photos.slice();
let index = 0;
let lastThumbnail = null;

const grid = document.getElementById("grid");
const dialog = document.getElementById("viewer");
const big = document.getElementById("big");
const caption = document.getElementById("caption");

function render() {
    grid.innerHTML = "";

    shown.forEach(function (p, i) {
        const btn = document.createElement("button");
        const img = document.createElement("img");

        img.src = p.src;
        img.alt = p.alt;
        img.loading = "lazy";
        img.width = 400;
        img.height = 300;

        btn.append(img);

        btn.addEventListener("click", function () {
            open(i, btn);
        });

        grid.append(btn);
    });
}

function filter(category) {
    shown = category === "All"
        ? photos.slice()
        : photos.filter(function (p) {
            return p.category === category;
        });

    document.querySelectorAll(".filter").forEach(function (btn) {
        const active = btn.dataset.category === category;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
    });

    render();
}

function open(i, thumbnail) {
    index = i;
    lastThumbnail = thumbnail;

    const p = shown[index];

    big.src = p.large;
    big.alt = p.alt;
    caption.textContent = p.alt + " - " + p.credit;

    if (!dialog.open) {
        dialog.showModal();
    }
}

function move(direction) {
    if (shown.length === 0) return;

    index = (index + direction + shown.length) % shown.length;

    const p = shown[index];

    big.src = p.large;
    big.alt = p.alt;
    caption.textContent = p.alt + " - " + p.credit;
}

document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
        filter(btn.dataset.category);
    });
});

document.getElementById("prev").addEventListener("click", function () {
    move(-1);
});

document.getElementById("next").addEventListener("click", function () {
    move(1);
});

document.getElementById("close").addEventListener("click", function () {
    dialog.close();
});

dialog.addEventListener("close", function () {
    if (lastThumbnail) {
        lastThumbnail.focus();
    }
});

document.addEventListener("keydown", function (e) {
    if (!dialog.open) return;

    if (e.key === "ArrowRight") {
        move(1);
    }

    if (e.key === "ArrowLeft") {
        move(-1);
    }

    if (e.key === "Escape") {
        dialog.close();
    }
});

render();
