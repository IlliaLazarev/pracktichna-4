const text = document.getElementById("text");

const colorBtn = document.getElementById("colorBtn");
const sizeBtn = document.getElementById("sizeBtn");
const bgBtn = document.getElementById("bgBtn");
const toggleBtn = document.getElementById("toggleBtn");
const resetBtn = document.getElementById("resetBtn");

colorBtn.addEventListener("click", () => {
    text.style.color = "red";
});

sizeBtn.addEventListener("click", () => {
    text.style.fontSize = "30px";
});

bgBtn.addEventListener("click", () => {
    document.body.style.backgroundColor = "lightblue";
});

toggleBtn.addEventListener("click", () => {
    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }
});

resetBtn.addEventListener("click", () => {
    text.style = "";
    document.body.style = "";
});
