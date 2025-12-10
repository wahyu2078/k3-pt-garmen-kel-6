document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".denah-tab-btn")
    const tabContents = document.querySelectorAll(".denah-tab-content")

    tabButtons.forEach((button) => {
        button.addEventListener("click", function() {
            const tabName = this.getAttribute("data-tab")

            // Remove active class from all buttons and contents
            tabButtons.forEach((btn) => btn.classList.remove("active"))
            tabContents.forEach((content) => content.classList.remove("active"))

            // Add active class to clicked button and corresponding content
            this.classList.add("active")
            document.getElementById(tabName).classList.add("active")

            // Smooth scroll to content
            document.getElementById(tabName).scrollIntoView({ behavior: "smooth", block: "start" })
        })
    })
})