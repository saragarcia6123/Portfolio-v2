export const timeline: TimelineItem[] = [
  {
    title: "Security Researcher",
    location: "Lancaster University",
    link: null,
    from: new Date("2026-10-01"),
    to: new Date("2027-01-01"),
    category: "Experience",
    projects: [
      {
        title: "UK Industrial Control Systems",
        description: `• Researching the attack surface of UK industrial control systems, using Shodan to identify and classify exposed IPs.

        • Building Python and MongoDB tooling to enrich results and filter out tagged and suspected honeypots.

        • Profiling exposed devices by vendor, model and firmware, and linking them to sectors using banner data and public records.`,
      },
    ],
  },
  {
    title: "Undergraduate Teaching Assistant",
    location: "Lancaster University",
    link: null,
    from: new Date("2026-10-01"),
    to: new Date("2026-12-01"),
    category: "Experience",
    projects: [
      {
        title: "Computer Science Labs",
        description: `• Supporting 1st year Computer Science students in weekly lab sessions.

        • Providing 1-on-1 support with curriculum content including Linux, C and general IT support.`,
      },
    ],
  },
  {
    title: "Machine Learning Researcher",
    location: "Lancaster University",
    link: null,
    from: new Date("2026-07-01"),
    to: new Date("2026-09-01"),
    category: "Experience",
    projects: [
      {
        title: "Content Avoidance",
        description: `• Researched machine learning methods using Python for real-time video analysis to detect and filter unwanted content, contributing to the development of a software demonstrator for the BBC.
         • Produced a research report evaluating results from multiple Computer Vision models.`
      }
    ]
  },
  {
    title: "Software Developer",
    location: "ISS Innovation Hub",
    link: "https://www.lancaster.ac.uk/iss/itpi/safe-ai-at-lancaster-sail/",
    from: new Date("2025-11-01"),
    to: new Date("2026-04-01"),
    category: "Experience",
    projects: [
      {
        title: "Safe AI Lancaster",
        description: `<strong>Proof of Value React Front End for Gen AI app</strong>
        
        • Delivered 80+ bug fixes and features for SAIL through Azure DevOps, praised for clarity and documentation quality in pull requests
        
        • Integrated multi-platform accessibility enhancements ensuring ease of use for disabled students and teachers
        
        • Identified and documented bugs and feature gaps, creating tickets prioritised by severity and business impact
        
        • Maintained code quality through reusable React hooks, design patterns, and reduction of code duplication

      `,
      },
    ],
  },
  {
    title: "Computer Science BSc Hons",
    location: "Lancaster University",
    link: "https://www.lancaster.ac.uk/study/undergraduate/courses/computer-science-bsc-hons-g400/",
    from: new Date("2025-10-01"),
    to: new Date("2028-06-01"),
    category: "Education",
    projects: [
      {
        title: "Modules",
        description:
          `• Software Development
         • Fundamentals of Computer Science
         • Data Structures & Algorithms
         • Digital Systems
         • Low-level Systems
         • Professionalism in Practice
         • Ethics & Data Privacy Laws
         • Secure Data & Systems
         • Networks & Systems
         • Applied Security Methods
         • Operating Systems
         • Internet Applications
        `,
      },
    ],
  },
  {
    title: "Data Science & Machine Learning Bootcamp",
    location: "HACK A BOSS",
    link: "https://www.hackaboss.com/ciencia-datos-bootcamp",
    from: new Date("2024-10-01"),
    to: new Date("2025-03-01"),
    category: "Education",
    projects: [
      {
        title: "Weekly Tasks",
        description: `<strong>Completed various weekly ML model tasks with an average mark of ~95% including the following and more</strong>:
        
        • PySpark Heart Disease Classification
        
        • Keras Car Price Regression
        
        • SciKit-Learn Fraud Classification
      `,
      },
      {
        title: "Meteorology Dashboard",
        description: `• Led a team of 3, delivering a full-stack Python solution with a FastAPI backend and Streamlit frontend.          
        
        • Engineered 4 advanced temperature prediction models with industry-competitive metrics (0.5% MSE, 0.5% MAE, 0.7% RMSE, 70% R²) leveraging Keras’ GRU, LSTM, and SimpleRNN architectures, as well as Facebook Prophet.
        
        • Developed a live weather dashboard with real-time interactive charts & choropleth maps with Plotly and GeoJSON.
        
        • Designed a fully-automated ETL pipeline extracting 20+ years worth of data in < 24 hours with rotating API keys.
        
        • Managed a PostgreSQL database on Supabase with Row-Level Security and custom access policies.
        
        • Achieved a successful Heroku deployment within the first 2 weeks.`,
      },
      {
        title: "Billboard Music ETL",
        description: `• Developed a Streamlit app for the midterm project, integrating Billboard charts and the Spotify API.
          
        • Scraped lyrics from Genius using BeautifulSoup and performed sentiment analysis with NLTK and BERT, providing insights into the emotional landscape of music.`,
      },
    ],
  },
  {
    title: "Software Developer Intern",
    location: "BALIDEA",
    link: "https://www.balidea.com/gidi-supera-primer-piloto/",
    from: new Date("2024-02-01"),
    to: new Date("2024-04-01"),
    category: "Experience",
    projects: [
      {
        title: "Android Application",
        description: `
        <strong>Delivered all features ahead of schedule and received a high company satisfaction rating.</strong>
        
        • Developed in a team of 2 a production-ready Android Jetpack Compose application for elderly users
        
        • Leveraged Kotlin's asynchronous coroutines for a real-time, <2ms latency audio visualisation system`,
      },
      {
        title: "Chatbot API Testing Page",
        description:
          "• Built an internal chatbot testing platform in Streamlit supporting multiple configurable endpoints, with a voice cloning feature using XTTS.",
      },
      {
        title: "ML Dataset Validation",
        description:
          "• Contributed to Galician audio sample validation for AI Chatbot training data.",
      },
    ],
  },
  {
    title: "International Baccalaureate",
    location: "Bexley Grammar School",
    link: "https://www.bexleygs.co.uk/page/?title=What+is+the+IB%3F&pid=132",
    from: new Date("2020-09-01"),
    to: new Date("2022-05-01"),
    category: "Education",
    projects: [
      {
        title: "Internal Assessment",
        description:
          "• Engineered a custom Java game engine from first principles, implementing an efficient entity-component system architecture and a custom rendering pipeline using Swing. Maintained 60FPS across various low-end devices.",
      },
      {
        title: "Coursework",
        description:
          "• Learnt about OOP, Networking, several Data Structures & Algorithms (Recursion, Binary Trees, Genetic Algorithms, Stacks, Heaps & Queues and the Instruction Cycle etc.) and more.",
      },
      {
        title: "Extended Essay",
        description:
          "• Wrote a 4000 word essay on the ethics of Digital ID Systems and Biometrics.",
      },
    ],
  },
];

export type TimelineItem = {
  title: string;
  location: string;
  link: string | null;
  from: Date;
  to: Date;
  category: 'Experience' | 'Education' | 'Projects';
  projects: TimelineProject[];
};

export type TimelineProject = {
  title: string;
  description: string;
};
