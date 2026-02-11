const typeEngine = (el) => {
  const text = el.innerText;
  let i = 0;
  let isDeleting = false;

  const startTyping = () => {
    const currentText = isDeleting
      ? text.substring(0, i--)
      : text.substring(0, i++);

    el.innerText = currentText;
    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && i > text.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && i < 0) {
      isDeleting = false;
      i = 0;
      typingSpeed = 500;
    }
    setTimeout(startTyping, typingSpeed);
  };
  startTyping();
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".typing").forEach((el) => typeEngine(el));
});
