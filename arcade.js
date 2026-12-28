// Extra demos for the Arcade page (arcade.html).
//
// You don't need to list everything here: any project whose repo has a GitHub Pages site
// shows up in the Arcade automatically, with a "Play demo" button on its project card.
//
// Use this list to:
//   - add demos that aren't GitHub Pages sites (a YouTube video, a GIF, a game hosted elsewhere)
//   - change how an automatic demo looks (give the same repo name, plus the fields to change)
//
// Fields (copy the example below into the list, remove the // in front, fill it in):
//   repo:        GitHub repo name. Adds a "Play demo" button to that project's card on the home page.
//   title:       Name shown on the widget. Defaults to the repo name.
//   url:         The demo itself. Any of these work:
//                  - a web page or game (in this site, like "arcade/minesweeper/index.html", or a link)
//                  - a YouTube link
//                  - a video file (.mp4 / .webm)
//                  - an image or GIF (.gif / .png / .jpg)
//   description: (optional) A line or two about the demo.
//   image:       (optional) Cover picture, used for videos and "link" demos.
//   wide:        (optional) true = widget takes the full width of the page.
//   aspect:      (optional) Shape of the demo area, like "4 / 3". Default is "16 / 9".
//                Games hosted on this site resize to fit automatically.
//   after:       (optional) Repo name of another demo: this one is shown right below it.
//   type:        (optional) Normally worked out from the url. Set to "link" if the site
//                doesn't allow being shown inside another page; the widget then opens it in a new tab.
//
// Order on the page: pinned projects first, then this list's order, then most recently updated.
// A demo with "after" is then moved to just below the one it names.
window.ARCADE = [
    {
        repo: "cooks",
        title: "Cooks",
        url: "https://ashleykimm.github.io/cooks/",
        after: "chicken-adventure",   // shown below Chicken Adventure
        aspect: "16 / 10"             // a window that scrolls inside, instead of the whole page's height
    },
    {
        repo: "cooks",                // a second widget for the same project
        title: "Food Type Quiz",
        url: "https://ashleykimm.github.io/cooks/food-type/",
        description: "12 quick questions, 4 letters, 16 food types. Part of Cooks.",
        after: "cooks",               // right below the Cooks widget
        aspect: "4 / 5"
    },
    {
        repo: "roomies",
        title: "Roomies",
        url: "https://ashleykimm.github.io/roomies/",
        description: "Chores, notes, groceries and rent for roommates. Opens with sample roommates to try.",
        after: "cooks",               // below the Cooks widgets
        aspect: "16 / 10"
    },
    // {
    //     repo: "hand-detection",
    //     title: "Hand Detection",
    //     url: "https://www.youtube.com/watch?v=VIDEO_ID",
    //     description: "Tracks hand landmarks from a webcam in real time."
    // },
];
