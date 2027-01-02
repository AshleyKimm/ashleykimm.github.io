// Everything written on the site lives here. Each section is one sticky note + one index tab.
// A note can have: title, date (top of the note), group (heading in the list), text (paragraphs),
// roles (jobs), made (tools), links. pinned: true on a section puts its notes under "Pinned".
const SECTIONS = [
    {
        id: "about", name: "About", color: "yellow",
        preview: ["Computer Engineering", "University of Waterloo"],
        notes: [{
            id: "hi", title: "Hi, I'm Ashley!",
            text: [
                "I'm a Computer Engineering student at the University of Waterloo.",
                "I like building things that are reliable and actually get used. Lately I've been experimenting with AI agents, using them to turn my ideas into real projects."
            ],
            links: [["GitHub", "https://github.com/AshleyKimm"], ["My pixel site", "https://ashleykimm.github.io/"]]
        }]
    },
    {
        id: "experience", name: "Experience", color: "pink",
        notes: [
            { id: "nokia", title: "Nokia", date: "Sep 2025 - Dec 2025", group: "2025", roles: [
                { title: "Cybersecurity Dome Test Automation", dates: "Sep 2025 - Dec 2025",
                  tools: ["Python", "Robot Framework", "Kubernetes", "kubectl", "OpenLens", "Azure"] }] },
            { id: "dayforce", title: "Dayforce", date: "Jan 2025 - Aug 2025", group: "2025", roles: [
                { title: "Software Developer", dates: "Jan 2025 - Aug 2025",
                  tools: ["C#", "Selenium", "SpecFlow", "Cucumber", "Grafana", "SonarQube", "Postman", "SQL Server"] }] },
            { id: "d2l", title: "D2L", date: "Sep 2023 - Aug 2024", group: "2024", roles: [
                { title: "Software Developer", dates: "May 2024 - Aug 2024",
                  tools: ["C#", "NUnit", "Moq", "Playwright", "JavaScript", "TypeScript", "XML"] },
                { title: "Software Test Developer", dates: "Sep 2023 - Dec 2023",
                  tools: ["C#", "Puppeteer", "AWS CloudWatch"] }] }
        ]
    },
    {
        id: "projects", name: "Projects", color: "blue", pinned: true,
        notes: [
            { id: "minesweeper", title: "Minesweeper", date: "June 2025",
              text: ["Minesweeper game built with Qt."], made: ["C++", "Qt"],
              links: [["Play it", "https://ashleykimm.github.io/minesweeper-qt/"], ["Code", "https://github.com/AshleyKimm/minesweeper-qt"]] },
            { id: "roomies", title: "Roomies", date: "December 2026",
              text: ["Chores, notes, groceries and rent for roommates."], made: ["JavaScript", "HTML", "CSS"],
              links: [["Try it", "https://ashleykimm.github.io/roomies/"], ["Code", "https://github.com/AshleyKimm/roomies"]] },
            { id: "cooks", title: "Cooks", date: "November 2026",
              text: ["Compare grocery prices using AI-read receipts."], made: ["Python", "JavaScript", "HTML", "CSS"],
              links: [["Try it", "https://ashleykimm.github.io/cooks/"], ["Code", "https://github.com/AshleyKimm/cooks"]] },
            { id: "alice", title: "Alice in Wonderland Study Timer", date: "March 2025",
              text: ["Time management app with timer and stopwatch modes."], made: ["JavaScript", "HTML", "CSS"],
              links: [["Code", "https://github.com/AshleyKimm/alice-in-wonderland-study-timer"]] },
            { id: "chicken", title: "Chicken Adventure", date: "January 2021",
              text: ["Save the chicken!"], made: ["Java"],
              links: [["Play it", "https://ashleykimm.github.io/chicken-adventure/"], ["Code", "https://github.com/AshleyKimm/chicken-adventure"]] },
            { id: "hand-detection", title: "Hand Detection", date: "June 2025", made: ["Python"],
              links: [["Code", "https://github.com/AshleyKimm/hand-detection"]] }
        ]
    }
];
