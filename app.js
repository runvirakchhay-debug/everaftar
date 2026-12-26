const bookingDialog = document.querySelector("#booking-dialog");
const promoCode = "EVER30";
let promoDismissed = false;
let toastTimer;

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function setActiveNavigation(id) {
  const activeId = id === "home" ? "studio" : id;
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.hash === `#${activeId}`);
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", link.getAttribute("href"));
    if (target.matches("section[id]")) setActiveNavigation(target.id);
  });
});

document.querySelectorAll("[data-open-booking]").forEach((button) => {
  button.addEventListener("click", () => {
    const packageSelect = document.querySelector("#package-select");
    packageSelect.value = button.dataset.package || "";
    document.querySelector("#promo-code").value = button.dataset.promo || "";
    bookingDialog.showModal();
    document.querySelector("#couple-names").focus();
  });
});

document.querySelector("#dialog-close").addEventListener("click", () => bookingDialog.close());
bookingDialog.addEventListener("click", (event) => {
  if (event.target === bookingDialog) bookingDialog.close();
});

let copyResetTimer;
document.querySelector("#copy-promo").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const label = button.querySelector(".btn-label");
  try {
    if (!navigator.clipboard) throw new Error("Clipboard access is unavailable.");
    await navigator.clipboard.writeText(promoCode);
    button.classList.add("is-copied");
    if (label) label.textContent = `Copied ${promoCode}`;
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      button.classList.remove("is-copied");
      if (label) label.textContent = `Copy ${promoCode}`;
    }, 2200);
    showToast(`${promoCode} copied to clipboard.`);
  } catch (error) {
    console.error("Could not copy the promotion code.", error);
    showToast(`Copy the promo code: ${promoCode}`);
  }
});

document.querySelector("#ribbon-close").addEventListener("click", () => {
  promoDismissed = true;
  document.body.classList.remove("promo-visible");
  document.querySelector("#promo-ribbon").hidden = true;
});

const promoSection = document.querySelector("#promos");
if ("IntersectionObserver" in window) {
  const promoObserver = new IntersectionObserver(([entry]) => {
    const visible = entry.isIntersecting && !promoDismissed;
    document.body.classList.toggle("promo-visible", visible);
    document.querySelector("#promo-ribbon").hidden = !visible;
  }, { rootMargin: "-80px 0px -80px 0px", threshold: 0 });
  promoObserver.observe(promoSection);

  const navigationObserver = new IntersectionObserver((entries) => {
    const current = entries.filter((entry) => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
    if (current) setActiveNavigation(current.target.id);
  }, { rootMargin: "-110px 0px -130px 0px", threshold: [0, .15, .35] });
  document.querySelectorAll("main section[id]:not(#home)").forEach((section) => navigationObserver.observe(section));
}

document.querySelector("#demo-open").addEventListener("click", openDemoInvitation);
document.querySelector("#demo-seal").addEventListener("click", openDemoInvitation);
document.querySelector("#demo-close").addEventListener("click", closeDemoInvitation);

function openDemoInvitation() {
  const envelope = document.querySelector("#demo-envelope");
  envelope.classList.add("is-open");
  document.querySelector("#demo-closed").hidden = true;
  document.querySelector("#demo-invitation").hidden = false;
  document.querySelector("#demo-seal").setAttribute("aria-expanded", "true");
}

function closeDemoInvitation() {
  const envelope = document.querySelector("#demo-envelope");
  envelope.classList.remove("is-open");
  document.querySelector("#demo-invitation").hidden = true;
  document.querySelector("#demo-closed").hidden = false;
  document.querySelector("#demo-seal").setAttribute("aria-expanded", "false");
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
