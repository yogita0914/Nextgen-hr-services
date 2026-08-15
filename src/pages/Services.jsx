import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const services = [
  {
    number: "01",
    title: "IT Recruitment",
    description:
      "Find skilled technology professionals across development, testing, cloud, data, cybersecurity and other IT domains.",
    icon: "💻",
  },
  {
    number: "02",
    title: "Non-IT Recruitment",
    description:
      "Source and hire talented professionals across business, sales, HR, finance and other professional functions.",
    icon: "🏢",
  },
  {
    number: "03",
    title: "Manufacturing Recruitment",
    description:
      "Connect manufacturing organizations with qualified professionals across operations, engineering and production.",
    icon: "⚙️",
  },
  {
    number: "04",
    title: "Permanent Hiring",
    description:
      "Build long-term teams with permanent hiring solutions tailored to your organization's requirements.",
    icon: "🤝",
  },
  {
    number: "05",
    title: "Contract Staffing",
    description:
      "Access skilled professionals for flexible workforce requirements and project-based hiring.",
    icon: "📋",
  },
  {
    number: "06",
    title: "C2H Hiring",
    description:
      "Our Contract-to-Hire model helps organizations evaluate talent before making a long-term hiring decision.",
    icon: "🔄",
  },
  {
    number: "07",
    title: "Bulk Hiring",
    description:
      "Efficient recruitment support for organizations with high-volume and urgent hiring requirements.",
    icon: "👥",
  },
  {
    number: "08",
    title: "Executive Search",
    description:
      "Identify experienced leadership and senior professionals who can create meaningful business impact.",
    icon: "🎯",
  },
  {
    number: "09",
    title: "RPO / Recruitment Support",
    description:
      "Extend your recruitment capabilities with dedicated sourcing and hiring support from our team.",
    icon: "🚀",
  },
];


function Services() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================================
          PAGE HERO
      ===================================================== */}

      <PageHero
        title="Recruitment solutions that move businesses forward."
        description="From specialized technology hiring to large-scale recruitment, we provide flexible talent solutions designed around your business needs."
      />


      {/* =====================================================
          SERVICES INTRO
      ===================================================== */}

      <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        {/* Background Glow */}

        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />


        <div className="relative mx-auto max-w-7xl">


          {/* =================================================
              SECTION HEADING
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
              OUR SERVICES
            </span>


            <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Talent solutions built for
              <span className="text-blue-600"> your business.</span>
            </h2>


            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              From specialized hiring to workforce solutions, we help
              organizations find, attract and retain the right talent
              for their business.
            </p>

          </motion.div>


          {/* =================================================
              SERVICE CARDS
          ================================================= */}

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (

              <ServiceCard
                key={service.title}
                service={service}
                index={index}
              />

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          HOW WE WORK
      ===================================================== */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">


          {/* Heading */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="mx-auto max-w-3xl text-center"
          >

            <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
              OUR APPROACH
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              A simple approach to better hiring.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              We make the recruitment journey simple, transparent and
              focused on achieving the right hiring outcome.
            </p>

          </motion.div>


          {/* Steps */}

          <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">

            {/* Connecting Line */}

            <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-blue-100 md:block" />


            <ProcessStep
              number="01"
              title="Understand"
              text="We understand your business, role requirements and hiring goals."
            />

            <ProcessStep
              number="02"
              title="Connect"
              text="We identify relevant professionals and connect them with the right opportunity."
            />

            <ProcessStep
              number="03"
              title="Deliver"
              text="We support the hiring process to help you build a strong and capable team."
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">

        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-100/70 blur-3xl" />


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
            duration: 0.6,
          }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-6 py-12 shadow-xl shadow-blue-100/40 sm:px-10 lg:px-14 lg:py-14"
        >

          {/* Decorative Circle */}

          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full border-[35px] border-blue-100/60" />

          <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full border-[35px] border-indigo-100/60" />


          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

            <div className="max-w-2xl">

              <span className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-600">
                READY TO HIRE?
              </span>


              <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Let's find your next
                <span className="text-blue-600"> great hire.</span>
              </h2>


              <p className="mt-4 leading-7 text-slate-600 sm:text-lg">
                Share your requirement with our recruitment team and
                let us help you find the right talent for your business.
              </p>

            </div>


            <Link
              to="/employers"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
            >
              Share Requirement
              <span className="ml-2">
                →
              </span>
            </Link>

          </div>

        </motion.div>

      </section>

    </main>
  );
}


/* ===========================================================
   SERVICE CARD
=========================================================== */

function ServiceCard({
  service,
  index,
}) {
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
        margin: "-60px",
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
      }}
      whileHover={{
        y: -8,
      }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/40 sm:p-7"
    >

      {/* Top Number */}

      <div className="absolute right-5 top-4 text-5xl font-black text-slate-100 transition duration-300 group-hover:text-blue-50">
        {service.number}
      </div>


      {/* Icon */}

      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl transition duration-300 group-hover:bg-blue-600 group-hover:shadow-lg group-hover:shadow-blue-200">
        {service.icon}
      </div>


      {/* Content */}

      <div className="relative">

        <h3 className="mt-6 text-xl font-bold text-slate-900">
          {service.title}
        </h3>


        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          {service.description}
        </p>


        {/* Bottom Line */}

        <div className="mt-6 h-1 w-10 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-20" />

      </div>


      {/* Hover Glow */}

      <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-blue-100/50 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />

    </motion.div>
  );
}


/* ===========================================================
   PROCESS STEP
=========================================================== */

function ProcessStep({
  number,
  title,
  text,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
      }}
      className="relative text-center"
    >

      {/* Number */}

      <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-200">
        {number}
      </div>


      <h3 className="mt-6 text-xl font-bold text-slate-900">
        {title}
      </h3>


      <p className="mx-auto mt-3 max-w-sm leading-7 text-slate-600">
        {text}
      </p>

    </motion.div>
  );
}


export default Services;