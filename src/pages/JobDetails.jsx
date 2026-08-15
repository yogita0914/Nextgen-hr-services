import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";

import { jobs } from "../data/jobs";

function JobDetails() {
  const { id } = useParams();

  const job = jobs.find((item) => item.id === id);

  const [submitted, setSubmitted] = useState(false);

  if (!job) {
    return (
      <main className="min-h-[70vh] bg-[#07111f] px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">

          <div className="text-6xl">🔎</div>

          <h1 className="mt-6 text-3xl font-bold text-white">
            Job Not Found
          </h1>

          <p className="mt-3 text-slate-500">
            The job you are looking for may no longer be available.
          </p>

          <Link
            to="/jobs"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            ← Browse Jobs
          </Link>

        </div>
      </main>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-[#07111f]">

      {/* JOB HERO */}

      <section className="border-b border-slate-800 bg-gradient-to-br from-[#07111f] via-[#0b1930] to-[#07111f] px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <Link
            to="/jobs"
            className="text-sm font-medium text-blue-400 hover:text-blue-300"
          >
            ← Back to Jobs
          </Link>

          <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>

              <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                {job.company}
              </p>

              <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
                {job.title}
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                {job.description}
              </p>

            </div>

            <div className="shrink-0">

              <a
                href="#apply"
                className="inline-flex rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Apply Now →
              </a>

            </div>

          </div>


          {/* JOB INFO */}

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">

            <JobInfo
              icon="📍"
              label="Location"
              value={job.location}
            />

            <JobInfo
              icon="💼"
              label="Experience"
              value={job.experience}
            />

            <JobInfo
              icon="💰"
              label="Salary"
              value={job.salary}
            />

            <JobInfo
              icon="⏱"
              label="Job Type"
              value={job.type}
            />

            <JobInfo
              icon="🏢"
              label="Work Mode"
              value={job.workMode}
            />

          </div>

        </div>

      </section>


      {/* DETAILS */}

      <section className="px-6 py-20">

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_400px]">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >

            {/* DESCRIPTION */}

            <section>

              <h2 className="text-2xl font-bold text-white">
                Job Description
              </h2>

              <p className="mt-4 leading-8 text-slate-400">
                {job.description}
              </p>

            </section>


            {/* RESPONSIBILITIES */}

            <section>

              <h2 className="text-2xl font-bold text-white">
                Responsibilities
              </h2>

              <div className="mt-5 space-y-4">

                {job.responsibilities.map((item) => (

                  <div
                    key={item}
                    className="flex gap-3 text-slate-400"
                  >

                    <span className="mt-1 text-blue-400">
                      ✓
                    </span>

                    <p className="leading-7">
                      {item}
                    </p>

                  </div>

                ))}

              </div>

            </section>


            {/* REQUIREMENTS */}

            <section>

              <h2 className="text-2xl font-bold text-white">
                Requirements
              </h2>

              <div className="mt-5 space-y-4">

                {job.requirements.map((item) => (

                  <div
                    key={item}
                    className="flex gap-3 text-slate-400"
                  >

                    <span className="mt-1 text-blue-400">
                      ✓
                    </span>

                    <p className="leading-7">
                      {item}
                    </p>

                  </div>

                ))}

              </div>

            </section>


            {/* SKILLS */}

            <section>

              <h2 className="text-2xl font-bold text-white">
                Required Skills
              </h2>

              <div className="mt-5 flex flex-wrap gap-3">

                {job.skills.map((skill) => (

                  <span
                    key={skill}
                    className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </section>

          </motion.div>


          {/* APPLY FORM */}

          <motion.div
            id="apply"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-fit rounded-3xl border border-slate-800 bg-[#0f1c2e] p-7 shadow-2xl lg:sticky lg:top-28"
          >

            <h2 className="text-2xl font-bold text-white">
              Apply for this job
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {job.title}
            </p>


            {submitted && (

              <div className="mt-5 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
                Your application has been submitted successfully!
              </div>

            )}


            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              <FormInput
                label="Full Name"
                placeholder="Enter your full name"
                required
              />

              <FormInput
                label="Email"
                type="email"
                placeholder="you@example.com"
                required
              />

              <FormInput
                label="Phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                required
              />

              <FormInput
                label="Current Location"
                placeholder="e.g. Noida"
                required
              />

              <FormInput
                label="Total Experience"
                placeholder="e.g. 3 Years"
                required
              />

              <FormInput
                label="Current CTC"
                placeholder="e.g. ₹6 LPA"
              />

              <FormInput
                label="Expected CTC"
                placeholder="e.g. ₹8 LPA"
              />

              <FormInput
                label="Notice Period"
                placeholder="e.g. 30 Days"
                required
              />


              {/* RESUME */}

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Upload Resume
                </label>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  className="w-full cursor-pointer rounded-xl border border-dashed border-slate-700 bg-slate-950 p-3 text-sm text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
                />

                <p className="mt-2 text-xs text-slate-600">
                  PDF, DOC or DOCX
                </p>

              </div>


              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
              >
                Submit Application →
              </button>

            </form>

          </motion.div>

        </div>

      </section>

    </main>
  );
}


/* JOB INFO */

function JobInfo({ icon, label, value }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0f1c2e] p-4">

      <div className="text-lg">
        {icon}
      </div>

      <p className="mt-2 text-xs text-slate-600">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium text-slate-300">
        {value}
      </p>

    </div>
  );
}


/* FORM INPUT */

function FormInput({
  label,
  type = "text",
  placeholder,
  required = false,
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
      />

    </div>
  );
}


export default JobDetails;