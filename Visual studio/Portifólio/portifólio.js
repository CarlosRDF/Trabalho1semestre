const buttons = document.querySelectorAll(".top-nav button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".top-nav .active").classList.remove("active");
        btn.classList.add("active");
    });
});