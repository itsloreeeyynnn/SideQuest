async function loadComponent(selector, file) {
    try {
        const response = await fetch(file);

        if (!response.ok) {
            throw new Error(`Failed to load ${file}`);
        }

        const html = await response.text();

        document.querySelector(selector).innerHTML = html;

    } catch (error) {
        console.error(error);
    }
}

loadComponent("#footer", "components/footer.html")
loadComponent("#header", "components/header.html")
.then(() => {

    const header = document.getElementById("header-component");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("bg-quest-bg", "shadow-md");
            header.classList.remove("bg-transparent");
        } else {
            header.classList.remove("bg-quest-bg", "shadow-md");
            header.classList.add("bg-transparent");
        }
    });
    
    const currentPage = window.location.pathname.split("/").pop();

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("text-quest-accent");
            link.classList.remove("text-quest-textMuted");
        } else {
            link.classList.remove("text-quest-accent");
            link.classList.add("text-quest-textMuted");
        }

    });
});