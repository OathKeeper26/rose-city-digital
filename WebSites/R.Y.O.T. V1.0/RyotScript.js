var slideIndex = 1;
var slideInterval;

document.addEventListener("DOMContentLoaded", () => {
    showSlides(slideIndex);
    startAutoSlide();
});

// Next/previous controls
function plusSlides(n) {
    clearInterval(slideInterval); // Stop auto-slide when navigating
    slideIndex += n;
    showSlides(slideIndex);
    startAutoSlide(); // Restart auto-slide
}

// Thumbnail image controls
function currentSlide(n) {
    clearInterval(slideInterval); // Stop auto-slide when selecting a specific slide
    slideIndex = n;
    showSlides(slideIndex);
    startAutoSlide(); // Restart auto-slide
}

// Main function to show slides
function showSlides(n) {
    var slides = document.getElementsByClassName("RyotSlides");

    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    // Hide all slides
    for (let slide of slides) {
        slide.style.display = "none";
    }

    // Show the current slide
    slides[slideIndex - 1].style.display = "block";
}

// Auto-slide function
function startAutoSlide() {
    clearInterval(slideInterval); // Clear any existing interval
    slideInterval = setInterval(() => {
        plusSlides(1);
    }, 3000); // Change slide every 3 seconds
}
// popup function
document.addEventListener("DOMContentLoaded", function() {
    // Check if the user has already subscribed or dismissed it this session
       if (!localStorage.getItem("newsletterSubscribed") && !sessionStorage.getItem("newsletterDismissed")) {
        setTimeout(function() {
            document.getElementById("newsletter-popup").style.display = "flex";
        }, 10000); // Show popup after 10 seconds
    }
});

function closePopup() {
    document.getElementById("newsletter-popup").style.display = "none";
    sessionStorage.setItem("newsletterDismissed", "true"); // Don't show again this session
}

function submitNewsletter() {
    let email = document.getElementById("email").value;
    if (email) {
        alert("Thank you for subscribing!");
        localStorage.setItem("newsletterSubscribed", "true"); // Store subscription status
        closePopup();
    } else {
        alert("Please enter a valid email.");
    }
}