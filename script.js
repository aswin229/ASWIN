// Simple notification when adding to cart
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Item added to cart!");
    });
});
