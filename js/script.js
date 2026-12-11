document.addEventListener("DOMContentLoaded", function() {
var menuButton= document.querySelector(".menu-toggle");
var navLinks= document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "Close" : "Menu";
    });
  }
}

var filterButtons = document.querySelectorAll(".filter-btn");
  var galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      galleryItems.forEach(function (item) {
        var category = item.getAttribute("data-category");
        var show = filter === "all" || category === filter;
        item.style.display = show ? "block" : "none";
      });
    });
  });

  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = document.getElementById("name");
      var email = document.getElementById("email");
      var message = document.getElementById("message");
      var nameError = document.getElementById("nameError");
      var emailError = document.getElementById("emailError");
      var messageError = document.getElementById("messageError");
      var status = document.getElementById("formStatus");

      var valid = true;
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      status.className = "form-status";
      status.textContent = "";

      if (name.value.trim().length < 2) {
        nameError.textContent = "Please enter your full name.";
        valid = false;
      }

      if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
      }

      if (message.value.trim().length < 10) {
        messageError.textContent = "Please write a message with at least 10 characters.";
        valid = false;
      }

      if (!valid) {
        status.className = "form-status fail";
        status.textContent = "Please fix the highlighted fields and try again.";
        return;
      }

      var senderName = name.value.trim();
      status.className = "form-status success";
      status.textContent = "Thank you, " + senderName + "! Your message was received (demo form).";
      contactForm.reset();
    });
  }
});

