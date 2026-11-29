const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
}), { threshold: .1 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = Math.min(index * 55, 220) + "ms";
  observer.observe(element);
});

const copyEmailButton = document.querySelector("[data-copy-email]");
const copyEmailStatus = document.querySelector(".contact-copy__status");

copyEmailButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyEmailButton.dataset.copyEmail);
    copyEmailStatus.textContent = "邮箱已复制";
  } catch {
    const address = document.querySelector(".contact-email__address");
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyEmailStatus.textContent = "已选中邮箱，请长按或按 ⌘/Ctrl+C 复制";
  }
});
