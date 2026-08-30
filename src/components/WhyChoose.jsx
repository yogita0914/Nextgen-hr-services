import { motion } from "motion/react";

const reasons = [
  "Quality-driven sourcing",
  "Quick turnaround",
  "Pre-screened candidates",
  "Industry-focused recruiters",
  "Pan-India talent network",
  "End-to-end hiring support",
];

function WhyChoose() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
            WHY CHOOSE US
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Why Choose Next Gen HR Services?
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-slate-600">
            We combine focused recruitment expertise, responsive
            communication and a strong talent network to help businesses
            hire with confidence.
          </p>


          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

            {reasons.map((reason, index) => (

              <motion.div
                key={reason}
                initial={{
                  opacity: 0,
                  x: -10,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50"
              >

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-600 transition-all group-hover:bg-blue-600 group-hover:text-white">
                  ✓
                </span>

                <span className="text-sm font-semibold text-slate-700">
                  {reason}
                </span>

              </motion.div>

            ))}

          </div>

        </motion.div>


        {/* RIGHT */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          className="relative"
        >

          <div className="rounded-3xl bg-[#061426] p-7 text-white shadow-2xl sm:p-10">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl shadow-lg shadow-blue-900/40">
              ✦
            </div>

            <h3 className="mt-7 text-2xl font-bold sm:text-3xl">
              Built for better hiring.
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Our approach focuses on understanding your requirement,
              identifying suitable talent and supporting the recruitment
              journey from start to finish.
            </p>


            <div className="mt-8 grid grid-cols-2 gap-4">

              <MiniStat
                number="360°"
                text="Hiring Support"
              />

              <MiniStat
                number="Pan India"
                text="Talent Reach"
              />

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}


function MiniStat({
  number,
  text,
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-4">

      <p className="text-xl font-bold text-blue-400">
        {number}
      </p>

      <p className="mt-1 text-xs text-slate-400">
        {text}
      </p>

    </div>
  );
}


export default WhyChoose;