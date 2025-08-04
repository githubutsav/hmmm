// Event listener for "Open" buttons
document.querySelectorAll(".open-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
        const nextPage = event.target.getAttribute("data-page");
        window.location.href = "register.html"; // Redirects to the assigned page
    });
});

// Event listener for "Back" button
document.getElementById("back").addEventListener("click", () => {
    window.location.href = "index.html"; // Redirects to the dashboard
});

// Hover effect for "Admin" and "Back" buttons
document.querySelectorAll(".sidebar-item").forEach((item) => {
    item.addEventListener("mouseenter", () => {
        item.style.backgroundColor = "#555";
        item.style.transform = "scale(1.1)";
    });

    item.addEventListener("mouseleave", () => {
        item.style.backgroundColor = "black";
        item.style.transform = "scale(1)";
    });
});
