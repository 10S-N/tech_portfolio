/* ------------------------------------------------------------------
   EDIT THIS FILE ONLY.
   All text, links and projects on the site come from this file.
   Anything marked TODO is still a placeholder.
------------------------------------------------------------------- */

window.PORTFOLIO = {
  name: "Saranya Nandanavanam",
  role: "Software engineering · Python · data-driven tools",
  tagline: "UT Austin Informatics '29 · Python & data tools",
  hook: "I build thoughtful, data-driven tools with Python and SQL, and I care about making technology feel human, reliable and genuinely useful.",
  intro:
    "I build data-driven products, full-stack applications, and reliable technical solutions. Blending engineering, data analysis, and product thinking.",
  status: "UT Austin Informatics '29",

  links: {
    resume: "assets/resume.pdf",
    github: "https://github.com/10S-N",
    linkedin: "https://www.linkedin.com/in/saranya-nandanavanam/",
    email: "saranyanandanavanam960@gmail.com"
  },

  /* HTML tags are allowed here so key words can pop with their own fonts. */
  about: [
    "Hi, I'm Saranya — an <span class=\"pop pop-analytical\">analytical</span> and <span class=\"pop pop-creative\">creative</span> thinker studying <span class=\"pop pop-informatics\">Informatics</span> at UT Austin.",
    "Whether I'm exploring health-tech, cybersecurity, or everyday product ideas, I care most about making technology that feels human, reliable, and genuinely useful."
  ],

  skills: [
    {
      label: "Languages",
      items: ["Python", "SQL", "R", "Java", "JavaScript"]
    },
    {
      label: "Frameworks & libraries",
      items: [
        "Django",
        "Django REST Framework",
        "React",
        "React Native",
        "Celery",
        "Pandas",
        "Statsmodels",
        "NumPy"
      ]
    },
    {
      label: "Developer tools",
      items: [
        "Git",
        "GitHub",
        "Jupyter Notebook",
        "Postgres",
        "Supabase",
        "MySQLWorkbench",
        "Redis",
        "Figma",
        "Excel",
        "VS Code",
        "Claude Code",
        "Codex"
      ]
    },
    {
      label: "Cloud",
      items: ["AWS", "Azure", "Vercel", "Firebase"]
    }
  ],

  /* 3–4 strong projects. Copy a block to add one.
     "arch" is the diagram shown in the case study popup. */
  projects: [
    {
      name: "Nook",
      kind: "Mobile app",
      status: "In progress",
      period: "Sept 2026 – Present",
      summary:
        "A student-only sublease app for UT Austin. Students verify with a .edu email, browse room photos, bid or pay the asking price, and swipe to match with roommates.",
      highlights: [
        ".edu verified students",
        "Timestamped room photos",
        "Bids or asking-price claims",
        "Swipe to match roommates"
      ],
      stack: [
        "Expo SDK 58",
        "React Native 0.88",
        "React 19",
        "TypeScript",
        "Expo Router",
        "Supabase Auth",
        "expo-camera",
        "AsyncStorage",
        "EAS Hosting"
      ],
      arch: [
        {
          title: "Verified student",
          detail: "Signs in with a .edu Google account on the phone, or a local demo account on the web.",
          tags: ["Supabase Auth", "Google OAuth"]
        },
        {
          title: "Expo app",
          detail: "File-based screens for listings, bids, chat and swipe decks.",
          tags: ["Expo Router", "React 19", "TypeScript"]
        },
        {
          title: "Data layer",
          detail: "Supabase for real accounts, and AsyncStorage for mock listings, offers and messages.",
          tags: ["Supabase", "AsyncStorage"]
        },
        {
          title: "Photos and hosting",
          detail: "The camera takes timestamped room photos. The web build runs on EAS Hosting.",
          tags: ["expo-camera", "EAS Hosting"]
        }
      ],
      problem:
        "Sublease posts at UT are spread across Facebook, Reddit and GroupMe. Bots and fake listings are common, and reletting fees are not always clear.",
      role:
        "Solo project, started in September 2026 and still in progress. I wrote the product spec and built the app with Expo, React Native and TypeScript. I test it in Expo Go and on the web at nook-ut.expo.app.",
      decisions:
        "Users must verify a .edu account before they can see listings. Filters cover sub-neighborhoods, terms, floorplans and roommate habits. Sellers take timestamped room photos in the app. Buyers can pay the asking rent or send an offer the seller accepts or declines. The swipe deck shows listings and roommates. Chat opens only after a mutual match.",
      outcome:
        "Working prototype with 6 core flows. Still in progress. The web build is at nook-ut.expo.app and the phone build runs in Expo Go. Next: finish the swipe and offer flows, then test with UT students.",
      demo: "https://nook-ut.expo.app/welcome",
      code: ""
    },
    {
      name: "Gather",
      kind: "Web app",
      period: "May 2026 – Present",
      summary:
        "A web app that helps users find local events. Users can search events, filter them and post their own.",
      highlights: ["6 user flows in Figma", "Search filters for 50+ listings", "Private beta with 30+ users"],
      stack: ["React", "Firebase", "Figma", "Vercel"],
      arch: [
        {
          title: "Student",
          detail: "Searches and filters local events, or posts a new one."
        },
        {
          title: "React app",
          detail: "6 Figma user flows built as responsive pages.",
          tags: ["React", "Figma"]
        },
        {
          title: "Firebase",
          detail: "Stores events, handles login and sends notifications.",
          tags: ["Auth", "Database", "Messaging"]
        },
        {
          title: "Vercel",
          detail: "Hosts the site and serves the private beta."
        }
      ],
      problem:
        "Local events are spread across group chats, flyers and social posts. Students have no single place to search for something to do.",
      role:
        "Solo project. I designed 6 core user flows in Figma, including search, filtering and event creation. I then built the multi-page React frontend and connected it to Firebase.",
      decisions:
        "I designed the flows in Figma first, then built them as responsive React components with routing. I used Firebase for event data, login and notifications, so the first version needed no custom backend.",
      outcome:
        "The search filters handle 50+ local event listings. A private beta launched with 30+ university users. Next: improve event search based on beta feedback.",
      demo: "https://gatherevents-amber.vercel.app/",
      code: ""
    },
    {
      name: "Longhorn Studies",
      kind: "Mobile app",
      status: "In progress",
      period: "Oct 2026 – Present",
      summary:
        "A study-spot discovery app for students. It helps students find a study spot and plan with friends.",
      highlights: [
        "Team project with Longhorn Developers",
        "Backend requirements",
        "Supabase + PostgreSQL database design"
      ],
      stack: ["React Native", "Expo", "Supabase", "PostgreSQL"],
      arch: [
        {
          title: "Student app",
          detail: "Users sign in, set study preferences and join a group.",
          tags: ["React Native", "Expo"]
        },
        {
          title: "Recommendation logic",
          detail: "Uses onboarding preferences, study-location data and recommendation logic."
        },
        {
          title: "Supabase",
          detail: "Auth and API layer between the app and the database."
        },
        {
          title: "PostgreSQL",
          detail: "Users, preferences, groups, study spots and history.",
          tags: ["In progress"]
        }
      ],
      problem:
        "Students need a way to find a study spot that fits their group, campus and schedule.",
      role:
        "Team project with Longhorn Developers. I define the backend requirements and plan the Supabase/PostgreSQL database design.",
      decisions:
        "I started from user onboarding preferences, study-location data and recommendation logic. From that, I listed what the database must store. Then I mapped how user preferences, social groups and study-spot history relate to each other before any screens were built.",
      outcome:
        "In progress. I am writing the backend requirements and planning the Supabase/PostgreSQL database design.",
      demo: "",
      code: "https://github.com/Longhorn-Developers/Longhorn-Studies"
    },
    {
      name: "TX Soil Moisture Forecast",
      kind: "Research",
      period: "May – Aug 2026",
      summary:
        "A time-series study that predicts soil moisture at different depths from 6 years of environmental sensor data.",
      highlights: ["6-year sensor dataset", "4+ soil depths", "Three time-series models compared", "15% bias measured"],
      stack: ["Python", "Pandas", "Statsmodels", "Jupyter Notebook"],
      arch: [
        {
          title: "Sensor data",
          detail: "6 years of environmental sensor data at 4+ soil depths."
        },
        {
          title: "Pandas pipeline",
          detail: "Prepares the time series data for each depth.",
          tags: ["Python", "Pandas"]
        },
        {
          title: "SARIMAX model",
          detail: "Fitted per depth and compared with two other time-series models.",
          tags: ["Statsmodels"]
        },
        {
          title: "Evaluation",
          detail: "Measures forecast error and predicts the next year for each depth.",
          tags: ["Jupyter"]
        }
      ],
      problem:
        "Soil moisture changes across seasons and depths. A forecast model has to match the sensor values at each depth.",
      role:
        "Undergraduate data science researcher with TX-Soil-Moisture, Department of Computer Science, UT Austin. I built the models and ran the evaluation.",
      decisions:
        "I compared three time-series approaches to find the best fit for each depth. I fitted the models for 4+ soil depths with Pandas and Statsmodels in Jupyter Notebook.",
      outcome:
        "The SARIMAX model measured a 15% bias in soil moisture forecast errors across the 6-year dataset. It also produced next-year predictions for 4+ soil depths.",
      demo: "",
      code: "https://github.com/kiat/tx-soil-moisture"
    },
    {
      name: "This Portfolio",
      kind: "Web",
      period: "2026 – Present",
      summary:
        "A single-page portfolio with case studies, a resume link and a 3D avatar that follows your cursor. Scrolling zooms into the laptop screen.",
      highlights: ["No framework, no build step", "3D avatar follows the cursor", "Scroll-to-zoom laptop screen"],
      stack: ["HTML", "CSS", "JavaScript"],
      arch: [
        {
          title: "content.js",
          detail: "All text, links and projects in one file."
        },
        {
          title: "app.js",
          detail: "Renders the content and runs the scroll zoom."
        },
        {
          title: "styles.css",
          detail: "Layout, color and motion."
        },
        {
          title: "Static host",
          detail: "Plain files. No framework, no build step.",
          tags: ["Vercel", "GitHub Pages"]
        }
      ],
      problem:
        "A PDF resume lists what I did. It does not show how a project works or how I built it.",
      role: "Solo project. I did the design, text and code.",
      decisions:
        "I used plain HTML, CSS and JavaScript, so the site has no build step and is cheap to host. All text lives in content.js. The avatar turns toward the pointer and blinks. Scrolling zooms into its laptop screen and opens the laptop pages.",
      outcome:
        "Built. The site has 4 laptop pages, 5 project cards and 5 case studies.",
      demo: "",
      code: ""
    }
  ]
};
