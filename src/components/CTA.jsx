import { motion } from "motion/react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="px-4 py-14 sm:px-6 sm:py-20">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#071a33] px-6 py-10 sm:px-10 md:px-14 md:py-14"
      >

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              Let's Work Together
            </p>

            <h2 className="mt-3 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
              Ready to find the right talent?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Tell us about your hiring requirement and our recruitment
              team will help you find the right professionals.
            </p>

          </div>


          <Link
            to="/employers"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Hire Talent →
          </Link>

        </div>

      </motion.div>

    </section>
  );
}

export default CTA;