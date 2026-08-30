import { motion } from "motion/react";
import PageHero from "../components/PageHero";

const contactDetails = [
  {
    icon: "✉",
    title: "Email",
    value: "info@nextgenhrservices.com",
  },
  {
    icon: "☎",
    title: "Phone",
    value: "+91 99999 99999",
  },
  {
    icon: "⌖",
    title: "Location",
    value: "India",
  },
  {
    icon: "in",
    title: "LinkedIn",
    value: "Connect with us",
  },
];

function Contact() {
  return (
    <main>

      <PageHero
        title="Let's start a conversation."
        description="Have a hiring requirement, partnership idea or career question? We would love to hear from you."
      />


      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {contactDetails.map((item, index) => (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-lg"
              >

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">
                  {item.icon}
                </div>

                <h3 className="mt-5 font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 break-words text-sm text-slate-600">
                  {item.value}
                </p>

              </motion.div>

            ))}

          </div>


          {/* CONTACT BOTTOM */}

          <div className="mt-10 rounded-3xl bg-[#071a33] p-6 text-white sm:p-10">

            <div className="grid gap-8 md:grid-cols-2 md:items-center">

              <div>

                <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                  GET IN TOUCH
                </span>

                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Let's build something great together.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                  Whether you're looking to hire exceptional talent or
                  explore your next career opportunity, our team is
                  ready to help.
                </p>

              </div>


              <div className="md:text-right">

                <p className="text-sm text-slate-400">
                  Email us at
                </p>

                <p className="mt-2 break-all text-lg font-bold text-white sm:text-xl">
                  info@nextgenhrservices.com
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;