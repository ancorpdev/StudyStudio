
/* ==================================
   StudyStudio - Main App Controller
   ================================== */

document.addEventListener("DOMContentLoaded", () => {
  const screens = document.querySelectorAll(".screen");
  const navigationButtons = document.querySelectorAll("[data-screen]");

  // Screen बदलने का function
  function showScreen(screenName) {
    const targetScreen = document.getElementById(
      `${screenName}-screen`
    );

    // अगर स्क्रीन मौजूद नहीं है तो कुछ न करें
    if (!targetScreen) {
      console.warn(`Screen not found: ${screenName}-screen`);
      return;
    }

    // सभी स्क्रीन बंद करें
    screens.forEach((screen) => {
      screen.classList.remove("active");
    });

    // चुनी हुई स्क्रीन दिखाएँ
    targetScreen.classList.add("active");

    // Navigation buttons की active स्थिति बदलें
    navigationButtons.forEach((button) => {
      const buttonScreen = button.dataset.screen;

      button.classList.toggle(
        "active",
        buttonScreen === screenName
      );
    });

    // पेज को ऊपर ले जाएँ
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // सभी navigation buttons पर click event
  navigationButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const screenName = button.dataset.screen;

      if (screenName) {
        showScreen(screenName);
      }
    });
  });

  // शुरुआत में Home स्क्रीन दिखाएँ
  showScreen("home");

  console.log("StudyStudio successfully started!");
});
