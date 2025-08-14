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
      school: "DAV Public School Govardhan, NTPC Kahalgaon",
      date: "Aug 2017 - March 2019",
      grade: "79%",
      desc: "I completed my class 12 education from DAV Public School, NTPC Kahalgaon, under the CBSE board. , where I studied Physics, Chemistry, and Mathematics (PCM).",
      degree: "CBSE(XII) - PCM",
    },
    {
      id: 2,
      img: davLogo,
      school: "DAV Public School Govardhan, NTPC Kahalgaon",
      date: "Apr 2005 - March 2017",
      grade: "10 CGPA",
      desc: "I completed my class 10 education from DAV Public School, NTPC Kahalgaon, under the CBSE board.",
      degree: "CBSE(X)",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GitHub Profile Detective",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      //image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/codingmastr/GitHub-Profile-Search-App-Using-React-JS",
      webapp: "https://githubprofiledetective.netlify.app/",
    },
    {
      id: 1,
      title: "Movie Recommendation App",
      description:
        "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
      //image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/codingmastr/Movie-Recommendation-App",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
    {
      id: 2,
      title: "Task Reminder Chrome Extension Tool",
      description:
        "A productivity-boosting Chrome extension designed to help users manage and remember their daily tasks. Built using JavaScript, it offers a simple interface with reminders and task notifications to keep users on track.",
      //image: taskremLogo,
      tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
      github: "https://github.com/codingmastr/Task-Reminder-Tool",
      webapp: "chrome://extensions/?id=kngheeibjnnidhfoomkpnbeghackheci",
    },
    {
      id: 3,
      title: "Image Search App",
      description:
        "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
      //image: imagesearchLogo,
      tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
      github: "https://github.com/codingmastr/Image-Search-App",
      webapp: "https://imagsearch.netlify.app/",
    },
    {
      id: 4,
      title: "Image Background Remover",
      description:
        "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
      //image: removebgLogo,
      tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
      github: "https://github.com/codingmastr/Image-Background-Remover",
      webapp: "https://removeyourbg.netlify.app/",
    },
  ];  
