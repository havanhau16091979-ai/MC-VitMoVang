/* ==================================
   MC VITMOVANG - RESOURCE DATABASE
================================== */

const products = [

    {
        id: 1,
        name: "The BroKen Dream",
        category: "Addon",
        version: "1.26+",
        image: "images/thebroken.png",
        description: "Khám phá thế giới với những con mob kinh dị và mối nguy hiểm luôn rình dập why why whyyy ??.",
        download: "https://news.tapvietcode.com/dc-2/?slug=QbWCfdUfM3&alias=QbWCfdUfM3&dataUrl=https%3A%2F%2Flink4sub.com%2Fapi%2Fpublic%2Flinks%2FQbWCfdUfM3%3FvisitToken%3D10adc8f0-4c90-48ae-8bb2-5ad3705f4a3e"
    },

    {
        id: 2,
        name: "Furniture Addon",
        category: "Addon",
        version: "1.21+",
        image: "images/furniture.jpg",
        description: "Bổ sung nhiều món đồ nội thất giúp trang trí ngôi nhà Minecraft đẹp hơn.",
        download: "https://example.com/furniture"
    },

    {
        id: 3,
        name: "Realistic Shader",
        category: "Shader",
        version: "1.21+",
        image: "images/shader.jpg",
        description: "Hiệu ứng ánh sáng và hình ảnh mới giúp Minecraft trở nên sinh động hơn.",
        download: "https://example.com/shader"
    },

    {
        id: 4,
        name: "Modern Texture",
        category: "Texture Pack",
        version: "1.21+",
        image: "images/dragon.jpg",
        description: "Làm mới giao diện các khối và vật phẩm trong Minecraft.",
        download: "https://example.com/texture"
    },

    {
        id: 5,
        name: "Survival Island",
        category: "Map",
        version: "1.21+",
        image: "images/furniture.jpg",
        description: "Bản đồ sinh tồn trên hòn đảo nhỏ với nhiều thử thách thú vị.",
        download: "https://example.com/map"
    }

];


/* ==================================
   ELEMENTS
================================== */

const productGrid = document.getElementById("productGrid");
const empty = document.getElementById("empty");
const totalCount = document.getElementById("totalCount");
const searchInput = document.getElementById("searchInput");

let currentCategory = "all";


/* ==================================
   DISPLAY PRODUCTS
================================== */

function renderProducts() {

    const keyword = searchInput.value
        .toLowerCase()
        .trim();

    const filtered = products.filter(product => {

        const matchCategory =
            currentCategory === "all" ||
            product.category === currentCategory;

        const matchKeyword =
            product.name.toLowerCase().includes(keyword) ||
            product.description.toLowerCase().includes(keyword);

        return matchCategory && matchKeyword;
    });

    productGrid.innerHTML = "";

    totalCount.textContent = products.length;

    empty.style.display =
        filtered.length === 0 ? "block" : "none";

    filtered.forEach(product => {

        const card = document.createElement("article");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";

        const content = document.createElement("div");
        content.className = "card-content";

        const category = document.createElement("span");
        category.className = "card-category";
        category.textContent = product.category.toUpperCase();

        const title = document.createElement("h3");
        title.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const bottom = document.createElement("div");
        bottom.className = "card-bottom";

        const version = document.createElement("span");
        version.textContent = "Version: " + product.version;

        const button = document.createElement("button");
        button.className = "detail-btn";
        button.textContent = "Chi tiết →";

        button.addEventListener("click", () => {
            showDetails(product.id);
        });

        bottom.append(version, button);

        content.append(
            category,
            title,
            description,
            bottom
        );

        card.append(img, content);

        productGrid.appendChild(card);

    });

}


/* ==================================
   SEARCH
================================== */

searchInput.addEventListener("input", renderProducts);


/* ==================================
   CATEGORY FILTER
================================== */

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        currentCategory = button.dataset.category;

        renderProducts();

    });

});


/* ==================================
   PRODUCT DETAILS
================================== */

const modal = document.getElementById("detailModal");

function showDetails(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    document.getElementById("modalImage").src = product.image;

    document.getElementById("modalTitle").textContent =
        product.name;

    document.getElementById("modalCategory").textContent =
        product.category;

    document.getElementById("modalDescription").textContent =
        product.description;

    document.getElementById("modalVersion").textContent =
        product.version;

    const downloadButton =
        document.getElementById("downloadButton");

    downloadButton.href = product.download;

    modal.classList.add("show");

}


/* ==================================
   CLOSE MODAL
================================== */

document.getElementById("closeModal")
    .addEventListener("click", () => {

        modal.classList.remove("show");

    });


modal.addEventListener("click", event => {

    if (event.target === modal) {
        modal.classList.remove("show");
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        modal.classList.remove("show");
    }

});


/* ==================================
   MOBILE MENU
================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("open");

});

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        navigation.classList.remove("open");
    });

});


/* ==================================
   INITIALIZE WEBSITE
================================== */

renderProducts();

console.log("MC VitMoVang is ready!");

const noticeOverlay = document.getElementById("noticeOverlay");
const closeNotice = document.getElementById("closeNotice");
const dismissNotice = document.getElementById("dismissNotice");
const muteNotice = document.getElementById("muteNotice");

const muteUntil = Number(
    localStorage.getItem("noticeMuteUntil")
) || 0;

// Kiểm tra thời gian tắt thông báo
if (Date.now() < muteUntil) {
    noticeOverlay.style.display = "none";
}

// Đóng thông báo
function closeAdminNotice() {
    noticeOverlay.style.display = "none";
}

// Nút X
closeNotice.addEventListener("click", closeAdminNotice);

// Nút Đóng
dismissNotice.addEventListener("click", closeAdminNotice);

// Nút Ẩn luôn trong 2 giờ
muteNotice.addEventListener("click", () => {
    localStorage.setItem(
        "noticeMuteUntil",
        Date.now() + 2 * 60 * 60 * 1000
    );

    closeAdminNotice();
});
