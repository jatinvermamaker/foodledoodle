// Run scripts after the HTML page finishes loading
document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION TOGGLE
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");

            if (navLinks.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. DARK / LIGHT MODE SWITCH
    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                themeToggle.textContent = "Light Mode";
            } else {
                themeToggle.textContent = "Dark Mode";
            }
        });
    }

    // 3. MENU CATEGORY FILTER (Active on menu.html)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuItems = document.querySelectorAll(".menu-item");
    const itemCountText = document.getElementById("item-count");

    if (filterButtons.length > 0 && menuItems.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const clickedButton = e.currentTarget;
                const selectedCategory = clickedButton.getAttribute("data-category");

                // Update active highlight on filter buttons
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                clickedButton.classList.add("active");

                // Show matching items and hide others
                let visibleCount = 0;

                for (let k = 0; k < menuItems.length; k++) {
                    const itemCategory = menuItems[k].getAttribute("data-category");

                    if (selectedCategory === "all" || itemCategory === selectedCategory) {
                        menuItems[k].classList.remove("hidden-item");
                        visibleCount++;
                    } else {
                        menuItems[k].classList.add("hidden-item");
                    }
                }

                // Update visible item count text safely
                if (itemCountText) {
                    if (selectedCategory === "all") {
                        itemCountText.textContent = `Showing all ${visibleCount} menu items`;
                    } else {
                        itemCountText.textContent = `Showing ${visibleCount} item(s) in ${selectedCategory}`;
                    }
                }
            });
        }
    }

});