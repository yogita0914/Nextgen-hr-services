import { motion } from "motion/react";

const expertise = [
  {
    icon: "💻",
    title: "Technology",
  },
  {
    icon: "🏦",
    title: "Banking & Financial Services",
  },
  {
    icon: "🏥",
    title: "Healthcare",
  },
  {
    icon: "⚙️",
    title: "Engineering",
  },
  {
    icon: "📡",
    title: "Telecom",
  },
  {
    icon: "💼",
    title: "Professional Services",
  },
];

function Expertise() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
            OUR EXPERTISE
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Industry knowledge that makes a difference.
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Our recruiters understand the talent requirements of
            different industries and professional domains.
          </p>

        </div>


        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {expertise.map((item, index) => (

            <motion.div
              key={item.title}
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
              transition={{
                delay: index * 0.06,
              }}
              whileHover={{
                y: -5,
              }}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-100"
            >

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-sm transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                {item.icon}
              </div>

              <div className="flex-1">

                <h3 className="font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Recruitment expertise
                </p>

              </div>

              <span className="text-blue-600 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                →
              </span>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Expertise;