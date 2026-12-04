document.addEventListener("DOMContentLoaded", function () {
    const tocContainer = document.getElementById("toc-container");
    const toc = document.getElementById("floating-toc");
    const toggleBtn = document.getElementById("toc-toggle");
    const banner = document.querySelector(".section-slide, .section-banner"); // Ensure the selector matches

    if (!tocContainer || !banner || !toggleBtn || !toc) {
        console.error("One or more elements not found!");
        return;
    }

    function toggleTOCVisibility() {
        let bannerBottom = banner.getBoundingClientRect().bottom;

        // Update by Claude (2026-12-04): the box also stays visible while it is open, so the menu "Contact" link works at the top of the page (before, it opened the box while it was still hidden behind the banner).
        if (bannerBottom < 100 || !toc.classList.contains("hidden")) {
            tocContainer.style.opacity = "1";
            tocContainer.style.visibility = "visible";
        } else {
            tocContainer.style.opacity = "0";
            tocContainer.style.visibility = "hidden";
        }
    }

    // Toggle TOC open/close when clicking the button
    toggleBtn.addEventListener("click", function () {
        toc.classList.toggle("hidden");
        toggleBtn.classList.toggle("active");
        toggleTOCVisibility();

        // Remove focus after interaction to fix mobile button state
        setTimeout(() => {
            toggleBtn.blur();
        }, 10);
    });

    // Update by Claude (2026-12-02): a button on the page with data-open-contact opens/closes the floating "Contact Me" box
    // without moving the page (used on guitar-ukulele-lessons-in-dresden.html). Pages without such a button are not affected.
    document.querySelectorAll("[data-open-contact]").forEach(function (opener) {
        opener.addEventListener("click", function (event) {
            event.preventDefault();
            toc.classList.toggle("hidden");
            toggleTOCVisibility(); // Update by Claude (2026-12-04): show the box even at the top of the page
            opener.setAttribute("aria-expanded", toc.classList.contains("hidden") ? "false" : "true");
            // On small screens the box can cover the buttons next to the opener ("Book a free trial lesson"):
            // in that case the page scrolls a little so the row of buttons sits just below the box.
            if (!toc.classList.contains("hidden")) {
                const box = toc.getBoundingClientRect();
                const buttons = [...opener.parentElement.children].map(el => el.getBoundingClientRect());
                const hit = buttons.some(b => !(box.right < b.left || box.left > b.right || box.bottom < b.top || box.top > b.bottom));
                if (hit) {
                    const rowTop = Math.min(...buttons.map(b => b.top));
                    window.scrollBy({ top: rowTop - (box.bottom + 15), behavior: "smooth" });
                }
            }
            setTimeout(() => { opener.blur(); }, 10);
        });
    });

    // Fix for touch devices where button remains "active"
    document.addEventListener("click", function (event) {
        if (!toggleBtn.contains(event.target)) {
            toggleBtn.classList.remove("active");
        }
    });

    // Run on scroll
    window.addEventListener("scroll", toggleTOCVisibility);

    // Run once on page load
    toggleTOCVisibility();
});

document.addEventListener("DOMContentLoaded", function () {
    const toc = document.getElementById("floating-toc");
    const toggleBtn = document.getElementById("toc-toggle");
    // Update by Claude (2026-12-02): only use links that point to a section of the page ("#..."), like the table of contents on about.html.
    // Contact links (WhatsApp, Email, Phone, Agenda) are skipped: they caused a console error and must open normally.
    const links = [...document.querySelectorAll("#floating-toc a")].filter(link => /^#.+/.test(link.getAttribute("href") || ""));
    const sections = links.map(link => document.querySelector(link.getAttribute("href")));

    // 🔹 Auto-highlight the active section
    function highlightActiveSection() {
        let scrollPosition = window.scrollY + 100; // Offset for better accuracy
        let activeLink = null;

        sections.forEach((section, index) => {
            if (section && section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
                activeLink = links[index];
            }
        });

        links.forEach(link => link.classList.remove("active"));
        if (activeLink) {
            activeLink.classList.add("active");
        }
    }

    // 🔹 Smooth scrolling when clicking a TOC link
    links.forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            let targetId = this.getAttribute("href").substring(1);
            let targetElement = document.getElementById(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for navbar offset
                    behavior: "smooth"
                });
            }
        });
    });

    // 🔹 Listen for scroll events to update active section
    window.addEventListener("scroll", highlightActiveSection);
});


// Sidebar Submenu appears smoothly

document.addEventListener("DOMContentLoaded", function () {
    const menuItems = document.querySelectorAll(".menu-sidebar > li");

    menuItems.forEach(item => {
        const link = item.querySelector("a"); // Main menu link
        const subMenu = item.querySelector(".sidebar_sub_menu"); // Submenu
        const arrowIcon = item.querySelector(".submenu-icon"); // The arrow icon

        if (subMenu) {
            link.addEventListener("click", function (event) {
                event.preventDefault(); // Prevent navigation

                // Check if submenu is already open
                const isOpen = subMenu.classList.contains("open");

                // Close all other submenus
                document.querySelectorAll(".sidebar_sub_menu").forEach(otherMenu => {
                    if (otherMenu !== subMenu) {
                        otherMenu.classList.remove("open");
                        otherMenu.style.maxHeight = null;
                        otherMenu.previousElementSibling.querySelector(".submenu-icon")?.classList.remove("rotate");
                    }
                });

                // Toggle current submenu
                if (!isOpen) {
                    subMenu.classList.add("open");
                    subMenu.style.maxHeight = subMenu.scrollHeight + "px"; // Set height dynamically
                    arrowIcon.classList.add("rotate");
                } else {
                    subMenu.classList.remove("open");
                    subMenu.style.maxHeight = null;
                    arrowIcon.classList.remove("rotate");
                }
            });
        }
    });
});


