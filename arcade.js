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
//   claude:      (optional) true = shows a "Built with Claude Code" tag.
//   code:        (optional) Link for the "View repo" button, if the project isn't a repo of its own.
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
        claude: true,
        aspect: "16 / 10"             // a window that scrolls inside, instead of the whole page's height
    },
    {
        repo: "roomies",
        title: "Roomies",
        url: "https://ashleykimm.github.io/roomies/",
        claude: true,
        description: "Chores, notes, groceries and rent for roommates. Open the demo account to try it.",
        aspect: "16 / 10"
    },
    {
        repo: "bitloom",
        after: "chicken-adventure",   // third in the Arcade
        title: "Bitloom",
        url: "https://ashleykimm.github.io/bitloom/",
        claude: true,
        description: "Turns a circuit written in Verilog into a simulated chip, then runs it. Play Pong or Snake on the chip.",
        image: "bitloom/cover.png",
        type: "link",                 // opens in a new tab: it needs a wide window and starts building at once
        aspect: "16 / 10"
    },
    {
        repo: "personal-website-ios",
        title: "Personal Website, iOS Design",
        url: "personal-website-ios/",
        code: "https://github.com/AshleyKimm/ashleykimm.github.io/tree/main/personal-website-ios",
        claude: true,
        aspect: "16 / 10"
    },
    // {
    //     repo: "hand-detection",
    //     title: "Hand Detection",
    //     url: "https://www.youtube.com/watch?v=VIDEO_ID",
    //     description: "Tracks hand landmarks from a webcam in real time."
    // },
];
