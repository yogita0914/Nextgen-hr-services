import { motion } from "motion/react";

function PageHero({ title, description }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-br from-[#07111f] via-[#0b1930] to-[#07111f] px-6 py-24">

      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
        }}
        className="relative mx-auto max-w-7xl"
      >

        <span className="font-semibold uppercase tracking-[0.2em] text-blue-400">
          NEXTGEN HR SERVICES
        </span>

        <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          {description}
        </p>

      </motion.div>

    </section>
  );
}

export default PageHero;