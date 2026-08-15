import { motion } from "motion/react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-100/70 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />


      {/* =====================================================
          CTA CARD
      ===================================================== */}

      <div className="relative mx-auto w-full max-w-7xl">

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-6 py-12 shadow-xl shadow-blue-100/50 sm:px-10 sm:py-14 lg:px-16 lg:py-16"
        >

          {/* Decorative Circle */}

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-blue-100/60" />

          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full border-[40px] border-indigo-100/60" />


          <div className="relative mx-auto max-w-4xl text-center">

            {/* Eyebrow */}

            <span className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-600 shadow-sm">
              LET'S CONNECT
            </span>


            {/* Heading */}

            <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Ready to find the right
              <span className="text-blue-600"> talent?</span>
            </h2>


            {/* Description */}

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Whether you are looking to hire exceptional professionals
              or searching for your next career opportunity, NextGen HR
              Services is here to help.
            </p>


            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

              {/* Employer */}

              <Link
                to="/employers"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
              >
                Hire Talent
                <span className="ml-2">
                  →
                </span>
              </Link>


              {/* Candidate */}

              <Link
                to="/candidates"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600 hover:shadow-lg"
              >
                Find a Job
                <span className="ml-2">
                  →
                </span>
              </Link>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default CTA;