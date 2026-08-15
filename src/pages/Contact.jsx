import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

function Contact() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================================
          PAGE HERO
      ===================================================== */}

      <PageHero
        title="Let's start a conversation."
        description="Have a hiring requirement, partnership idea or career question? We would love to hear from you."
      />


      {/* =====================================================
          CONTACT SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        {/* Background Decorations */}

        <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />


        <div className="relative mx-auto max-w-7xl">


          {/* =================================================
              INTRO
          ================================================= */}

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

            <span className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.2em] text-blue-600 shadow-sm">
              GET IN TOUCH
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              We're here to
              <span className="text-blue-600"> help.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              Whether you are hiring, looking for your next opportunity
              or simply want to know more about us, feel free to reach out.
            </p>

          </motion.div>


          {/* =================================================
              CONTACT CARDS
          ================================================= */}

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <ContactCard
              icon="📧"
              title="Email"
              value="info@nextgenhrservices.com"
              href="mailto:info@nextgenhrservices.com"
            />

            <ContactCard
              icon="📞"
              title="Phone"
              value="+91 99999 99999"
              href="tel:+919999999999"
            />

            <ContactCard
              icon="📍"
              title="Location"
              value="India"
            />

            <ContactCard
              icon="in"
              title="LinkedIn"
              value="Connect with us"
              href="#"
              linkedin
            />

          </div>


          {/* =================================================
              BOTTOM CONTACT PANEL
          ================================================= */}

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
              duration: 0.7,
              delay: 0.1,
            }}
            className="relative mt-8 overflow-hidden rounded-3xl bg-slate-900 px-6 py-10 shadow-xl sm:px-10 lg:px-14 lg:py-12"
          >

            {/* Glow */}

            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />


            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

              {/* Text */}

              <div className="max-w-2xl">

                <span className="text-xs font-bold tracking-[0.2em] text-blue-400">
                  LET'S WORK TOGETHER
                </span>

                <h3 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                  Have a requirement or
                  <span className="text-blue-400"> career goal?</span>
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  Our team is ready to understand your needs and help
                  you take the next step.
                </p>

              </div>


              {/* Buttons */}

              <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">

                <Link
                  to="/employers"
                  className="group inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl"
                >
                  Hire Talent
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>


                <Link
                  to="/candidates"
                  className="group inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-600"
                >
                  Find a Job
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          QUICK RESPONSE SECTION
      ===================================================== */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-5xl">

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            <QuickPoint
              icon="⚡"
              title="Quick Response"
              text="We aim to respond to enquiries as quickly as possible."
            />

            <QuickPoint
              icon="🤝"
              title="Professional Support"
              text="Get dedicated support for your recruitment requirements."
            />

            <QuickPoint
              icon="🔒"
              title="Confidential"
              text="Your shared information is handled with professionalism."
            />

          </div>

        </div>

      </section>

    </main>
  );
}


/* ===========================================================
   CONTACT CARD
=========================================================== */

function ContactCard({
  icon,
  title,
  value,
  href,
  linkedin = false,
}) {
  const content = (
    <motion.div
      whileHover={{
        y: -7,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-xl hover:shadow-blue-100"
    >

      {/* Icon */}

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-xl transition-all duration-300 ${
          linkedin
            ? "bg-blue-50 font-bold text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
            : "bg-blue-50 group-hover:bg-blue-600 group-hover:text-white"
        }`}
      >
        {icon}
      </div>


      {/* Content */}

      <h3 className="mt-5 text-lg font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-700">
        {title}
      </h3>

      <p className="mt-2 break-words text-sm leading-6 text-slate-500 transition-colors duration-300 group-hover:text-slate-700">
        {value}
      </p>


      {/* Arrow */}

      <div className="mt-5 text-sm font-semibold text-blue-600 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
        Connect →
      </div>

    </motion.div>
  );


  if (href && href !== "#") {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className="block"
      >
        {content}
      </a>
    );
  }


  return content;
}


/* ===========================================================
   QUICK POINT
=========================================================== */

function QuickPoint({
  icon,
  title,
  text,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/50"
    >

      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
        {icon}
      </div>

      <h3 className="mt-4 font-bold text-slate-900 group-hover:text-blue-700">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {text}
      </p>

    </motion.div>
  );
}


export default Contact;