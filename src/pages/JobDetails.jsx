import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import PageHero from "../components/PageHero";

const jobs = {
  "java-developer": {
    title: "Java Developer",
    experience: "5–8 Years",
    location: "Bangalore",
    category: "IT",
    type: "Full Time",
    description:
      "We are looking for an experienced Java Developer to join our technology team. The ideal candidate should have strong experience in Java application development and modern backend technologies.",
    skills: ["Java", "Spring Boot", "REST APIs", "SQL", "Git"],
  },

  "react-js-developer": {
    title: "React JS Developer",
    experience: "3–6 Years",
    location: "Noida",
    category: "IT",
    type: "Full Time",
    description:
      "We are looking for a skilled React JS Developer who can build responsive and scalable web applications using modern frontend technologies.",
    skills: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Git"],
  },

  "full-stack-developer": {
    title: "Full Stack Developer",
    experience: "4–8 Years",
    location: "Gurgaon",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Full Stack Developer with strong frontend and backend development experience to build scalable business applications.",
    skills: [
      "React.js",
      "Node.js",
      "JavaScript",
      "REST APIs",
      "SQL",
      "Git",
    ],
  },

  "servicenow-developer": {
    title: "ServiceNow Developer",
    experience: "4–8 Years",
    location: "Hyderabad",
    category: "IT",
    type: "Full Time",
    description:
      "We are looking for an experienced ServiceNow Developer with strong platform knowledge and experience in ITSM and integrations.",
    skills: [
      "ServiceNow",
      "JavaScript",
      "ITSM",
      "REST APIs",
      "Integration",
    ],
  },

  "qa-automation-engineer": {
    title: "QA Automation Engineer",
    experience: "3–7 Years",
    location: "Pune",
    category: "IT",
    type: "Full Time",
    description:
      "Seeking an Automation Testing professional who can design and execute automated test cases for web and API-based applications.",
    skills: [
      "Selenium",
      "Java",
      "API Testing",
      "Rest Assured",
      "TestNG",
      "Git",
    ],
  },

  "manual-testing-engineer": {
    title: "Manual Testing Engineer",
    experience: "2–5 Years",
    location: "Chennai",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Manual Testing professional with strong understanding of software testing processes, test cases and defect management.",
    skills: [
      "Manual Testing",
      "Test Cases",
      "STLC",
      "JIRA",
      "Regression Testing",
    ],
  },

  "node-js-developer": {
    title: "Node.js Developer",
    experience: "3–6 Years",
    location: "Mumbai",
    category: "IT",
    type: "Full Time",
    description:
      "Join our technology team as a Node.js Developer and work on scalable backend services and APIs.",
    skills: [
      "Node.js",
      "Express.js",
      "JavaScript",
      "REST APIs",
      "MongoDB",
      "Git",
    ],
  },

  "devops-engineer": {
    title: "DevOps Engineer",
    experience: "4–8 Years",
    location: "Bangalore",
    category: "IT",
    type: "Full Time",
    description:
      "Seeking a DevOps Engineer to manage deployment pipelines, cloud infrastructure and automation processes.",
    skills: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "CI/CD",
      "Linux",
    ],
  },

  "aws-cloud-engineer": {
    title: "AWS Cloud Engineer",
    experience: "3–7 Years",
    location: "Hyderabad",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Cloud Engineer with strong AWS knowledge and experience managing cloud infrastructure and deployments.",
    skills: [
      "AWS",
      "EC2",
      "S3",
      "IAM",
      "CloudFormation",
      "Linux",
    ],
  },

  "data-analyst": {
    title: "Data Analyst",
    experience: "2–5 Years",
    location: "Noida",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Data Analyst who can transform business data into meaningful insights and reports.",
    skills: [
      "SQL",
      "Excel",
      "Power BI",
      "Data Analysis",
      "Reporting",
    ],
  },

  "business-analyst": {
    title: "Business Analyst",
    experience: "3–6 Years",
    location: "Gurgaon",
    category: "Professional Services",
    type: "Full Time",
    description:
      "Seeking a Business Analyst who can understand business requirements and translate them into effective business solutions.",
    skills: [
      "Business Analysis",
      "Requirement Gathering",
      "BRD",
      "FRD",
      "Stakeholder Management",
    ],
  },

  "ui-ux-designer": {
    title: "UI/UX Designer",
    experience: "2–5 Years",
    location: "Pune",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a creative UI/UX Designer to create intuitive, modern and user-friendly digital experiences.",
    skills: [
      "Figma",
      "UI Design",
      "UX Design",
      "Wireframing",
      "Prototyping",
    ],
  },

  "python-developer": {
    title: "Python Developer",
    experience: "3–6 Years",
    location: "Bangalore",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Python Developer with experience in backend development, APIs and modern Python frameworks.",
    skills: [
      "Python",
      "Django",
      "Flask",
      "REST APIs",
      "SQL",
      "Git",
    ],
  },

  "dot-net-developer": {
    title: ".NET Developer",
    experience: "3–7 Years",
    location: "Noida",
    category: "IT",
    type: "Full Time",
    description:
      "Seeking a .NET Developer to build and maintain scalable enterprise applications.",
    skills: [
      "C#",
      ".NET",
      "ASP.NET",
      "Web API",
      "SQL Server",
      "Git",
    ],
  },

  "software-developer": {
    title: "Software Developer",
    experience: "2–6 Years",
    location: "Delhi NCR",
    category: "IT",
    type: "Full Time",
    description:
      "Join our client's technology team as a Software Developer and work on scalable business applications.",
    skills: [
      "Java",
      "Python",
      "JavaScript",
      "REST APIs",
      "SQL",
      "Git",
    ],
  },

  "frontend-developer": {
    title: "Frontend Developer",
    experience: "2–5 Years",
    location: "Remote",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Frontend Developer with strong knowledge of modern web technologies and responsive design.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Git",
    ],
  },

  "sales-executive": {
    title: "Sales Executive",
    experience: "1–4 Years",
    location: "Delhi NCR",
    category: "Non-IT",
    type: "Full Time",
    description:
      "Opportunity for a motivated sales professional with strong communication and customer relationship skills.",
    skills: [
      "Sales",
      "Communication",
      "Lead Generation",
      "Customer Handling",
      "Negotiation",
    ],
  },

  "hr-executive": {
    title: "HR Executive",
    experience: "1–4 Years",
    location: "Noida",
    category: "Non-IT",
    type: "Full Time",
    description:
      "Looking for an HR professional to support recruitment, employee coordination and HR operations.",
    skills: [
      "Recruitment",
      "HR Operations",
      "Employee Relations",
      "Communication",
      "MS Excel",
    ],
  },

  "recruitment-specialist": {
    title: "Recruitment Specialist",
    experience: "2–5 Years",
    location: "Gurgaon",
    category: "HR",
    type: "Full Time",
    description:
      "Seeking a recruitment professional with experience in sourcing, screening, interviewing and candidate management.",
    skills: [
      "Recruitment",
      "Sourcing",
      "Screening",
      "Interviewing",
      "Candidate Management",
    ],
  },

  "technical-recruiter": {
    title: "Technical Recruiter",
    experience: "2–6 Years",
    location: "Noida",
    category: "HR",
    type: "Full Time",
    description:
      "Looking for a Technical Recruiter with experience in IT hiring, candidate sourcing and end-to-end recruitment.",
    skills: [
      "IT Recruitment",
      "Technical Screening",
      "Sourcing",
      "Naukri",
      "LinkedIn",
      "Candidate Management",
    ],
  },
};

