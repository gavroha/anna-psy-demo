(() => {
  const BOT_URL = "https://t.me/primersaitabot";

  const bookLinks = document.querySelectorAll(".js-book");
  if (BOT_URL) {
    bookLinks.forEach((link) => {
      link.href = BOT_URL;
      link.target = "_blank";
      link.rel = "noopener";
    });
  }

  const dialog = document.getElementById("bookDialog");
  const demoButton = document.querySelector("[data-demo-booking]");
  if (dialog && demoButton && !BOT_URL && typeof dialog.showModal === "function") {
    demoButton.addEventListener("click", (event) => {
      event.preventDefault();
      dialog.showModal();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  }

  const dock = document.getElementById("dock");
  const hero = document.querySelector(".hero");
  const booking = document.getElementById("zapis");
  if (dock && hero && booking) {
    const updateDock = () => {
      const heroPassed = hero.getBoundingClientRect().bottom < 0;
      const bookingAhead = booking.getBoundingClientRect().top > window.innerHeight * 0.6;
      dock.hidden = !(heroPassed && bookingAhead);
    };
    window.addEventListener("scroll", updateDock, { passive: true });
    window.addEventListener("resize", updateDock);
    updateDock();
  }
})();
