import { motion } from "motion/react";
import { Link } from "react-router-dom";

/* =====================================================
   OPEN POSITIONS
===================================================== */

const openPositions = [
  {
    title: "Java Developer",
    experience: "5–8 Years",
    location: "Bangalore",
    category: "IT",
  },
  {
    title: "React JS Developer",
    experience: "3–6 Years",
    location: "Noida",
    category: "IT",
  },
  {
    title: "Full Stack Developer",
    experience: "4–8 Years",
    location: "Gurgaon",
    category: "IT",
  },
  {
    title: "ServiceNow Developer",
    experience: "4–8 Years",
    location: "Hyderabad",
    category: "IT",
  },
  {
    title: "QA Automation Engineer",
    experience: "3–7 Years",
    location: "Pune",
    category: "IT",
  },
  {
    title: "Manual Testing Engineer",
    experience: "2–5 Years",
    location: "Chennai",
    category: "IT",
  },
  {
    title: "Node.js Developer",
    experience: "3–6 Years",
    location: "Mumbai",
    category: "IT",
  },
  {
    title: "DevOps Engineer",
    experience: "4–8 Years",
    location: "Bangalore",
    category: "IT",
  },
  {
    title: "AWS Cloud Engineer",
    experience: "3–7 Years",
    location: "Hyderabad",
    category: "IT",
  },
  {
    title: "Data Analyst",
    experience: "2–5 Years",
    location: "Noida",
    category: "IT",
  },
  {
    title: "Business Analyst",
    experience: "3–6 Years",
    location: "Gurgaon",
    category: "Professional Services",
  },
  {
    title: "UI/UX Designer",
    experience: "2–5 Years",
    location: "Pune",
    category: "IT",
  },
];

/* =====================================================
   SERVICES
===================================================== */

const services = [
  "IT Recruitment",
  "Non-IT Recruitment",
  "Permanent Staffing",
  "Contract Staffing",
  "Executive Search",
  "Bulk Hiring",
  "RPO Services",
];

/* =====================================================
   WHY CHOOSE US
===================================================== */

const reasons = [
  "Quality-driven sourcing",
  "Quick turnaround",
  "Pre-screened candidates",
  "Industry-focused recruiters",
  "Pan-India talent network",
  "End-to-end hiring support",
];

/* =====================================================
   EXPERTISE
===================================================== */

const expertise = [
  "Technology",
  "Banking & Financial Services",
  "Healthcare",
  "Engineering",
  "Telecom",
  "Professional Services",
];

/* =====================================================
   HOME
===================================================== */

