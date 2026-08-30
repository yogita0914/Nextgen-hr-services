import { motion } from "motion/react";

function RecruitForm() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
            LET'S CONNECT
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Talent and opportunities,
            <span className="text-blue-600"> brought together.</span>
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Whether you are looking to hire great talent or searching
            for your next career opportunity, start here.
          </p>

        </div>


        {/* Forms */}

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">

          <EmployerForm />

          <CandidateForm />

        </div>

      </div>

    </section>
  );
}


/* ===========================================================
   EMPLOYER FORM
=========================================================== */

function EmployerForm() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      className="group rounded-3xl border border-slate-200 bg-slate-50 p-6 transition-all duration-500 hover:border-blue-300 hover:bg-blue-50/30 hover:shadow-xl hover:shadow-blue-100/50 sm:p-8"
    >

      <div className="flex items-start gap-4">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-2xl text-white shadow-lg shadow-blue-200">
          🏢
        </div>

        <div>

          <span className="text-xs font-bold tracking-widest text-blue-600">
            FOR EMPLOYERS
          </span>

          <h3 className="mt-1 text-2xl font-bold text-slate-900">
            Have a hiring requirement?
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Tell us what you need and we'll help you find the right talent.
          </p>

        </div>

      </div>


      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

        <Input placeholder="Company Name" />

        <Input placeholder="Contact Person" />

        <Input
          type="email"
          placeholder="Email"
        />

        <Input
          type="tel"
          placeholder="Phone"
        />

        <Input placeholder="Requirement" />

        <Input placeholder="No. of Positions" />

        <Input placeholder="Experience" />

        <Input placeholder="Location" />

        <Input placeholder="Skills" />

      </div>


      <UploadInput
        label="JD Upload"
        accept=".pdf,.doc,.docx"
      />


      <button className="group mt-5 flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-300">
        Submit Requirement

        <span className="ml-2 transition-transform group-hover:translate-x-1">
          →
        </span>
      </button>

    </motion.div>
  );
}


/* ===========================================================
   CANDIDATE FORM
=========================================================== */

function CandidateForm() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay: 0.1,
      }}
      className="group rounded-3xl bg-[#061426] p-6 text-white shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/30 sm:p-8"
    >

      <div className="flex items-start gap-4">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-2xl shadow-lg shadow-blue-900/40">
          👤
        </div>

        <div>

          <span className="text-xs font-bold tracking-widest text-blue-400">
            FOR CANDIDATES
          </span>

          <h3 className="mt-1 text-2xl font-bold">
            Looking for your next opportunity?
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Share your profile and let relevant opportunities find you.
          </p>

        </div>

      </div>


      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

        <DarkInput placeholder="Name" />

        <DarkInput
          type="tel"
          placeholder="Mobile"
        />

        <DarkInput
          type="email"
          placeholder="Email"
        />

        <DarkInput placeholder="Current Location" />

        <DarkInput placeholder="Total Experience" />

        <DarkInput placeholder="Skills" />

        <DarkInput placeholder="Current CTC" />

        <DarkInput placeholder="Expected CTC" />

        <DarkInput placeholder="Notice Period" />

        <DarkInput placeholder="Preferred Location" />

      </div>


      <UploadInput
        label="Resume Upload"
        accept=".pdf,.doc,.docx"
        dark
      />


      <button className="group mt-5 flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl">
        Submit Profile

        <span className="ml-2 transition-transform group-hover:translate-x-1">
          →
        </span>
      </button>

    </motion.div>
  );
}


/* ===========================================================
   INPUT
=========================================================== */

function Input({
  type = "text",
  placeholder,
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-blue-50/30 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
    />
  );
}


function DarkInput({
  type = "text",
  placeholder,
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-500 hover:border-blue-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
    />
  );
}


/* ===========================================================
   UPLOAD
=========================================================== */

function UploadInput({
  label,
  accept,
  dark = false,
}) {
  return (
    <label
      className={`mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed p-4 transition-all duration-300 ${
        dark
          ? "border-slate-700 bg-slate-800/60 hover:border-blue-500 hover:bg-slate-800"
          : "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50"
      }`}
    >

      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
          dark
            ? "bg-slate-700 text-blue-400"
            : "bg-blue-50 text-blue-600"
        }`}
      >
        ↑
      </div>

      <div className="min-w-0">

        <p
          className={`text-sm font-semibold ${
            dark ? "text-white" : "text-slate-700"
          }`}
        >
          {label}
        </p>

        <p className="mt-0.5 text-xs text-slate-400">
          PDF, DOC or DOCX
        </p>

      </div>

      <input
        type="file"
        accept={accept}
        className="hidden"
      />

    </label>
  );
}


export default RecruitForm;