function JobDetails() {
  const { id } = useParams();

  const job = jobs[id];

  /* JOB NOT FOUND */

  if (!job) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">

        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
            🔍
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Job Not Found
          </h1>

          <p className="mt-3 text-sm text-slate-600">
            The position you're looking for may no longer be available.
          </p>

          <Link
            to="/jobs"
            className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            ← Back to Jobs
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="bg-white">

      {/* HERO */}

      <PageHero
        title={job.title}
        description={`${job.experience} • ${job.location} • ${job.category}`}
      />

      {/* DETAILS */}

      <section className="bg-slate-50 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">

        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[1fr_350px]">

          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >

            {/* JOB INFO */}

            <div className="flex flex-wrap gap-2">

              <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">
                💼 {job.category}
              </span>

              <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                ⏱ {job.experience}
              </span>

              <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                📍 {job.location}
              </span>

              <span className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-600">
                {job.type}
              </span>

            </div>

            {/* ABOUT */}

            <h2 className="mt-9 text-2xl font-bold text-slate-900">
              About the Role
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {job.description}
            </p>

            {/* RESPONSIBILITIES */}

            <h3 className="mt-10 text-xl font-bold text-slate-900">
              What You'll Do
            </h3>

            <div className="mt-5 space-y-3">

              {[
                "Work closely with the team to understand project requirements.",
                "Develop and deliver high-quality solutions.",
                "Collaborate with internal teams and stakeholders.",
                "Follow industry best practices and quality standards.",
              ].map((item) => (

                <div
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-slate-600"
                >

                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">
                    ✓
                  </span>

                  <span>{item}</span>

                </div>

              ))}

            </div>

            {/* SKILLS */}

            <h3 className="mt-10 text-xl font-bold text-slate-900">
              Required Skills
            </h3>

            <div className="mt-5 flex flex-wrap gap-2">

              {job.skills.map((skill) => (

                <span
                  key={skill}
                  className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600 transition hover:border-blue-300 hover:bg-blue-600 hover:text-white"
                >
                  {skill}
                </span>

              ))}

            </div>

          </motion.div>

          {/* RIGHT APPLY CARD */}

          <motion.aside
            initial={{
              opacity: 0,
              x: 25,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.1,
            }}
            className="h-fit lg:sticky lg:top-28"
          >

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">

              {/* TOP */}

              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white sm:p-7">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-xl backdrop-blur">
                  🚀
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
                  INTERESTED?
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Apply for this role
                </h3>

                <p className="mt-3 text-sm leading-6 text-blue-100">
                  Take the next step in your career and share your profile
                  with our recruitment team.
                </p>

              </div>

              {/* CARD BODY */}

              <div className="p-6 sm:p-7">

                <div className="space-y-4">

                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">

                    <span className="text-sm text-slate-500">
                      Experience
                    </span>

                    <span className="text-sm font-semibold text-slate-900">
                      {job.experience}
                    </span>

                  </div>

                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">

                    <span className="text-sm text-slate-500">
                      Location
                    </span>

                    <span className="text-sm font-semibold text-slate-900">
                      {job.location}
                    </span>

                  </div>

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-slate-500">
                      Job Type
                    </span>

                    <span className="text-sm font-semibold text-slate-900">
                      {job.type}
                    </span>

                  </div>

                </div>

                <Link
                  to="/candidates"
                  className="mt-7 flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-100 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
                >
                  Apply Now →
                </Link>

                <Link
                  to="/jobs"
                  className="mt-3 flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                >
                  ← View All Jobs
                </Link>

              </div>

            </div>

          </motion.aside>

        </div>

      </section>

    </main>
  );
}

export default JobDetails;