// Filter images
function filterGallery(category) {
    let items = document.querySelectorAll(".item");
    let buttons = document.querySelectorAll(".btn");

    buttons.forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    items.forEach(item => {
        if (category === "all" || item.classList.contains(category)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

// Search images
function searchImages() {
    let value = document.getElementById("searchInput").value.toLowerCase();
    let items = document.querySelectorAll(".item");

    items.forEach(item => {
        let alt = item.querySelector("img").alt.toLowerCase();
        
        if (alt.includes(value)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}
