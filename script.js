const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const contactForm = document.querySelector(".contact-form");
const contactInput = document.querySelector("#contact-value");
const formMessage = document.querySelector(".form-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const contactValue = contactInput.value.trim();

  if (contactValue.length < 5) {
    formMessage.textContent = "لطفاً ایمیل یا شماره تماس را کامل وارد کنید.";
    contactInput.focus();
    return;
  }

  formMessage.textContent =
    "درخواست شما در این نمونه ثبت شد؛ برای ارسال واقعی باید فرم به سرور متصل شود.";

  contactForm.reset();
});
