import { motion } from "motion/react";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";

function About() {
  return (
    <div className="bg-white text-slate-900">

      {/* =====================================================
          PAGE HERO
      ===================================================== */}

      <PageHero
        title="About NextGen HR Services"
        description="Building connections between ambitious organizations and talented professionals."
      />


      {/* =====================================================
          ABOUT INTRO
      ===================================================== */}

      <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        {/* Soft Background Decoration */}

        <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-100/50 blur-3xl" />


        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">


          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
          >

            {/* Eyebrow */}

            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-600">
              WHO WE ARE
            </span>


            {/* Heading */}

            <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">

              Your recruitment partner for the{" "}

              <span className="text-blue-600">
                next generation
              </span>{" "}

              of work.

            </h2>


            {/* Content */}

            <div className="mt-6 max-w-3xl space-y-5">

              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                NextGen HR Services is focused on delivering practical,
                responsive and quality-driven recruitment solutions for
                organizations across technology and other professional
                domains.
              </p>


              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                We work closely with organizations to understand their
                hiring needs and connect them with professionals who can
                contribute to their growth.
              </p>


              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                Our approach combines industry understanding, candidate
                sourcing and a commitment to creating meaningful
                connections between businesses and talent.
              </p>

            </div>


            {/* =================================================
                HIGHLIGHTS
            ================================================= */}

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">

              <Highlight
                number="01"
                title="Understand"
                text="We understand your hiring needs."
              />

              <Highlight
                number="02"
                title="Connect"
                text="We connect businesses with talent."
              />

              <Highlight
                number="03"
                title="Deliver"
                text="We focus on quality hiring outcomes."
              />

            </div>

          </motion.div>


          {/* =================================================
              MISSION / VISION CARD
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="relative"
          >

            {/* Card Glow */}

            <div className="absolute inset-0 rounded-3xl bg-blue-100 blur-2xl" />


            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">


              {/* Card Header */}

              <div className="mb-8 flex items-center justify-between">

                <div className="flex gap-2">

                  <span className="h-3 w-3 rounded-full bg-blue-600" />

                  <span className="h-3 w-3 rounded-full bg-slate-300" />

                  <span className="h-3 w-3 rounded-full bg-slate-200" />

                </div>


                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  NextGen HR
                </span>

              </div>


              {/* =================================================
                  MISSION
              ================================================= */}

              <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl shadow-lg shadow-blue-200">
                  🎯
                </div>


                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  Our Mission
                </h3>


                <p className="mt-4 leading-7 text-slate-600">
                  Connect the right people with the right opportunities
                  through thoughtful, responsive and quality-driven
                  recruitment.
                </p>

              </div>


              {/* Divider */}

              <div className="my-7 h-px bg-slate-200" />


              {/* =================================================
                  VISION
              ================================================= */}

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                  OUR VISION
                </p>


                <p className="mt-3 leading-7 text-slate-600">
                  To build lasting relationships between organizations
                  and professionals while helping businesses grow with
                  the right talent.
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          WHAT WE DO
      ===================================================== */}

      <section className="relative overflow-hidden border-y border-slate-100 bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        {/* Background Decoration */}

        <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl" />


        <div className="relative mx-auto w-full max-w-7xl">


          {/* Section Heading */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="mx-auto max-w-3xl text-center"
          >

            <span className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-600 shadow-sm">
              WHAT WE DO
            </span>


            <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">

              Helping organizations build{" "}

              <span className="text-blue-600">
                stronger teams.
              </span>

            </h2>


            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              From permanent hiring to contract staffing and executive
              search, our recruitment solutions are designed around the
              specific needs of every organization.
            </p>

          </motion.div>


          {/* =================================================
              SERVICE CARDS
          ================================================= */}

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            <InfoCard
              icon="💡"
              title="Industry Understanding"
              text="We understand hiring requirements across technology and professional domains."
            />


            <InfoCard
              icon="🤝"
              title="Candidate Focus"
              text="We create meaningful opportunities for candidates and help professionals move forward in their careers."
            />


            <InfoCard
              icon="⚡"
              title="Responsive Hiring"
              text="Our recruitment approach focuses on speed, communication, transparency and quality."
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          WHY NEXTGEN
      ===================================================== */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">


          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >

            <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
              WHY NEXTGEN HR
            </span>


            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Recruitment built around people and possibilities.
            </h2>


            <p className="mt-5 leading-8 text-slate-600">
              We believe recruitment is more than simply filling a
              position. It is about understanding people, businesses
              and opportunities to create connections that can make a
              real difference.
            </p>

          </motion.div>


          {/* RIGHT */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <WhyCard
              number="01"
              title="Quality"
              text="Focused on relevant and capable talent."
            />

            <WhyCard
              number="02"
              title="Trust"
              text="Transparent communication with clients and candidates."
            />

            <WhyCard
              number="03"
              title="Speed"
              text="Responsive recruitment support when you need it."
            />

            <WhyCard
              number="04"
              title="Partnership"
              text="Building long-term relationships, not just placements."
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <CTA />

    </div>
  );
}


/* ===========================================================
   HIGHLIGHT CARD
=========================================================== */

function Highlight({
  number,
  title,
  text,
}) {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.2,
      }}
      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
    >

      <span className="text-xs font-bold text-blue-600">
        {number}
      </span>


      <h4 className="mt-2 font-semibold text-slate-900">
        {title}
      </h4>


      <p className="mt-1 text-xs leading-5 text-slate-500">
        {text}
      </p>

    </motion.div>
  );
}


/* ===========================================================
   INFO CARD
=========================================================== */

function InfoCard({
  icon,
  title,
  text,
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 sm:p-8"
    >

      {/* Icon */}

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl transition duration-300 group-hover:scale-105 group-hover:bg-blue-600">
        {icon}
      </div>


      {/* Title */}

      <h3 className="mt-6 text-xl font-bold text-slate-900">
        {title}
      </h3>


      {/* Text */}

      <p className="mt-3 leading-7 text-slate-600">
        {text}
      </p>


      {/* Bottom Line */}

      <div className="mt-6 h-1 w-10 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-20" />

    </motion.div>
  );
}


/* ===========================================================
   WHY CARD
=========================================================== */

function WhyCard({
  number,
  title,
  text,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      transition={{
        duration: 0.2,
      }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-lg"
    >

      <div className="flex items-center justify-between">

        <span className="text-sm font-bold text-blue-600">
          {number}
        </span>

        <span className="h-2 w-2 rounded-full bg-blue-600" />

      </div>


      <h3 className="mt-5 font-bold text-slate-900">
        {title}
      </h3>


      <p className="mt-2 text-sm leading-6 text-slate-500">
        {text}
      </p>

    </motion.div>
  );
}


export default About;