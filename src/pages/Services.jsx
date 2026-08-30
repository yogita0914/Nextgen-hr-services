import { motion } from "motion/react";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";

const services = [
  {
    number: "01",
    title: "IT Recruitment",
    description:
      "Technology professionals across development, testing, cloud, data and other IT domains.",
    icon: "💻",
  },
  {
    number: "02",
    title: "Non-IT Recruitment",
    description:
      "Talent across sales, HR, finance, operations and other professional functions.",
    icon: "🏢",
  },
  {
    number: "03",
    title: "Permanent Staffing",
    description:
      "Build long-term teams with permanent hiring solutions designed around your business.",
    icon: "🤝",
  },
  {
    number: "04",
    title: "Contract Staffing",
    description:
      "Flexible staffing solutions for project-based and workforce requirements.",
    icon: "📋",
  },
  {
    number: "05",
    title: "Executive Search",
    description:
      "Identify experienced senior professionals and leadership talent.",
    icon: "🎯",
  },
  {
    number: "06",
    title: "Bulk Hiring",
    description:
      "Efficient recruitment support for high-volume and urgent hiring.",
    icon: "👥",
  },
  {
    number: "07",
    title: "RPO Services",
    description:
      "Extend your internal recruitment capabilities with dedicated hiring support.",
    icon: "🚀",
  },
];

function Services() {
  return (
    <main>

      <PageHero
        title="Recruitment solutions that move businesses forward."
        description="Flexible talent solutions designed around your business requirements."
      />


      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              OUR SERVICES
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Everything you need to build a great team
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Our recruitment services help organizations access the
              right talent at the right time.
            </p>

          </div>


          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (

              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-xl sm:p-7"
              >

                <span className="absolute right-5 top-4 text-5xl font-black text-slate-100 transition group-hover:text-blue-50">
                  {service.number}
                </span>


                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl transition group-hover:bg-blue-600">
                  {service.icon}
                </div>


                <h3 className="relative mt-6 text-xl font-bold text-slate-900">
                  {service.title}
                </h3>


                <p className="relative mt-3 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>


                <div className="mt-6 h-1 w-9 rounded-full bg-blue-600 transition-all group-hover:w-16" />

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      <CTA />

    </main>
  );
}

export default Services;