import { motion } from "motion/react";
import PageHero from "../components/PageHero";

function Candidates() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================================
          HERO
      ===================================================== */}

      <PageHero
        title="Looking for your next opportunity?"
        description="Share your profile with us and discover roles that match your skills, experience and career goals."
      />


      {/* =====================================================
          CAREER SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        {/* Background Decoration */}

        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-indigo-100/50 blur-3xl" />


        <div className="relative mx-auto max-w-7xl">


          {/* =================================================
              INTRO
          ================================================= */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >

            <span className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.2em] text-blue-600 shadow-sm">
              START YOUR JOURNEY
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Your skills deserve the
              <span className="text-blue-600"> right opportunity.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              Tell us about yourself, upload your latest resume and
              let our recruitment team connect you with opportunities
              that match your career goals.
            </p>

          </motion.div>


          {/* =================================================
              MAIN CONTENT
          ================================================= */}

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5 lg:items-stretch">


            {/* =================================================
                LEFT - JOURNEY
            ================================================= */}

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2"
            >

              <div className="h-full rounded-3xl bg-slate-900 p-7 text-white shadow-xl sm:p-9">

                <span className="text-xs font-bold tracking-[0.2em] text-blue-400">
                  WHY SHARE YOUR PROFILE?
                </span>

                <h3 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
                  Take the next step in your career.
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  We connect talented professionals with organizations
                  looking for the skills and experience they bring.
                </p>


                {/* Journey Steps */}

                <div className="mt-8 space-y-6">

                  <JourneyStep
                    number="01"
                    title="Share Your Profile"
                    text="Tell us about your experience, skills and career interests."
                  />

                  <JourneyStep
                    number="02"
                    title="Discover Opportunities"
                    text="Our team looks for relevant positions based on your profile."
                  />

                  <JourneyStep
                    number="03"
                    title="Move Forward"
                    text="Get connected with organizations and opportunities that fit."
                  />

                </div>

              </div>

            </motion.div>


            {/* =================================================
                RIGHT - FORM
            ================================================= */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-3"
            >

              <form className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 transition-all duration-500 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-100/60 sm:p-8 lg:p-10">


                {/* Form Header */}

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
                      CANDIDATE PROFILE
                    </span>

                    <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                      Submit your resume
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      It only takes a few minutes to share your profile.
                    </p>

                  </div>


                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-2xl transition-all duration-300 hover:bg-blue-600 hover:text-white sm:flex">
                    📄
                  </div>

                </div>


                {/* =================================================
                    NAME
                ================================================= */}

                <div className="mt-8">

                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />

                </div>


                {/* =================================================
                    PHONE + EMAIL
                ================================================= */}

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Phone
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />

                  </div>


                  <div>

                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />

                  </div>

                </div>


                {/* =================================================
                    EXPERIENCE
                ================================================= */}

                <div className="mt-5">

                  <label
                    htmlFor="experience"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Experience
                  </label>

                  <input
                    id="experience"
                    name="experience"
                    type="text"
                    placeholder="e.g. Fresher, 2 Years, 5+ Years"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />

                </div>


                {/* =================================================
                    RESUME UPLOAD
                ================================================= */}

                <div className="mt-5">

                  <label
                    htmlFor="resume"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Upload Resume
                  </label>


                  <label
                    htmlFor="resume"
                    className="group flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-blue-400 hover:bg-blue-50/60 hover:shadow-md hover:shadow-blue-100"
                  >

                    {/* Upload Icon */}

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-200">
                      ↑
                    </div>


                    <div className="min-w-0">

                      <p className="truncate text-sm font-semibold text-slate-700 transition-colors duration-300 group-hover:text-blue-700">
                        Choose your resume
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        PDF, DOC or DOCX
                      </p>

                    </div>


                    <span className="ml-auto hidden rounded-lg bg-white px-3 py-2 text-xs font-semibold text-blue-600 shadow-sm sm:block">
                      Browse
                    </span>


                    <input
                      id="resume"
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                    />

                  </label>

                </div>


                {/* =================================================
                    BUTTON
                ================================================= */}

                <button
                  type="submit"
                  className="group mt-6 flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-300 active:translate-y-0"
                >

                  Submit Resume

                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>

                </button>


                <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                  Your profile will be considered for relevant opportunities
                  based on your skills and experience.
                </p>

              </form>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >

          <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
            YOUR CAREER. YOUR NEXT MOVE.
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Great opportunities begin
            <span className="text-blue-600"> with a conversation.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Keep your profile updated and let NextGen HR Services
            help you take the next step toward your career goals.
          </p>

        </motion.div>

      </section>

    </main>
  );
}


/* ===========================================================
   JOURNEY STEP
=========================================================== */

function JourneyStep({
  number,
  title,
  text,
}) {
  return (
    <motion.div
      whileHover={{ x: 6 }}
      transition={{ duration: 0.2 }}
      className="group flex gap-4"
    >

      {/* Number */}

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-xs font-bold text-blue-400 transition-all duration-300 group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:text-white">
        {number}
      </div>


      {/* Content */}

      <div>

        <h4 className="font-semibold text-white">
          {title}
        </h4>

        <p className="mt-1 text-sm leading-6 text-slate-400">
          {text}
        </p>

      </div>

    </motion.div>
  );
}


export default Candidates;