import { motion } from "motion/react";
import PageHero from "../components/PageHero";

function Candidates() {
  return (
    <main>

      <PageHero
        title="Looking for your next opportunity?"
        description="Share your profile with us and discover roles that match your skills and career goals."
      />


      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">


          {/* TOP INTRO */}

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              FOR CANDIDATES
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Let opportunities find you.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Submit your profile and resume. Our recruitment team
              will consider you for relevant opportunities.
            </p>

          </div>


          {/* FORM */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mt-10 max-w-4xl rounded-3xl bg-slate-50 p-5 sm:p-8 lg:p-10"
          >

            <form>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Name
                  </label>

                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Your full name"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Mobile
                  </label>

                  <input
                    type="tel"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Mobile number"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email
                  </label>

                  <input
                    type="email"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Email address"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Current Location
                  </label>

                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Current location"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Total Experience
                  </label>

                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="e.g. 4 Years"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Skills
                  </label>

                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Your key skills"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Current CTC
                  </label>

                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Current CTC"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Expected CTC
                  </label>

                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Expected CTC"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Notice Period
                  </label>

                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Notice period"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Preferred Location
                  </label>

                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Preferred location"
                  />
                </div>

              </div>


              {/* RESUME */}

              <div className="mt-5 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-5 text-center">

                <p className="font-semibold text-slate-700">
                  Upload Resume
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  PDF, DOC or DOCX
                </p>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="mt-4 block w-full text-sm text-slate-500"
                />

              </div>


              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200"
              >
                Submit Resume →
              </button>

            </form>

          </motion.div>

        </div>

      </section>

    </main>
  );
}

export default Candidates;