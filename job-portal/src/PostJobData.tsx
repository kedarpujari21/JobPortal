// PostJob.tsx or Data.tsx

export const fields = [
  {
    label: "Job Title",
    placeholder: "Enter Job Title",
    options: [
      "Designer",
      "Developer",
      "Product Manager",
      "Marketing Specialist",
      "Data Analyst",
      "Sales Executive",
      "Content Writer",
      "Customer Support"
    ],
  },
  {
    label: "Company",
    placeholder: "Enter Company Name",
    options: [
      "TCS",
      "Infosys",
      "Wipro",
      "HCL",
      "Tech Mahindra",
      "Accenture",
      "Cognizant",
      "Zoho",
      "L&T Infotech"
    ],
  },
  {
    label: "Experience",
    placeholder: "Enter Experience Level",
    options: [
      "Entry Level",
      "Intermediate",
      "Expert"
    ],
  },
  {
    label: "Job Type",
    placeholder: "Enter Job Type",
    options: [
      "Full Time",
      "Part Time",
      "Contract",
      "Freelance",
      "Internship"
    ],
  },
  {
    label: "Location",
    placeholder: "Enter Job Location",
    options: [
      "Mumbai",
      "Bangalore",
      "Hyderabad",
      "Pune",
      "Chennai",
      "Delhi",
      "Kolkata",
      "Ahmedabad",
      "Noida"
    ],
  },
  {
    label: "Salary",
    placeholder: "Enter Salary",
    options: [
      "3 LPA",
      "5 LPA",
      "8 LPA",
      "10 LPA",
      "15 LPA",
      "20 LPA",
      "25 LPA",
      "30 LPA"
    ],
  }
];

export const content = `
<h4>About The Job</h4>
<p>Write description here...</p>
<h4>Responsibilities</h4>
<ul>
  <li>Add responsibilities here...</li>
</ul>
<h4>Qualifications and Skill Sets</h4>
<ul>
  <li>Add required qualification and skill set here...</li>
</ul>
`;
