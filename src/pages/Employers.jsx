import { motion } from "motion/react";
import PageHero from "../components/PageHero";

function Employers() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================================
          PAGE HERO
      ===================================================== */}

      <PageHero
        title="Have a hiring requirement?"
        description="Share your requirement and let our recruitment team help you find the right talent."
      />


      {/* =====================================================
          EMPLOYER SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        {/* Background Decorations */}

        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />


        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">


          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            className="flex flex-col justify-center"
          >

            {/* Eyebrow */}

            <span className="inline-flex w-fit rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-600 transition-all duration-300 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-700">
              FOR EMPLOYERS
            </span>


            {/* Heading */}

            <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">

              Tell us what{" "}

              <span className="text-blue-600">
                you need.
              </span>

            </h2>


            {/* Description */}

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Share your hiring requirement with our recruitment team
              and we'll help you connect with suitable candidates who
              match your business needs.
            </p>


            {/* =================================================
                BENEFITS
            ================================================= */}

            <div className="mt-8 space-y-4">

              <Benefit
                icon="🎯"
                title="Right Talent"
                text="Find professionals aligned with your role requirements."
              />

              <Benefit
                icon="⚡"
                title="Faster Hiring"
                text="Get recruitment support for urgent and ongoing requirements."
              />

              <Benefit
                icon="🤝"
                title="Dedicated Support"
                text="Work with a recruitment team focused on your hiring goals."
              />

            </div>


            {/* =================================================
                INFO NOTE
            ================================================= */}

            <div className="group mt-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-50/60 hover:shadow-lg hover:shadow-blue-100">

              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                ✓
              </div>

              <p className="text-sm leading-6 text-slate-500 transition-colors duration-300 group-hover:text-slate-700">
                Tell us about your requirement and our team will get
                in touch with you.
              </p>

            </div>

          </motion.div>


          {/* =================================================
              FORM
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
          >

            <form
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 transition-all duration-500 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-100/60 sm:p-8 lg:p-10"
            >

              {/* =================================================
                  FORM HEADER
              ================================================= */}

              <div className="mb-8 flex items-start justify-between gap-4">

                <div>

                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                    HIRING FORM
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                    Share your requirement
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Fill in the details below and our team will contact you.
                  </p>

                </div>


                {/* Icon */}

                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-xl transition-all duration-300 group-hover:bg-blue-600 group-hover:shadow-lg group-hover:shadow-blue-200 sm:flex">
                  💼
                </div>

              </div>


              {/* =================================================
                  COMPANY NAME
              ================================================= */}

              <div className="mb-5">

                <label
                  htmlFor="companyName"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Company Name
                </label>

                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  placeholder="Enter company name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

              </div>


              {/* =================================================
                  NAME
              ================================================= */}

              <div className="mb-5">

                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

              </div>


              {/* =================================================
                  EMAIL + PHONE
              ================================================= */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Email */}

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
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />

                </div>


                {/* Phone */}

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

              </div>


              {/* =================================================
                  REQUIREMENT
              ================================================= */}

              <div className="mt-5">

                <label
                  htmlFor="requirement"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Requirement
                </label>

                <textarea
                  id="requirement"
                  name="requirement"
                  rows="5"
                  placeholder="Tell us about your hiring requirement..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

              </div>


              {/* =================================================
                  SUBMIT BUTTON
              ================================================= */}

              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-300 active:translate-y-0"
              >

                Submit Requirement

                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>

              </button>


              {/* Privacy Note */}

              <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                By submitting this form, you agree to be contacted by
                NextGen HR Services regarding your requirement.
              </p>

            </form>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">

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
          transition={{
            duration: 0.6,
          }}
          className="mx-auto max-w-4xl text-center"
        >

          <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
            BUILD YOUR TEAM
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Great teams start with the right people.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Let NextGen HR Services help you discover professionals
            who can contribute to your organization's growth.
          </p>

        </motion.div>

      </section>

    </main>
  );
}


/* ===========================================================
   BENEFIT COMPONENT
=========================================================== */

function Benefit({
  icon,
  title,
  text,
}) {
  return (
    <motion.div
      whileHover={{
        x: 6,
        y: -2,
      }}
      transition={{
        duration: 0.2,
      }}
      className="group flex cursor-default items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-400 hover:bg-blue-50/60 hover:shadow-lg hover:shadow-blue-100"
    >

      {/* Icon */}

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-200">
        {icon}
      </div>


      {/* Content */}

      <div>

        <h3 className="font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-700">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-6 text-slate-500 transition-colors duration-300 group-hover:text-slate-600">
          {text}
        </p>

      </div>

    </motion.div>
  );
}


export default Employers;