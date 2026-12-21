const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

menuButton.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen.toString());
    document.body.classList.toggle("menu-open", isOpen);
});

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    });
});

async function loadPortfolioData() {
    try {
        const response = await fetch("student.json");

        if (!response.ok) {
            throw new Error("Portfolio data could not be loaded.");
        }

        const portfolio = await response.json();
        renderPortfolio(portfolio);
    } catch (error) {
        document.getElementById("aboutText").textContent =
            "Computer Science Engineering student focused on programming and technology.";
        document.getElementById("focusText").textContent =
            "Building strong fundamentals in web development and artificial intelligence.";
    }
}

function renderPortfolio(portfolio) {
    document.getElementById("aboutText").textContent = portfolio.about;
    document.getElementById("focusText").textContent = portfolio.focus;
    document.getElementById("skillCount").textContent =
        String(portfolio.skills.length).padStart(2, "0");

    const educationList = document.getElementById("educationList");
    educationList.innerHTML = portfolio.education.map(function (item) {
        return `
            <article class="timeline-card">
                <span>${item.year}</span>
                <h3>${item.title}</h3>
                <p>${item.institution}</p>
            </article>
        `;
    }).join("");

    const skillsList = document.getElementById("skillsList");
    skillsList.innerHTML = portfolio.skills.map(function (skill, index) {
        return `
            <article class="skill-card">
                <strong>${skill.name}</strong>
                <span>${String(index + 1).padStart(2, "0")} / TECH</span>
            </article>
        `;
    }).join("");
}

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(function (element) {
    revealObserver.observe(element);
});

const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
            return;
        }

        navItems.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
    });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(function (section) {
    sectionObserver.observe(section);
});

const cursorGlow = document.getElementById("cursorGlow");

window.addEventListener("pointermove", function (event) {
    if (window.matchMedia("(pointer: fine)").matches) {
        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
    }
});

loadPortfolioData();
