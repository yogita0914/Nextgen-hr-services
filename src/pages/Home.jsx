import { Link } from "react-router-dom";
import { motion } from "motion/react";

function Home() {
  return (
    <main className="bg-white">

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50">

        {/* Background Glow */}

        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-200/20 blur-3xl" />

        <div className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold tracking-wide text-blue-700">
              NEXTGEN HR SERVICES
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl">

              Connecting Great Talent with{" "}

              <span className="text-blue-600">
                Great Opportunities
              </span>

            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">

              We provide end-to-end recruitment and talent acquisition
              solutions for businesses across technology and other
              professional domains.

            </p>

            {/* BUTTONS */}

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                to="/employers"
                className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Hire Talent →
              </Link>

              <Link
                to="/candidates"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-800 transition hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600"
              >
                Find Opportunities
              </Link>

            </div>

            {/* TRUST */}

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">

              <span>✓ Talent-focused</span>

              <span>✓ Business-driven</span>

              <span>✓ End-to-end support</span>

            </div>

          </motion.div>


          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >

            {/* Main Circle */}

            <div className="relative flex h-[360px] w-[360px] items-center justify-center rounded-full border border-blue-100 bg-white shadow-2xl shadow-blue-900/10">

              {/* Inner Circle */}

              <div className="flex h-48 w-48 items-center justify-center rounded-[40px] bg-gradient-to-br from-blue-500 to-indigo-600 text-7xl shadow-xl">

                👥

              </div>

            </div>


            {/* Floating Card */}

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-0 top-10 rounded-2xl bg-white p-4 shadow-xl"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                  👤
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Talent Network
                  </p>

                  <p className="text-xs text-slate-500">
                    Skilled professionals
                  </p>
                </div>

              </div>

            </motion.div>


            {/* Second Floating Card */}

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-10 right-0 rounded-2xl bg-white p-4 shadow-xl"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                  ✓
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Smart Hiring
                  </p>

                  <p className="text-xs text-slate-500">
                    Right fit, right time
                  </p>
                </div>

              </div>

            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* WHAT WE DO */}

      <section className="bg-white px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >

            <p className="font-semibold uppercase tracking-widest text-blue-600">
              WHAT WE DO
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
              Recruitment solutions built around your goals
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              From sourcing to selection, we help organizations hire
              with confidence and help candidates discover meaningful
              opportunities.
            </p>

          </motion.div>


          {/* CARDS */}

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <FeatureCard
              icon="🏢"
              title="For Employers"
              description="Build stronger teams with a recruitment partner that understands your hiring requirements."
              link="/employers"
            />

            <FeatureCard
              icon="👤"
              title="For Candidates"
              description="Discover opportunities aligned with your experience, skills and career aspirations."
              link="/candidates"
            />

            <FeatureCard
              icon="💼"
              title="Our Services"
              description="Flexible recruitment solutions across IT, non-IT, manufacturing and professional domains."
              link="/services"
            />

          </div>

        </div>

      </section>

    </main>
  );
}


function FeatureCard({
  icon,
  title,
  description,
  link,
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
    >

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
        {icon}
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-600">
        {description}
      </p>

      <Link
        to={link}
        className="mt-5 inline-block font-semibold text-blue-600"
      >
        Explore →
      </Link>

    </motion.div>
  );
}

export default Home;