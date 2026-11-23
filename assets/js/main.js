// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Automatic footer year
const yearElement = document.querySelector("#current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Contact email
const emailAddress = "mahmod.ayman451@gmail.com";
const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=Hello%20Mahmoud`;

document.querySelectorAll("[data-email-text]").forEach((element) => {
  element.textContent = emailAddress;
});

document.querySelectorAll("[data-email-link]").forEach((link) => {
  link.href = `mailto:${emailAddress}`;
});

document.querySelectorAll("[data-gmail-link]").forEach((link) => {
  link.href = gmailUrl;
});

const copyEmailButton = document.querySelector("#copy-email-button");

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailAddress);
        copied = true;
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = emailAddress;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textArea);
      }
    } catch (error) {
      copied = false;
    }

    if (copied) {
      copyEmailButton.textContent = "Copied";
      copyEmailButton.setAttribute("aria-live", "polite");

      window.setTimeout(() => {
        copyEmailButton.textContent = "Copy email";
      }, 1800);
    } else {
      copyEmailButton.textContent = "Copy failed";
      window.setTimeout(() => {
        copyEmailButton.textContent = "Copy email";
      }, 1800);
    }
  });
}
