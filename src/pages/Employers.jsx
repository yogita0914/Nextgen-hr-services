import { motion } from "motion/react";
import PageHero from "../components/PageHero";

function Employers() {
  return (
    <main>

      <PageHero
        title="Have a hiring requirement?"
        description="Share your requirement and let our recruitment team help you find the right talent."
      />


      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">


          {/* LEFT */}

          <div className="lg:sticky lg:top-28">

            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              FOR EMPLOYERS
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Tell us what you need.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Share your hiring requirement with our recruitment team
              and we'll help you find suitable candidates.
            </p>


            <div className="mt-8 space-y-3">

              {[
                "Quality-driven sourcing",
                "Pre-screened candidates",
                "Quick turnaround",
                "End-to-end hiring support",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm"
                >

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                    ✓
                  </span>

                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>


          {/* FORM */}

          <motion.form
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl sm:p-8"
          >

            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Hiring Requirement
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Fill in the details and our team will contact you.
            </p>


            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

              <input
                type="text"
                placeholder="Company Name"
              />

              <input
                type="text"
                placeholder="Contact Person"
              />

              <input
                type="email"
                placeholder="Email"
              />

              <input
                type="tel"
                placeholder="Phone"
              />

              <input
                type="text"
                placeholder="Requirement"
              />

              <input
                type="number"
                placeholder="No. of Positions"
              />

              <input
                type="text"
                placeholder="Experience"
              />

              <input
                type="text"
                placeholder="Location"
              />

              <input
                type="text"
                placeholder="Skills"
                className="sm:col-span-2"
              />

              <label className="sm:col-span-2">

                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Upload JD
                </span>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                />

              </label>

            </div>


            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200"
            >
              Submit Requirement →
            </button>

          </motion.form>

        </div>

      </section>

    </main>
  );
}

export default Employers;