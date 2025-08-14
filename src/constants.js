// Skills Section Logo's
import htmlLogo from './assets/skills/html.png';
import cssLogo from './assets/skills/css.png';
import javascriptLogo from './assets/skills/javascript.png';
import reactjsLogo from './assets/skills/reactjs.png';
import tailwindcssLogo from './assets/skills/tailwindcss.png';
import bootstrapLogo from './assets/skills/bootstrap.png';
import springbootLogo from './assets/skills/springboot.png';
import springaiLogo from './assets/skills/springAI.png';
import jspservletLogo from './assets/skills/jspservlet.png';
import javaLogo from './assets/skills/java.png';
import hibernateLogo from './assets/skills/hibernate.png';
import gitLogo from './assets/skills/git.png';
import cLogo from './assets/skills/c.png';
import githubLogo from './assets/skills/github.png';
import mysqlLogo from './assets/skills/mysql.png';
import postmanLogo from './assets/skills/postman.png';
import vercelLogo from './assets/skills/vercel.png';
import netlifyLogo from './assets/skills/netlify.png';


// Experience Section Logo's
import tcsLogo from './assets/work/tcs.png';

// Education Section Logo's
import davLogo from './assets/education/school.png';
import aecLogo from './assets/education/college.png';

// Project Section Logo's
// import githubLogo from './assets/work_logo/github.png';
// import movierecLogo from './assets/work_logo/movie_rec.png';
// import taskremLogo from './assets/work_logo/task_rem.png';
// import imagesearchLogo from './assets/work_logo/image_search.png';
// import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'SpringAI', logo: springaiLogo },
      { name: 'Hibernate', logo: hibernateLogo },
      { name: 'JspServlet', logo: jspservletLogo },
      { name: 'MySQL', logo: mysqlLogo },
     
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'C', logo: cLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: tcsLogo,
      role: "Java Developer",
      company: "Tata Consultancy Services",
      startDate: new Date("2023-10-26"),
      date: "October 2023 - Present",
      desc: "Developed dynamic and scalable web applications, handling majorily backend development using SpringBoot. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "JAVA",
        "SpringBoot",
        "SpringORM",
        "Microservices",
        "JPA",
        "MYSQL",
        "Docker",
        "React JS",
      ],
    },
  ];
  
  export const education = [
    {
      
  id: 0,
  img: aecLogo,
  school: "Asansol Engineering College",
  date: "July 2019 - July 2023",
  grade: "9.37 CGPA",
  desc: [
    "I have completed my Bachelor's degree (B.TECH) in Information Technology from Asansol Engineering College (AEC), Asansol, West Bengal.",
    "During this time at AEC, I gained a strong foundation in programming, software development, and computer science principles.",
    "I have studied courses such as",
    ["Data Structures", "Algorithms", "Object-Oriented Programming", "Database Management Systems", "Web Development", "Software Engineering", "Computer Networking"],
    "I actively participated in various workshops and technical events, which enhanced my skills and knowledge.",
    "My experience at AEC has been instrumental in shaping my technical abilities and professional growth."
  ],
  degree: "Bachelor of Technology",
  stream: "Information Technology"
}

    ,
    {
      id: 1,
      img: davLogo,
      school: "DAV Public School, NTPC Kahalgaon",
      date: "Aug 2017 - March 2019",
      grade: "79%",
      desc: "I completed my class 12 education from DAV Public School, NTPC Kahalgaon, under the CBSE board. , where I studied Physics, Chemistry, and Mathematics (PCM).",
      degree: "CBSE(XII) - PCM",
    },
    {
      id: 2,
      img: davLogo,
      school: "DAV Public School , NTPC Kahalgaon",
      date: "Apr 2005 - March 2017",
      grade: "10 CGPA",
      desc: "I completed my nursery to class 10 education from DAV Public School, NTPC Kahalgaon, under the CBSE board.",
      degree: "CBSE(X)",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Blogging Back-end Application",
      description:
        "I developed a Blogging Backend Application, focusing on creating a secure and scalable REST API for content management. The application enables users to create, update, and delete blog posts with category assignments, as well as manage their own authored content. I implemented comment management features, allowing users to add, edit, remove, and view comments, along with pagination, search, and sorting functionalities for efficient data retrieval. Role-based access control was established using JWT-based authentication and authorization, ensuring secure separation between admin and standard user functionalities. The project was thoroughly tested using JUnit and Mockito, achieving over 90% code coverage, which significantly improved reliability and reduced potential defects.",
      //image: githubdetLogo,
      tags: ["Spring Boot", "Spring Security", "Hibernate", "MySQL", "Postman"],
      github: "https://github.com/AnupriyaKumari/TechBlog",
      // webapp: "",
    },
    {
      id: 1,
      title: "News Reading App",
      description:
        "I developed a News Reading Web Application using React, JavaScript, HTML, and CSS that dynamically fetches the latest news articles from a third-party API. The application includes pagination, sorting, and category-based search to enhance the user experience. This project demonstrates integration of external APIs, state management in React, and implementation of efficient client-side filtering and rendering techniques.",
      //image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/AnupriyaKumari/News-Hunt-App",
      webapp: "",
    },
    {
      id: 2,
      title: "Snake Game",
      description:
        "I developed a classic Snake Game using JavaScript, HTML, and CSS, implementing real-time movement, collision detection, and score tracking. The game allows users to control the snake’s direction via keyboard inputs, with the snake growing in length upon eating food and the game ending on collision with boundaries or itself. The design features smooth animations and responsive rendering, ensuring an engaging user experience across devices. This project strengthened my skills in DOM manipulation, event handling, and game logic implementation.",
      //image: taskremLogo,
      tags: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/AnupriyaKumari/TheSnakeGame",
      webapp: "",
    },
    {
      id: 3,
      title: "To-Do List App",
      description:
        "I built a React-based To-Do Application demonstrating complete CRUD functionality (Create, Read, Update, Delete) for task management. The app allows users to add tasks, mark them as complete, edit existing entries, and delete tasks in real time, leveraging React state management and component-based architecture. Styled using CSS for a clean, responsive UI, the project highlights my understanding of React hooks, event handling, and dynamic rendering.",
      //image: imagesearchLogo,
      tags: ["React JS", "CSS", "Javascript"],
      github: "https://github.com/AnupriyaKumari/ToDo-App",
      webapp: "",
    },
  ];  
