import { motion } from "motion/react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: "💻",
    title: "IT Recruitment",
    text: "Specialized technology talent across development, testing, cloud, data and more.",
  },
  {
    icon: "🏢",
    title: "Non-IT Recruitment",
    text: "Recruitment solutions across sales, HR, finance, operations and professional functions.",
  },
  {
    icon: "🤝",
    title: "Permanent Staffing",
    text: "Build strong long-term teams with carefully matched permanent professionals.",
  },
  {
    icon: "📋",
    title: "Contract Staffing",
    text: "Flexible workforce solutions for project and business requirements.",
  },
  {
    icon: "🎯",
    title: "Executive Search",
    text: "Identify experienced professionals and leadership talent for critical roles.",
  },
  {
    icon: "👥",
    title: "Bulk Hiring",
    text: "Efficient high-volume recruitment support for urgent hiring requirements.",
  },
  {
    icon: "🚀",
    title: "RPO Services",
    text: "Extend your recruitment capabilities with dedicated hiring support.",
  },
];

function ServicesPreview() {
  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div className="max-w-2xl">

            <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
              OUR SERVICES
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Recruitment solutions built around your needs.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              From specialized hiring to large-scale recruitment,
              we help organizations find and retain the right people.
            </p>

          </div>


          <Link
            to="/services"
            className="group w-fit text-sm font-bold text-blue-600"
          >
            View All Services
            <span className="ml-2 transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>

        </div>


        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service, index) => (

            <motion.div
              key={service.title}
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
                delay: index * 0.05,
              }}
              whileHover={{
                y: -7,
              }}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                {service.icon}
              </div>

              <h3 className="mt-5 font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                {service.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {service.text}
              </p>

              <div className="mt-5 h-1 w-8 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-16" />

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default ServicesPreview;