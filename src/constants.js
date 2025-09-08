// Skills Section Logos
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";

import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import angularLogo from "./assets/tech_logo/angular.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import gsapLogo from "./assets/tech_logo/gsap.png";
import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";

import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import firebaseLogo from "./assets/tech_logo/firebase.png";
import cLogo from "./assets/tech_logo/c.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import figmaLogo from "./assets/tech_logo/figma.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import postgreLogo from "./assets/tech_logo/postgre.png";

import softproLogo from "./assets/company_logo/spi.png";
import vofc from "./assets/company_logo/vofc.png"

import examp from "./assets/work_logo/examprep1.png"
import books from "./assets/work_logo/bookstore.jpeg"
import video from "./assets/work_logo/videolib.png"
import list from "./assets/work_logo/todo.png"


import clg from "./assets/education_logo/srms.png"
import school from "./assets/education_logo/stf.jpeg"

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
     
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Angular", logo: angularLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Next JS", logo: nextjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "GSAP", logo: gsapLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "Firebase", logo: firebaseLogo },
      { name: "PostgreSQL", logo: postgreLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C", logo: cLogo },
      { name: "C++", logo: cppLogo },
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
  
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: softproLogo,
      role: "Fullstack Developer Trainee",
      company: "Softpro Ind.pvt.Lmt",
      date: "June 2025 - August 2025",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        " Next Js",
      ],
    },
    {
      id: 1,
      img: vofc,
      role: "Web Development Intern",
      company: "Vault Of Codes",
      date: "July 2024 - Nov 2024",
      desc: "Completed a web development internship at Vault of Codes, where I gained hands-on experience in building and maintaining responsive websites, working with modern web technologies, and enhancing user experience through clean and efficient code..",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
]

export const projects = [
    {
      id: 0,
      title: "ExamPrep",
      description:
        "Developed a full-stack web app to streamline online exam creation, management, and participation with CRUD functionality.",
      image: examp,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Riyasaxenars/videoztr",
      
    },
    {
      id: 1,
      title: "Online Book Store",
      description:
        " Built a web application that allows users to search books, view details, and check prices with a clean, responsive interface.",
      image: books,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Riyasaxenars/Online-book-store",
      
    },
    {
      id: 2,
      title: "Video Library",
      description:
        "Developed an interactive platform for seamless video search, browsing, and playback with a responsive UI.",
      image:video ,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Riyasaxenars/videoztr",
      
    },
    {
      id: 3,
      title: "To-Do-List",
      description:
        " Built a responsive To-Do List app with task tracking and appreciation animations to boost user engagement",
      image: list ,
      tags: ["React JS", "Node.js", "NPM", "Validation"],
      github: "https://github.com/Riyasaxenars/videoztr",
      
    },
  ]

   export const education = [
    {
      id: 0,
      img: clg,
      school: "Shri Ram Murti Samarak College of Engineering and Technology",
      date: "Aug 2022-Present",
      grade: "79.2%",
      desc: "I'm pursuing my Bachelor's degree in Computer Science from SRMS College, Breilly. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at SRMS College allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of Technology (Computer Science)",
    },
    {
      id: 1,
      img: school,
      school: "St.Francis Convent School,Bareilly",
      date: "Apr 2021 - March 2022",
      grade: "89%",
      desc: "I completed my Class 12 education from St. Francis Convent School, Bareilly, under the CBSE Board, where I pursued the Physics, Chemistry, and Mathematics (PCM) stream along with Physical Education (PHE). During this time, I built a strong foundation in analytical and problem-solving skills, while also maintaining a balance between academics and extracurricular activities.This educational foundation has played a key role in shaping my interest in technology and innovation.",
      degree: "CBSE(XII) - PCM with Physical Education",
    },
    {
      id: 2,
      img: school,
      school: "St.Francis Convent School,Bareilly",
      date: "Apr 2019 - March 2020",
      grade: "90%",
      desc: "I completed my class 10 education from St.Francis Convent School,Bareilly under the CBSE board, where I studied Science with PHE.Alongside academics, I also engaged in school activities that helped me develop communication skills, confidence, and a balanced approach to studies and extracurriculars.",
      degree: "CBSE(X), Science with Physical Education",
    },
  ];