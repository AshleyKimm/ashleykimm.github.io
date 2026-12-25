// The site's look for the season: "winter" or "normal". Change this one line to switch.
//   winter: Ashley in her scarf and boots (images/winter/), falling snow, snowy ground
//   normal: the original Ashley (images/), grass and flowers
// The link preview picture can't switch here (LinkedIn, Discord etc. don't run scripts): in the four .html files,
// point og:image at images/winter/og-card.png (winter) or images/og-card.png (normal).
const SEASON = "winter";

// Loaded in <head>, so the right ground and tab icon are there from the first paint
document.documentElement.dataset.season = SEASON;
if (SEASON === "winter") {
    document.querySelector('link[rel="icon"]').href = "images/winter/icon-32.png";
    document.querySelector('link[rel="apple-touch-icon"]').href = "images/winter/headshot-180.png";
}
