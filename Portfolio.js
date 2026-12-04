document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav a");
    const homeSection = document.getElementById("home");
    const projectsSection = document.getElementById("projects");
    const certificationsSection = document.getElementById("certifications");

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        console.log(`Navigating to ${link.getAttribute("href")}`);
      });
    });

    if (homeSection) {
      // Home section logic
    }

    if (projectsSection) {
      // Projects section logic
    }

    if (certificationsSection) {
      // Certifications section logic
    }
  });