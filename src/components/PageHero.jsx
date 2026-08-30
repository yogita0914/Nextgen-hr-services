import { motion } from "motion/react";

function PageHero({ title, description }) {
  return (
    <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-100 blur-3xl" />

      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-100 blur-3xl" />


      <div className="relative mx-auto max-w-4xl text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <span className="font-bold uppercase tracking-[0.2em] text-blue-600">
            NextGen HR Services
          </span>

          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base lg:text-lg">
            {description}
          </p>

        </motion.div>

      </div>

    </section>
  );
}

export default PageHero;