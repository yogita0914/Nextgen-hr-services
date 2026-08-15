import { Link } from "react-router-dom";
import { motion } from "motion/react";

function JobCard({ job }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="group rounded-2xl border border-slate-800 bg-[#0f1c2e] p-6 transition hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/20"
    >

      {/* TOP */}

      <div className="flex items-start justify-between gap-4">

        <div>

          <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            {job.company}
          </p>

          <h3 className="mt-2 text-xl font-bold text-white transition group-hover:text-blue-400">
            {job.title}
          </h3>

        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-xl">
          💼
        </div>

      </div>


      {/* INFO */}

      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">

        <div className="rounded-xl bg-slate-950/60 p-3">

          <p className="text-xs text-slate-600">
            Location
          </p>

          <p className="mt-1 text-slate-300">
            📍 {job.location}
          </p>

        </div>


        <div className="rounded-xl bg-slate-950/60 p-3">

          <p className="text-xs text-slate-600">
            Experience
          </p>

          <p className="mt-1 text-slate-300">
            💼 {job.experience}
          </p>

        </div>


        <div className="rounded-xl bg-slate-950/60 p-3">

          <p className="text-xs text-slate-600">
            Salary
          </p>

          <p className="mt-1 text-slate-300">
            💰 {job.salary}
          </p>

        </div>


        <div className="rounded-xl bg-slate-950/60 p-3">

          <p className="text-xs text-slate-600">
            Job Type
          </p>

          <p className="mt-1 text-slate-300">
            ⏱ {job.type}
          </p>

        </div>

      </div>


      {/* SKILLS */}

      <div className="mt-5 flex flex-wrap gap-2">

        {job.skills.slice(0, 3).map((skill) => (

          <span
            key={skill}
            className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400"
          >
            {skill}
          </span>

        ))}

      </div>


      {/* BUTTON */}

      <Link
        to={`/jobs/${job.id}`}
        className="mt-6 flex w-full items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-400 transition hover:bg-blue-600 hover:text-white"
      >
        View Job & Apply →
      </Link>

    </motion.div>
  );
}

export default JobCard;