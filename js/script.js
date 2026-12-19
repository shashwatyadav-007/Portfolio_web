// ===== Plain JavaScript =====

// Show the current year in the footer
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Contact form validation (only runs on contact.html)
var contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    // stop the page from reloading
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var formMessage = document.getElementById("form-message");
    var isValid = true;

    // clear old messages
    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    formMessage.textContent = "";
    formMessage.className = "";

    if (name === "") {
      document.getElementById("name-error").textContent = "Please enter your name.";
      isValid = false;
    }

    // simple email check: text, @, text, dot, text
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      document.getElementById("email-error").textContent = "Please enter your email.";
      isValid = false;
    } else if (!emailPattern.test(email)) {
      document.getElementById("email-error").textContent = "Please enter a valid email, like name@example.com.";
      isValid = false;
    }

    if (message.length < 10) {
      document.getElementById("message-error").textContent = "Please write at least 10 characters.";
      isValid = false;
    }

    if (isValid) {
      // This form does not send anything to a server.
      formMessage.textContent = "Thank you, " + name + "! Your message has been checked. (This demo form does not send email.)";
      formMessage.className = "success";
      contactForm.reset();
    }
  });
}

// ===== jQuery =====
$(document).ready(function () {
  // Tells the CSS that JavaScript is working (used for the mobile menu)
  $("body").addClass("js");

  // jQuery 1: fadeIn() - the main content fades in slowly when a page loads.
  // It is hidden by jQuery, so the content is still visible without JavaScript.
  $("main").hide().fadeIn(700);

  // jQuery 2: slideToggle() - the mobile menu button slides the menu open and closed.
  $("#menu-button").click(function () {
    $("nav").slideToggle(300);
  });

  // The optional details box starts closed. It is hidden here (not in the HTML),
  // so it stays visible if JavaScript is off.
  $(".details-box").hide();

  // jQuery 3: slideToggle() - "Show more / Show less" buttons open the details box next to them.
  $(".toggle-button").click(function () {
    $(this).next(".details-box").slideToggle(300);

    if ($(this).text() === "Show more") {
      $(this).text("Show less");
    } else {
      $(this).text("Show more");
    }
  });

  // Make sure the menu is visible again if the window is made wider
  $(window).resize(function () {
    if ($(window).width() > 700) {
      $("nav").show();
    }
  });
});
