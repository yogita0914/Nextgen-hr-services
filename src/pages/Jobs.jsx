import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const jobs = [
  {
    id: "java-developer",
    title: "Java Developer",
    experience: "5–8 Years",
    location: "Bangalore",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for an experienced Java Developer with strong knowledge of Java, Spring Boot, REST APIs and database technologies.",
  },
  {
    id: "react-js-developer",
    title: "React JS Developer",
    experience: "3–6 Years",
    location: "Noida",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a skilled React JS Developer with experience in modern frontend development, JavaScript and responsive UI.",
  },
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    experience: "4–8 Years",
    location: "Gurgaon",
    category: "IT",
    type: "Full Time",
    description:
      "Join a technology team as a Full Stack Developer with expertise in frontend, backend APIs and database technologies.",
  },
  {
    id: "servicenow-developer",
    title: "ServiceNow Developer",
    experience: "4–8 Years",
    location: "Hyderabad",
    category: "IT",
    type: "Full Time",
    description:
      "Opportunity for an experienced ServiceNow professional with strong platform development and implementation expertise.",
  },
  {
    id: "qa-automation-engineer",
    title: "QA Automation Engineer",
    experience: "3–7 Years",
    location: "Pune",
    category: "IT",
    type: "Full Time",
    description:
      "Seeking an automation testing professional with experience in Selenium, Java, API testing and automation frameworks.",
  },
  {
    id: "manual-testing-engineer",
    title: "Manual Testing Engineer",
    experience: "2–5 Years",
    location: "Chennai",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Manual Testing professional with strong knowledge of test cases, defect management and software testing processes.",
  },
  {
    id: "node-js-developer",
    title: "Node.js Developer",
    experience: "3–6 Years",
    location: "Mumbai",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Node.js Developer with experience in backend development, REST APIs, Express.js and database technologies.",
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    experience: "4–8 Years",
    location: "Bangalore",
    category: "IT",
    type: "Full Time",
    description:
      "Seeking a DevOps Engineer with experience in CI/CD, cloud platforms, containers and automation tools.",
  },
  {
    id: "aws-cloud-engineer",
    title: "AWS Cloud Engineer",
    experience: "3–7 Years",
    location: "Hyderabad",
    category: "IT",
    type: "Full Time",
    description:
      "Opportunity for a Cloud Engineer with strong AWS knowledge and experience in cloud infrastructure and deployment.",
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    experience: "2–5 Years",
    location: "Noida",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Data Analyst with strong analytical skills and experience with SQL, Excel, dashboards and reporting.",
  },
  {
    id: "business-analyst",
    title: "Business Analyst",
    experience: "3–6 Years",
    location: "Gurgaon",
    category: "Professional Services",
    type: "Full Time",
    description:
      "Seeking a Business Analyst who can understand business requirements and translate them into effective solutions.",
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    experience: "2–5 Years",
    location: "Pune",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a creative UI/UX Designer with experience in user research, wireframes, prototypes and modern design systems.",
  },
  {
    id: "python-developer",
    title: "Python Developer",
    experience: "3–6 Years",
    location: "Bangalore",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Python Developer with experience in application development, APIs, frameworks and database technologies.",
  },
  {
    id: "dot-net-developer",
    title: ".NET Developer",
    experience: "3–7 Years",
    location: "Noida",
    category: "IT",
    type: "Full Time",
    description:
      "Seeking a .NET Developer with experience in C#, ASP.NET, Web APIs and enterprise application development.",
  },
  {
    id: "software-developer",
    title: "Software Developer",
    experience: "2–6 Years",
    location: "Delhi NCR",
    category: "IT",
    type: "Full Time",
    description:
      "Join our client technology team as a Software Developer and work on scalable business applications.",
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    experience: "2–5 Years",
    location: "Remote",
    category: "IT",
    type: "Full Time",
    description:
      "Looking for a Frontend Developer with strong knowledge of HTML, CSS, JavaScript and modern frontend frameworks.",
  },
  {
    id: "sales-executive",
    title: "Sales Executive",
    experience: "1–4 Years",
    location: "Delhi NCR",
    category: "Non-IT",
    type: "Full Time",
    description:
      "Opportunity for a motivated sales professional with strong communication and customer relationship skills.",
  },
  {
    id: "hr-executive",
    title: "HR Executive",
    experience: "1–4 Years",
    location: "Noida",
    category: "Non-IT",
    type: "Full Time",
    description:
      "Looking for an HR professional to support recruitment, employee coordination and HR operations.",
  },
  {
    id: "recruitment-specialist",
    title: "Recruitment Specialist",
    experience: "2–5 Years",
    location: "Gurgaon",
    category: "HR",
    type: "Full Time",
    description:
      "Seeking a recruitment professional with experience in sourcing, screening, interviewing and candidate management.",
  },
  {
    id: "technical-recruiter",
    title: "Technical Recruiter",
    experience: "2–6 Years",
    location: "Noida",
    category: "HR",
    type: "Full Time",
    description:
      "Looking for a Technical Recruiter with experience in IT hiring, candidate sourcing and end-to-end recruitment.",
  },
];

function Jobs() {
  return (
    <main className="bg-white">

      <PageHero
        title="Explore your next career opportunity."
        description="Discover open positions and find opportunities that match your skills and experience."
      />

      {/* JOBS SECTION */}

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          {/* HEADER */}

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              CURRENT OPENINGS
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Find the right opportunity
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Explore our latest job openings and take the next step
              towards your career goals.
            </p>

          </div>

          {/* JOB COUNT */}

          <div className="mt-10 flex justify-center">

            <div className="rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm">

              <span className="text-blue-600">
                {jobs.length}+
              </span>{" "}
              Open Positions

            </div>

          </div>

          {/* JOB CARDS */}

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {jobs.map((job, index) => (

              <motion.article
                key={job.id}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-50px",
                }}
                transition={{
                  duration: 0.4,
                  delay: (index % 6) * 0.05,
                }}
                whileHover={{
                  y: -7,
                }}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl sm:p-6"
              >

                {/* TOP */}

                <div className="flex items-start justify-between gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl transition-all duration-300 group-hover:bg-blue-600">
                    <span className="transition-transform duration-300 group-hover:scale-110">
                      💼
                    </span>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-600 sm:text-xs">
                    {job.type}
                  </span>

                </div>

                {/* TITLE */}

                <h2 className="mt-6 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600 sm:text-xl">
                  {job.title}
                </h2>

                {/* DETAILS */}

                <div className="mt-4 flex flex-wrap gap-2">

                  <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    {job.experience}
                  </span>

                  <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    📍 {job.location}
                  </span>

                  <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600">
                    {job.category}
                  </span>

                </div>

                {/* DESCRIPTION */}

                <p className="mt-5 flex-1 text-sm leading-6 text-slate-600">
                  {job.description}
                </p>

                {/* BUTTON */}

                <Link
                  to={`/jobs/${job.id}`}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-100"
                >
                  View Job Details
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

              </motion.article>

            ))}

          </div>

          {/* CANDIDATE CTA */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-7 text-white shadow-xl sm:p-10"
          >

            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
                  CAN'T FIND THE RIGHT ROLE?
                </p>

                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Let opportunities find you.
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
                  Submit your profile and resume. Our recruitment team
                  will consider you for relevant future opportunities.
                </p>

              </div>

              <Link
                to="/candidates"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-600 transition-all hover:-translate-y-1 hover:bg-slate-100"
              >
                Submit Your Resume →
              </Link>

            </div>

          </motion.div>

        </div>

      </section>

    </main>
  );
}

export default Jobs;