import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";

const highlights = [
  {
    number: "01",
    title: "Quality First",
    description:
      "We focus on relevant, reliable and quality talent that matches the actual needs of organizations.",
  },
  {
    number: "02",
    title: "Quick & Responsive",
    description:
      "Our recruitment approach is built around quick communication, efficient sourcing and timely support.",
  },
  {
    number: "03",
    title: "People Focused",
    description:
      "We believe successful recruitment is about creating meaningful connections between people and businesses.",
  },
];

const expertise = [
  "Technology",
  "Banking & Financial Services",
  "Healthcare",
  "Engineering",
  "Telecom",
  "Professional Services",
];

function About() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =========================
          PAGE HERO
      ========================= */}

      <PageHero
        title="About NextGen HR Services"
        description="Building connections between ambitious organizations and talented professionals."
      />


      {/* =========================
          WHO WE ARE
      ========================= */}

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        {/* Soft Background Glow */}

        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-indigo-100/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >

            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-xs">
              Who We Are
            </span>

            <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Your recruitment partner for the{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                next generation of work.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              NextGen HR Services is focused on delivering practical,
              responsive and quality-driven recruitment solutions for
              organizations across technology and other professional
              domains.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              We work closely with employers to understand their
              requirements, identify the right talent and create
              meaningful opportunities for professionals.
            </p>

            <Link
              to="/services"
              className="mt-7 inline-flex items-center rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-blue-200"
            >
              Explore Our Services →
            </Link>

          </motion.div>


          {/* RIGHT MISSION CARD */}

          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >

            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-r from-blue-100 to-indigo-100 opacity-70 blur-xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-2 shadow-xl">

              <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 p-7 text-white sm:p-9">

                {/* Decorative Circle */}

                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/10" />

                <div className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-white/10 blur-xl" />


                <div className="relative">

                  <div className="flex items-center justify-between">

                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
                      Our Mission
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-xl backdrop-blur-sm">
                      ✦
                    </div>

                  </div>

                  <h3 className="mt-7 text-2xl font-bold leading-tight sm:text-3xl">
                    Connecting people with possibilities.
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-blue-50 sm:text-base">
                    Our mission is to make recruitment simpler, faster
                    and more meaningful for both organizations and
                    candidates.
                  </p>


                  <div className="mt-8 grid grid-cols-2 gap-3">

                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                      <p className="text-2xl font-bold">01</p>
                      <p className="mt-1 text-xs text-blue-100">
                        Right Talent
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                      <p className="text-2xl font-bold">02</p>
                      <p className="mt-1 text-xs text-blue-100">
                        Right Opportunity
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =========================
          OUR APPROACH
      ========================= */}

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              WHY NEXTGEN
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              What makes us different?
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              We combine recruitment expertise, industry understanding
              and a people-first approach to create better hiring
              experiences.
            </p>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-3">

            {highlights.map((item, index) => (

              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl sm:p-8"
              >

                {/* Number */}

                <span className="absolute right-6 top-4 text-6xl font-black text-slate-100 transition-colors duration-300 group-hover:text-blue-50">
                  {item.number}
                </span>


                <div className="relative">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-sm font-bold text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    {item.number}
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-6 h-1 w-8 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-16" />

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* =========================
          OUR EXPERTISE
      ========================= */}

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
                OUR EXPERTISE
              </span>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Industry knowledge that helps us find the right fit.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                Our recruitment team understands the talent
                requirements of multiple industries and professional
                domains.
              </p>

            </div>


            <div className="grid gap-3 sm:grid-cols-2">

              {expertise.map((item, index) => (

                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.06,
                  }}
                  whileHover={{ x: 5 }}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-lg"
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    →
                  </div>

                  <span className="text-sm font-semibold text-slate-800 sm:text-base">
                    {item}
                  </span>

                </motion.div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          FINAL MESSAGE
      ========================= */}

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-7 sm:p-10 lg:p-14"
        >

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                LET'S BUILD TOGETHER
              </p>

              <h2 className="mt-3 max-w-2xl text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
                Great teams start with the right people.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Whether you are looking to hire exceptional talent or
                searching for your next career opportunity, NextGen HR
                Services is here to help.
              </p>

            </div>

            <div className="shrink-0">

              <Link
                to="/candidates"
                className="inline-flex rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore Opportunities →
              </Link>

            </div>

          </div>

        </motion.div>

      </section>


      {/* =========================
          CTA
      ========================= */}

      <CTA />

    </main>
  );
}

export default About;