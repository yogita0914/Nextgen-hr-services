import { motion } from "motion/react";
import { Link } from "react-router-dom";

const jobs = [
  {
    id: 1,
    title: "Java Developer",
    experience: "5–8 Years",
    location: "Bangalore",
    category: "IT",
  },
  {
    id: 2,
    title: "ServiceNow Developer",
    experience: "4–8 Years",
    location: "Hyderabad",
    category: "IT",
  },
];

function OpenPositions() {
  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

      <div className="mx-auto max-w-5xl">

        {/* Heading */}

        <div className="text-center">

          <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
            CAREER OPPORTUNITIES
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Open Positions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Explore current opportunities and take the next step
            in your career.
          </p>

        </div>


        {/* Jobs */}

        <div className="mt-10 space-y-4">

          {jobs.map((job, index) => (

            <motion.div
              key={job.id}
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
                delay: index * 0.1,
              }}
              className="group flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-xl transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  💼
                </div>

                <div>

                  <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                    {job.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-500">

                    <span>
                      {job.experience}
                    </span>

                    <span>•</span>

                    <span>
                      {job.location}
                    </span>

                    <span>•</span>

                    <span>
                      {job.category}
                    </span>

                  </div>

                </div>

              </div>


              <Link
                to={`/jobs/${job.id}`}
                className="group/btn inline-flex w-full items-center justify-center rounded-xl border border-blue-200 px-5 py-3 text-sm font-semibold text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white sm:w-auto"
              >
                View Job

                <span className="ml-2 transition-transform group-hover/btn:translate-x-1">
                  →
                </span>

              </Link>

            </motion.div>

          ))}

        </div>


        <div className="mt-8 text-center">

          <Link
            to="/jobs"
            className="text-sm font-bold text-blue-600 transition-colors hover:text-blue-800"
          >
            View All Openings →
          </Link>

        </div>

      </div>

    </section>
  );
}

export default OpenPositions;