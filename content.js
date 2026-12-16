/* ------------------------------------------------------------------
   EDIT THIS FILE ONLY.
   All text, links and projects on the site come from this file.
   Anything marked TODO is still a placeholder.
------------------------------------------------------------------- */

window.PORTFOLIO = {
  name: "Saranya Nandanavanam",
  role: "Software engineering · Python · data-driven tools",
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
      name: "Gather",
      kind: "Web app",
      summary:
        "An AI-powered local event discovery platform. Users search and filter events, and create their own, in one place.",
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
        "Local events are spread across group chats, flyers and social posts. A student looking for something to do this weekend has no single place to search.",
      role:
        "Solo project. I designed 6 core user flows in Figma, then built the multi-page React frontend and connected it to Firebase.",
      decisions:
        "I designed search, filtering and event creation before writing code, so each flow became a small set of responsive React components. I used Firebase for event data, login and notifications, so the first version needed no custom backend.",
      outcome:
        "The search and filters handle 50+ local event listings. A private beta launched with 30+ university users. Next: use beta feedback to improve event discovery before adding more sources.",
      demo: "https://gatherevents-amber.vercel.app/",
      code: ""
    },
    {
      name: "Longhorn Studies",
      kind: "Mobile app",
      status: "In progress",
      summary:
        "A study-spot discovery app that helps students find a good place to study and plan with friends.",
      stack: ["React Native", "Expo", "Supabase", "PostgreSQL"],
      arch: [
        {
          title: "Student app",
          detail: "Sign in, set study preferences and join a group.",
          tags: ["React Native", "Expo"]
        },
        {
          title: "Recommendation logic",
          detail: "Ranks study spots for a group by preference, time and campus."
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
        "Finding a study spot that fits your group, your campus and your schedule is harder than it should be.",
      role:
        "Team project with Longhorn Developers. I am defining the backend requirements and planning the database architecture.",
      decisions:
        "I started from user onboarding preferences, study-location data and recommendation logic to decide what the database must store. Then I mapped how user preferences, social groups and study-spot history relate to each other before any screens were built.",
      outcome:
        "In progress. Requirements and the Supabase/PostgreSQL design are underway. Next: build the first screens and test them with students.",
      demo: "",
      code: "https://github.com/Longhorn-Developers/Longhorn-Studies"
    },
    {
      name: "TX Soil Moisture Forecast",
      kind: "Research",
      summary:
        "A time-series study that predicts soil moisture at several depths from six years of environmental sensor data.",
      stack: ["Python", "Pandas", "Statsmodels", "Jupyter Notebook"],
      arch: [
        {
          title: "Sensor data",
          detail: "6 years of soil moisture readings at 4+ depths."
        },
        {
          title: "Pandas pipeline",
          detail: "Cleans gaps and prepares one time series per depth.",
          tags: ["Python", "Pandas"]
        },
        {
          title: "SARIMAX model",
          detail: "Fitted per depth and compared with two other models.",
          tags: ["Statsmodels"]
        },
        {
          title: "Evaluation",
          detail: "Checks forecast error and predicts the next year per depth.",
          tags: ["Jupyter"]
        }
      ],
      problem:
        "Soil moisture sensors can miss readings, and forecasts can drift from what the sensor records across seasons and depths.",
      role:
        "Undergraduate data science researcher with TX-Soil-Moisture, Department of Computer Science, UT Austin. I built the models and ran the evaluation.",
      decisions:
        "I compared three time-series approaches instead of trusting one, and fitted models across 4+ soil depths so I could pick the best fit for each depth.",
      outcome:
        "A SARIMAX model measured a 15% bias in soil moisture forecast errors across a 6-year sensor dataset, and produced next-year predictions for 4+ soil depths. Next: test the model on newer sensor data.",
      demo: "",
      code: ""
    },
    {
      name: "This Portfolio",
      kind: "Web",
      status: "In progress",
      summary:
        "A single-page site with case studies, a resume link and a big 3D avatar that floats, tilts and blinks. Version 2 adds interactive scenes.",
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
          detail: "Layout, colour and motion."
        },
        {
          title: "Static host",
          detail: "Plain files. No framework, no build step.",
          tags: ["Vercel", "GitHub Pages"]
        }
      ],
      problem:
        "A PDF resume shows what I did, not how I think. Recruiters give a portfolio about 40 seconds.",
      role: "Solo build. Design, copy and code.",
      decisions:
        "No framework and no build step, so the site stays cheap to host and fast to change between applications. Content lives in one file. The avatar floats, tilts toward the pointer and blinks, and scrolling zooms into its laptop screen.",
      outcome:
        "First version shipped. Next: project walkthrough clips and a scene that reacts to the cursor.",
      demo: "",
      code: ""
    }
  ]
};
