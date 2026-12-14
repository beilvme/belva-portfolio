
const postInput = document.getElementById("post-input");
const postButton = document.getElementById("post-button");
const feed = document.getElementById("feed");
const themeToggle = document.getElementById("theme-toggle");

// Membuat postingan baru
postButton.addEventListener("click", function () {
    const text = postInput.value.trim();

    if (text === "") {
        alert("Tuliskan sesuatu terlebih dahulu!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "R";

    const userInfo = document.createElement("div");

    const username = document.createElement("strong");
    username.textContent = "Anda";

    const time = document.createElement("small");
    time.textContent = "@anda · baru saja";

    userInfo.appendChild(username);
    userInfo.appendChild(time);

    header.appendChild(avatar);
    header.appendChild(userInfo);

    const postText = document.createElement("p");
    postText.className = "post-text";
    postText.textContent = text;

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeButton = document.createElement("button");
    likeButton.className = "like-button";
    likeButton.innerHTML = "♡ <span>0</span>";

    const commentButton = document.createElement("button");
    commentButton.className = "comment-button";
    commentButton.textContent = "▢ Komentar";

    const shareButton = document.createElement("button");
    shareButton.className = "share-button";
    shareButton.textContent = "↗ Bagikan";

    actions.appendChild(likeButton);
    actions.appendChild(commentButton);
    actions.appendChild(shareButton);

    post.appendChild(header);
    post.appendChild(postText);
    post.appendChild(actions);

    feed.prepend(post);

    postInput.value = "";
});

// Tombol suka
feed.addEventListener("click", function (event) {
    const button = event.target.closest(".like-button");

    if (!button) return;

    const count = button.querySelector("span");
    const liked = button.classList.toggle("liked");

    let number = Number(count.textContent);

    number = liked ? number + 1 : number - 1;
    count.textContent = number;

    button.firstChild.textContent = liked ? "♥ " : "♡ ";
});

// Mode gelap dan terang
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");

    localStorage.setItem("roleplayer-theme", darkMode ? "dark" : "light");
});

// Memuat tema tersimpan
const savedTheme = localStorage.getItem("roleplayer-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

// Tombol bagikan
feed.addEventListener("click", async function (event) {
    const button = event.target.closest(".share-button");

    if (!button) return;

    const post = button.closest(".post");
    const text = post.querySelector(".post-text").textContent;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "ROLEPLAYER",
                text: text
            });
        } catch (error) {
            // Pengguna membatalkan berbagi.
        }
    } else {
        alert(text);
    }
});

// Navigasi tab
document.querySelectorAll(".feed-tabs button").forEach(function (button) {
    button.addEventListener("click", function () {
        document.querySelectorAll(".feed-tabs button").forEach(function (tab) {
            tab.classList.remove("active");
        });

        button.classList.add("active");
    });
});

// Navigasi bawah
document.querySelectorAll(".nav-item").forEach(function (button) {
    button.addEventListener("click", function () {
        document.querySelectorAll(".nav-item").forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        if (button.dataset.page === "create") {
            postInput.focus();
        } else if (button.dataset.page !== "home") {
            alert("Halaman ini akan kita bangun pada tahap berikutnya.");
        }
    });
});
