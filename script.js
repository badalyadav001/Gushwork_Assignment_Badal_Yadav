// ===============================
// Sticky Top Bar
// ===============================

const topBar = document.querySelector(".top-bar");
const heroSection = document.querySelector(".hero");

window.addEventListener("scroll", () => {
    const triggerPoint = heroSection.offsetHeight - 100;

    if (window.scrollY > triggerPoint) {
        topBar.classList.add("active");
    } else {
        topBar.classList.remove("active");
    }
});

 document.querySelectorAll(".faq-question").forEach(item => {
            item.addEventListener("click", () => {
                const parent = item.parentElement;

                // Close other open items (optional)
                document.querySelectorAll(".faq-item").forEach(faq => {
                    if (faq !== parent) {
                        faq.classList.remove("active");
                        faq.querySelector("span").textContent = "+";
                    }
                });

                // Toggle current
                parent.classList.toggle("active");

                const icon = parent.querySelector("span");
                icon.textContent = parent.classList.contains("active") ? "−" : "+";
            });
        });

        const container = document.querySelector(".applications-cards");
const arrows = document.querySelectorAll(".arrow-btn");

arrows[1].addEventListener("click", () => {
    container.scrollBy({ left: 300, behavior: "smooth" });
});

arrows[0].addEventListener("click", () => {
    container.scrollBy({ left: -300, behavior: "smooth" });
});

const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
    });
});