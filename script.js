// Select elements
const timelineItems = document.querySelectorAll(".timeline-item");
const skillCards = document.querySelectorAll(".skills-card");
const projectCards = document.querySelectorAll(".project-card");


// Scroll animations
window.addEventListener("scroll", function () {

    const screenHeight = window.innerHeight;

    // Skills animation
    skillCards.forEach(card => {
        const position = card.getBoundingClientRect().top;

        if (position < screenHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });

    // Timeline animation
    timelineItems.forEach(item => {
        const position = item.getBoundingClientRect().top;

        if (position < screenHeight - 100) {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }
    });

    // Project cards animation
    projectCards.forEach(card => {
        const position = card.getBoundingClientRect().top;

        if (position < screenHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });

});


// Tabs for Co-curricular section
function openTab(tabName, event) {

    let tabs = document.querySelectorAll(".tab");
    let contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => tab.classList.remove("active"));
    contents.forEach(content => content.classList.remove("active"));

    document.getElementById(tabName).classList.add("active");
    event.target.classList.add("active");
}


// Smooth scrolling for navbar links
document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });

    });

});