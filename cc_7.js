const headlineInput = document.getElementById("headlineInput");
const updateBtn = document.getElementById("updateBtn");
const cta = document.getElementById("cta");

updateBtn.addEventListener("click", () => {
    const newHeadline = headlineInput.value;

    if (newHeadline.trim() !== "") {
        cta.textContent = newHeadline;
    }
});