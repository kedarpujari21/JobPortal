export const dropdownData = [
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
      <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-map-pin" width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <circle cx="12" cy="11" r="3" />
        <path d="M17.657 16.657l-5.657 5.657l-5.657 -5.657a8 8 0 1 1 11.314 0z" />
      </svg>
    ),
    options: [
      "Delhi",
      "New York",
      "San Francisco",
      "London",
      "Berlin",
      "Tokyo",
      "Sydney",
      "Toronto"
    ]
  },
  {
    title: "Experience",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-briefcase" width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2" />
        <path d="M12 12l0 .01" />
        <path d="M3 13a20 20 0 0 0 18 0" />
      </svg>
    ),
    options: [
      "Entry Level",
      "Intermediate",
      "Expert"
    ]
  },
  {
    title: "Job Type",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-briefcase-2" width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M10 12h4" />
        <path d="M12 12v3" />
        <path d="M10 5h4v2h-4z" />
        <path d="M3 7h18" />
        <path d="M3 7v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-11" />
      </svg>
    ),
    options: [
      "Full Time",
      "Part Time",
      "Contract",
      "Freelance",
      "Internship"
    ]
  }
];


export const jobList = [
  {
    jobTitle: "Product Designer",
    company: "Meta",
    applicants: 25,
    experience: "Entry Level",
    jobType: "Full-Time",
    location: "New York",
    package: "32 LPA",
    postedDaysAgo: 12,
    description: "Meta is seeking a Product Designer to work on user-centric interfaces for our blockchain wallet platform. A great opportunity for entry-level designers to grow in a fast-paced environment."
  },
  {
    jobTitle: "Frontend Developer",
    company: "Google",
    applicants: 40,
    experience: "Entry Level",
    jobType: "Remote",
    location: "Mountain View",
    package: "30 LPA",
    postedDaysAgo: 8,
    description: "Google is hiring a Frontend Developer to build modern web applications using React.js and TypeScript. Work closely with design and product teams to create seamless user experiences."
  },
  {
    jobTitle: "Software Engineer",
    company: "Amazon",
    applicants: 52,
    experience: "Entry Level",
    jobType: "Full-Time",
    location: "Hyderabad",
    package: "27 LPA",
    postedDaysAgo: 6,
    description: "Join Amazon's tech team as a Software Engineer. You’ll contribute to scalable backend systems powering millions of users worldwide."
  },
  {
    jobTitle: "UI/UX Designer Intern",
    company: "Spotify",
    applicants: 18,
    experience: "Entry Level",
    jobType: "Internship",
    location: "Remote",
    package: "12 LPA",
    postedDaysAgo: 3,
    description: "Spotify is offering a UI/UX internship for creative minds. Help design the next generation of our music discovery and personalization features."
  },
  {
    jobTitle: "Backend Developer",
    company: "Microsoft",
    applicants: 35,
    experience: "Entry Level",
    jobType: "Full-Time",
    location: "Bangalore",
    package: "28 LPA",
    postedDaysAgo: 10,
    description: "Microsoft is looking for a Backend Developer to join their Azure team. Build high-performance microservices and cloud-native applications."
  },
  {
    jobTitle: "Data Analyst",
    company: "Netflix",
    applicants: 29,
    experience: "Entry Level",
    jobType: "Hybrid",
    location: "Los Gatos",
    package: "34 LPA",
    postedDaysAgo: 7,
    description: "Netflix is hiring a Data Analyst to work on audience engagement metrics and content performance. Use data to drive content strategy decisions."
  }
];
