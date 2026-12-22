var self = this;
var SHOP_URL = "https://dylanpatisserie.com/collections/cookies-and-snacks";

// Pause on the frame where the button appears so users can click it
self.stop();

if (self.ctaButton) {
  self.ctaButton.cursor = "pointer";

  self.ctaButton.addEventListener("click", function () {
    var openedWindow = window.open(SHOP_URL, "_blank", "noopener,noreferrer");

    // Fallback if a browser blocks popups
    if (!openedWindow) {
      window.location.href = SHOP_URL;
    }
  });
}

this.orderBtn.addEventListener("click", function () {
  window.open("https://dylanpatisserie.com/collections/cookies-and-snacks", "_blank");
});
