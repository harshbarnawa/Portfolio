export const ProjectsData = [
  {
    "title": "BNB Learning",
    "repo": "https://github.com/harshbarnawa/bnb-learning",
    "desc": "Students learn to code by building web apps step by step. They choose a project, complete guided tasks and get feedback on the code they submit through GitHub.",
    "category": "EdTech / Full-stack",
    "coverAccent": "#16b98a",
    "live": "https://bnb-learning.vercel.app/",
    "image": "/assets/bnb-learning.webp",
    "stack": [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL"
    ],
    "metric": "10 projects · 45 guided tasks",
    "study": [
      "Students need a clear next step when a project gets difficult. Each project has phases, task instructions and progress tracking, so students can return to unfinished work.",
      "The platform checks submitted GitHub commits against each task. It inspects HTML, CSS and JSX and tests JavaScript functions in QuickJS. Failed checks tell students what to revisit.",
      "I used PostgreSQL transactions and row locks to keep progress and credit awards consistent when two submissions arrive together."
    ]
  },
  {
    "title": "OpenGuido",
    "live": "https://openguido.vercel.app/",
    "repo": "https://github.com/harshbarnawa/OpenGuido",
    "desc": "Find C++, Python, Git and Linux examples in VS Code, even offline. Search by task, preview a snippet and insert it directly into the editor.",
    "image": "/assets/openguido.png",
    "category": "Developer tools",
    "marketplace": "https://marketplace.visualstudio.com/items?itemName=HarshBarnawa.openguido",
    "stack": [
      "TypeScript",
      "VS Code API",
      "Fuse.js"
    ],
    "metric": "1,158 offline snippets and commands",
    "study": [
      "Developers often know what they want to do but forget the function name. I mapped 392 search phrases to titles and aliases, then used weighted fuzzy matching to rank results.",
      "I traced a search indexing bug to nine missing Python datasets. Restoring 194 snippets expanded the searchable catalog from 964 to 1,158 entries, a 20% increase."
    ]
  },
  {
    "title": "AnoChat",
    "live": "https://anochat.vercel.app",
    "repo": "https://github.com/harshbarnawa/anochat",
    "desc": "Share messages and formatted code in temporary group chats. Join with a link or an eight-character code, without creating an account.",
    "category": "Real-time / Web app",
    "coverAccent": "#64748b",
    "image": "/assets/anochat.webp",
    "stack": [
      "React",
      "Node.js",
      "Socket.IO",
      "Web Crypto"
    ],
    "metric": "2–10 participants · 5, 10 or 30 minute rooms",
    "study": [
      "Moving code between devices can be awkward when signing in is inconvenient. I used Socket.IO to keep membership and messages in sync while preserving indentation and line breaks.",
      "Browsers encrypt messages with AES-GCM. The server holds messages in memory for up to five minutes and closes each room on its own timer. I tested delivery across three simultaneous browser sessions."
    ]
  },
  {
    "title": "PixelDraw3D",
    "live": "https://pixeldraw3d.vercel.app/",
    "repo": "https://github.com/harshbarnawa/pixeldraw3d",
    "desc": "Draw pixel art or convert an image into a grid, preview it in 3D and export the result as an OBJ or GLB model.",
    "image": "/assets/pixeldraw3d.png",
    "category": "Graphics / Creative tools",
    "stack": [
      "React",
      "Three.js",
      "React Three Fiber"
    ],
    "metric": "Up to 12,500 cubes in one mesh",
    "study": [
      "A filled 50 × 50 grid with five layers can contain 12,500 cubes. Creating a separate mesh for every cube would add thousands of objects to the scene.",
      "I used Three.js instancing to share geometry across cubes and update their positions and colors as the drawing changes. The editor also supports flood fill, mirror drawing and undo."
    ]
  },
  {
    "title": "BNB — Board N Byte",
    "live": "https://boardnbyte.vercel.app/",
    "repo": "https://github.com/harshbarnawa/BNB",
    "desc": "Browse PC components and request custom builds or digital services. An admin dashboard manages listings and enquiries.",
    "category": "Full-stack / E-commerce",
    "image": "/assets/bnb.webp"
  },
  {
    "title": "1ClickStat",
    "live": "https://1clickstat.streamlit.app",
    "repo": "https://github.com/harshbarnawa/1clickstat",
    "desc": "Interactive data analysis dashboard that lets users upload datasets and quickly explore data, statistics and visual insights.",
    "image": "/assets/uii.png",
    "category": "Data analytics"
  },
  {
    "title": "ChessBee",
    "live": "https://chessbee.vercel.app/",
    "repo": "https://github.com/harshbarnawa/chessbee",
    "desc": "Play chess locally or online with live moves, timers and rematches.",
    "image": "/assets/chessbee.png",
    "category": "Real-time / Gaming"
  },
  {
    "title": "Edito Studios",
    "live": "https://edito-studios.vercel.app/",
    "repo": "https://github.com/harshbarnawa/editoStudios",
    "desc": "Minimal creative agency website built with React and modern frontend interactions.",
    "image": "/assets/editostudio.png",
    "category": "Creative / Frontend"
  },
  {
    "title": "Streamlit Mini Projects",
    "repo": "https://github.com/harshbarnawa/streamlit-projects",
    "desc": "Collection of interactive Python apps including dataset exploration, a movie interest app, PDF downloader and age calculator.",
    "category": "Python / Streamlit",
    "image": "https://raw.githubusercontent.com/harshbarnawa/streamlit-projects/fd3219aafeb9b33badb14add4b80c6e52e87de40/data-analysis-streamlit/da3.png"
  },
  {
    "title": "Go-Learn",
    "repo": "https://github.com/harshbarnawa/Go-learn",
    "desc": "Backend development journey with Go, APIs, databases, concurrency and modern server-side concepts.",
    "image": "/assets/go-learn.png",
    "category": "Backend / Go"
  },
  {
    "title": "Samadhan Setu",
    "live": "https://samadhan-setu-lemon.vercel.app",
    "repo": "https://github.com/harshbarnawa/samadhan-setu",
    "desc": "Academic civic issue reporting prototype with citizen, admin and student dashboards, Naive Bayes issue classification and solution tracking.",
    "category": "Civic tech / ML",
    "status": "Academic prototype",
    "image": "/assets/samadhan-setu.webp"
  },
  {
    "title": "Python Project Hub",
    "repo": "https://github.com/harshbarnawa/python-project-hub",
    "desc": "Django and MySQL project submission portal where students submit GitHub links and presentations, and teachers review and update submission status.",
    "category": "Python / Django",
    "status": "Academic project",
    "image": "https://raw.githubusercontent.com/harshbarnawa/python-project-hub/9e68f83f8600221fbaa3f0ef256181ad48ef3df9/IMG/studentdashboard.png"
  }
]

export const featuredProjects = ProjectsData.filter((project) => project.study)
