export const searchFields = [
  {
    title: "Job Title",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-search" width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <circle cx="10" cy="10" r="7" />
        <line x1="21" y1="21" x2="15" y2="15" />
      </svg>
    ),
    options: [
      "Designer",
      "Developer",
      "Product Manager",
      "Marketing Specialist",
      "Data Analyst",
      "Sales Executive",
      "Content Writer",
      "Customer Support"
    ]
  },
  {
    title: "Location",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 22s8-5.5 8-12a8 8 0 10-16 0c0 6.5 8 12 8 12z"
        />
      </svg>
    ),
    options: [
      "Bangalore",
      "Pune",
      "Hyderabad",
      "Mumbai",
      "Delhi",
      "Chennai",
      "Kolkata",
      "Ahmedabad",
      "Noida",
      "Gurgaon"
    ]
  },
  {
    title: "Skills",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    options: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Angular",
      "Node.js",
      "Python",
      "Java",
      "Ruby",
      "PHP",
      "SQL",
      "MongoDB",
      "PostgreSQL",
      "Git",
      "API Development",
      "Testing and Debugging",
      "Agile Methodologies",
      "DevOps",
      "AWS",
      "Azure",
      "Google Cloud"
    ]
  }
];

export const talents = [
  {
    name: "Aarav Sharma",
    role: "Full Stack Developer",
    company: "Tata Consultancy Services",
    topSkills: ["React", "Node.js", "MongoDB"],
    about:
      "Experienced in developing end-to-end web applications with a focus on scalable frontend and efficient backend. Passionate about building clean UI and RESTful APIs.",
    expectedCtc: "₹10-15 LPA",
    location: "Pune, Maharashtra",
    image: "avatar",
  },
  {
    name: "Isha Mehta",
    role: "Frontend Developer",
    company: "Infosys",
    topSkills: ["HTML", "CSS", "JavaScript", "Angular"],
    about:
      "Creative Frontend Developer with a keen eye for design and user experience. Builds responsive and accessible web interfaces for enterprise applications.",
    expectedCtc: "₹8-12 LPA",
    location: "Bengaluru, Karnataka",
    image: "avatar",
  },
  {
    name: "Kunal Verma",
    role: "Backend Developer",
    company: "Wipro",
    topSkills: ["Java", "Spring Boot", "MySQL"],
    about:
      "Backend specialist with a strong command over Java-based microservices. Focused on writing optimized and secure code to handle large-scale data.",
    expectedCtc: "₹12-18 LPA",
    location: "Hyderabad, Telangana",
    image: "avatar",
  },
  {
    name: "Priya Desai",
    role: "Data Analyst",
    company: "Accenture",
    topSkills: ["Python", "SQL", "Power BI"],
    about:
      "Detail-oriented Data Analyst skilled in transforming raw data into actionable insights. Adept at building interactive dashboards and visualizations.",
    expectedCtc: "₹9-14 LPA",
    location: "Mumbai, Maharashtra",
    image: "avatar",
  },
  {
    name: "Rohan Gupta",
    role: "DevOps Engineer",
    company: "Tech Mahindra",
    topSkills: ["Docker", "Kubernetes", "AWS"],
    about:
      "DevOps Engineer with hands-on experience in CI/CD, container orchestration, and cloud infrastructure automation using AWS and Kubernetes.",
    expectedCtc: "₹14-20 LPA",
    location: "Chennai, Tamil Nadu",
    image: "avatar",
  },
  {
    name: "Sneha Patil",
    role: "UI/UX Designer",
    company: "Cognizant",
    topSkills: ["Figma", "Adobe XD", "HTML/CSS"],
    about:
      "User-focused UI/UX Designer creating intuitive and beautiful digital experiences. Experienced in conducting user research and wireframing interfaces.",
    expectedCtc: "₹7-11 LPA",
    location: "Pune, Maharashtra",
    image: "avatar",
  },
  {
    name: "Aditya Nair",
    role: "Machine Learning Engineer",
    company: "Fractal Analytics",
    topSkills: ["Python", "TensorFlow", "NLP"],
    about:
      "Machine Learning Engineer with experience in building predictive models, working with deep learning frameworks, and solving business problems using AI.",
    expectedCtc: "₹18-25 LPA",
    location: "Bengaluru, Karnataka",
    image: "avatar",
  },
  {
    name: "Neha Reddy",
    role: "Cloud Architect",
    company: "HCL Technologies",
    topSkills: ["AWS", "Azure", "Terraform"],
    about:
      "Cloud Architect skilled in designing scalable, secure, and cost-effective cloud solutions. Proven experience in cloud migrations and multi-cloud environments.",
    expectedCtc: "₹20-30 LPA",
    location: "Hyderabad, Telangana",
    image: "avatar",
  },
  {
    name: "Vikram Singh",
    role: "Cybersecurity Analyst",
    company: "Capgemini",
    topSkills: ["Network Security", "SIEM", "Firewalls"],
    about:
      "Cybersecurity professional with a strong background in threat detection, incident response, and network monitoring. Dedicated to protecting digital infrastructure.",
    expectedCtc: "₹11-16 LPA",
    location: "Noida, Uttar Pradesh",
    image: "avatar",
  },
  {
    name: "Divya Joshi",
    role: "Product Manager",
    company: "Zoho",
    topSkills: ["Agile", "Product Strategy", "User Research"],
    about:
      "Product Manager with experience in leading cross-functional teams and delivering user-centric software products. Skilled in agile planning and roadmap execution.",
    expectedCtc: "₹16-22 LPA",
    location: "Coimbatore, Tamil Nadu",
    image: "avatar",
  },
];


export const profile = [
  {
    name: "Jarrod Wood",
    role: "Software Engineer",
    company: "Google",
    location: "New York, United States",
    about:
      "As a Software Engineer at Google, I specialize in building scalable and high-performance applications. My expertise lies in integrating front-end and back-end technologies to deliver seamless user experiences. With a strong foundation in React and SpringBoot, and a focus on MongoDB for database solutions, I am passionate about leveraging the latest technologies to solve complex problems and drive innovation. My goal is to create impactful software that enhances productivity and meets user needs.",
    skills: [
      "React",
      "SpringBoot",
      "MongoDB",
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express",
      "MySQL",
      "Python",
      "Django",
      "Figma",
      "Sketch",
      "Docker",
      "AWS"
    ],
    experience: [
      {
        title: "Software Engineer III",
        company: "Google",
        location: "New York, United States",
        startDate: "Apr 2022",
        endDate: "Present",
        description:
          "Responsible for designing, developing, and maintaining scalable software solutions that enhance user experience and improve operational efficiency. Collaborated with cross-functional teams to define project requirements and implement robust applications using modern technologies."
      },
      {
        title: "Full Stack Developer",
        company: "Amazon",
        location: "Seattle, United States",
        startDate: "Jan 2020",
        endDate: "Mar 2022",
        description:
          "Worked on developing and integrating full-stack web applications using React, Node.js, and AWS services. Played a key role in optimizing system performance and improving frontend user interactions."
      }
    ],
    certifications: [
      {
        name: "Google Professional Cloud Architect",
        issuer: "Google",
        issueDate: "Aug 2023",
        certificateId: "CB72982GG"
      },
      {
        name: "AWS Certified Solutions Architect – Associate",
        issuer: "Amazon Web Services",
        issueDate: "May 2022",
        certificateId: "AWS-CSA-10293"
      },
      {
        name: "Certified Kubernetes Administrator (CKA)",
        issuer: "CNCF",
        issueDate: "Dec 2021",
        certificateId: "CKA-8492KJ"
      }
    ]
  }
];