function Home() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-200 via-white to-indigo-200 px-4 py-16 text-slate-900 sm:px-6 md:py-24 lg:px-8 lg:py-32">

        {/* Background Glow */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-300/40 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-indigo-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            {/* Badge */}

            <span className="inline-flex rounded-full border border-blue-200 bg-blue-100 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700 shadow-sm sm:text-xs">
              NextGen HR Services
            </span>

            {/* Heading */}

            <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl xl:text-7xl">

              Connecting the

              <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
                Right Talent
              </span>

              with the

              <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
                Right Opportunities
              </span>

            </h1>

            {/* Description */}

            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-base lg:text-lg lg:leading-8">
              We provide end-to-end recruitment and talent acquisition
              solutions for businesses across technology and other
              professional domains.
            </p>

            {/* Buttons */}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                to="/employers"
                className="rounded-xl bg-blue-600 px-6 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
              >
                Hire Talent →
              </Link>

              <Link
                to="/candidates"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-center text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              >
                Find Your Opportunity
              </Link>

            </div>

          </motion.div>


          {/* ================= RIGHT HERO CARD ================= */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="mx-auto w-full max-w-lg"
          >

            <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/85 p-5 shadow-2xl shadow-blue-200/50 backdrop-blur-xl sm:p-7">

              {/* Card Glow */}

              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-200/60 blur-3xl" />

              <div className="relative flex items-center justify-between gap-4">

                <div>

                  <p className="text-xs font-medium text-slate-500">
                    Our Talent Network
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                    Growing Together
                  </h3>

                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-xl text-white shadow-lg shadow-blue-200">
                  ✦
                </div>

              </div>


              {/* Talent Categories */}

              <div className="relative mt-7 space-y-3">

                {[
                  "IT Recruitment",
                  "Executive Search",
                  "Bulk Hiring",
                  "RPO Services",
                ].map((item, index) => (

                  <motion.div
                    key={item}
                    initial={{
                      opacity: 0,
                      x: 20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: 0.4 + index * 0.1,
                    }}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50 hover:shadow-sm"
                  >

                    <span className="text-sm font-semibold text-slate-700">
                      {item}
                    </span>

                    <span className="font-bold text-blue-600">
                      →
                    </span>

                  </motion.div>

                ))}

              </div>


              {/* Bottom Highlight */}

              <div className="relative mt-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-100 to-indigo-100 p-4">

                <p className="text-xs text-slate-500">
                  Building teams that create
                </p>

                <p className="mt-1 font-bold text-blue-600">
                  Real Business Impact.
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =================================================
          SERVICES
      ================================================= */}

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              OUR SERVICES
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Recruitment solutions built around your needs
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Flexible hiring solutions designed to help organizations
              find, attract and retain the right talent.
            </p>

          </div>


          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {services.map((service, index) => (

              <motion.div
                key={service}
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
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                whileHover={{
                  y: -6,
                }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl"
              >

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="mt-5 font-bold text-slate-900 transition group-hover:text-blue-600">
                  {service}
                </h3>

                <div className="mt-4 h-1 w-8 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-16" />

              </motion.div>

            ))}

          </div>


          <div className="mt-10 flex justify-center">

            <Link
              to="/services"
              className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              Explore All Services →
            </Link>

          </div>

        </div>

      </section>


      {/* =================================================
          WHY CHOOSE US
      ================================================= */}

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
                WHY CHOOSE NEXTGEN HR SERVICES?
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
                Recruitment that works for your business.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                We combine recruitment expertise, industry understanding
                and a growing talent network to make hiring simpler,
                faster and more effective.
              </p>

              <Link
                to="/about"
                className="mt-7 inline-flex rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600"
              >
                Know More About Us →
              </Link>

            </div>


            <div className="grid gap-4 sm:grid-cols-2">

              {reasons.map((reason, index) => (

                <motion.div
                  key={reason}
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
                  transition={{
                    delay: index * 0.06,
                  }}
                  whileHover={{
                    y: -5,
                  }}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-lg"
                >

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-600">
                    ✓
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-slate-900 sm:text-base">
                    {reason}
                  </h3>

                </motion.div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          OPEN POSITIONS
      ================================================= */}

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 sm:mb-12">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              CAREER OPPORTUNITIES
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
              Open Positions
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Explore our latest opportunities and take the next
              step towards your career goals.
            </p>

          </div>


          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {openPositions.slice(0, 6).map((job, index) => (

              <motion.div
                key={job.title}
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
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                whileHover={{
                  y: -7,
                }}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl sm:p-6"
              >

                <div className="flex items-start justify-between gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl transition-all duration-300 group-hover:bg-blue-600">
                    💼
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-600 sm:text-xs">
                    Full Time
                  </span>

                </div>


                <h3 className="mt-6 text-lg font-bold text-slate-900 transition group-hover:text-blue-600 sm:text-xl">
                  {job.title}
                </h3>


                <div className="mt-4 space-y-2 text-sm text-slate-600">

                  <p>
                    ⏱️ {job.experience}
                  </p>

                  <p>
                    📍 {job.location}
                  </p>

                  <p>
                    🏢 {job.category}
                  </p>

                </div>


                <Link
                  to="/candidates"
                  className="mt-6 flex w-full justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  Apply Now →
                </Link>

              </motion.div>

            ))}

          </div>


          {openPositions.length > 6 && (

            <div className="mt-10 flex justify-center">

              <Link
                to="/jobs"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:from-blue-700 hover:to-indigo-700"
              >

                View More Positions

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>

              </Link>

            </div>

          )}

        </div>

      </section>


      {/* =================================================
          OUR EXPERTISE
      ================================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-100 via-white to-indigo-100 px-4 py-16 text-slate-900 sm:px-6 lg:px-8 lg:py-24">

        <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              OUR EXPERTISE
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">

              Industry knowledge.

              <span className="block text-blue-600">
                Talent expertise.
              </span>

            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Our recruiters understand talent requirements across
              multiple industries and professional domains.
            </p>

          </div>


          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {expertise.map((item, index) => (

              <motion.div
                key={item}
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
                transition={{
                  delay: index * 0.05,
                }}
                whileHover={{
                  y: -5,
                }}
                className="group rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-xl"
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    →
                  </div>

                  <h3 className="text-sm font-semibold text-slate-800 sm:text-base">
                    {item}
                  </h3>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* =================================================
          FINAL CTA
      ================================================= */}

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">

          {/* EMPLOYERS */}

          <motion.div
            whileHover={{
              y: -5,
            }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-500 p-7 text-white shadow-xl shadow-blue-100 sm:p-10"
          >

            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

            <div className="relative">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
                FOR EMPLOYERS
              </p>

              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                Have a hiring requirement?
              </h2>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                Tell us what you're looking for and our recruitment
                team will help you find the right talent.
              </p>

              <Link
                to="/employers"
                className="mt-7 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-600 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100"
              >
                Hire Talent →
              </Link>

            </div>

          </motion.div>


          {/* CANDIDATES */}

          <motion.div
            whileHover={{
              y: -5,
            }}
            className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl sm:p-10"
          >

            <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-200/40 blur-3xl" />

            <div className="relative">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                FOR CANDIDATES
              </p>

              <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                Looking for your next opportunity?
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                Submit your profile and resume to discover opportunities
                that match your skills and career goals.
              </p>

              <Link
                to="/candidates"
                className="mt-7 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600"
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

export default Home;
