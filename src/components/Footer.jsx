import { Link } from "react-router-dom";
import { motion } from "motion/react";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      {/* MAIN FOOTER */}

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}

          <div>

            <Link to="/" className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold">
                N
              </div>

              <div>
                <p className="font-bold">
                  NextGen HR
                </p>

                <p className="text-xs tracking-widest text-blue-400">
                  SERVICES
                </p>
              </div>

            </Link>

            <p className="mt-5 max-w-xs leading-7 text-slate-400">
              Connecting Great Talent with Great Opportunities.
              We help businesses build stronger teams and candidates
              discover meaningful careers.
            </p>

          </div>


          {/* QUICK LINKS */}

          <div>

            <h3 className="font-semibold">
              Quick Links
            </h3>

            <div className="mt-5 space-y-3">

              <FooterLink to="/about">
                About Us
              </FooterLink>

              <FooterLink to="/services">
                Services
              </FooterLink>

              <FooterLink to="/employers">
                For Employers
              </FooterLink>

              <FooterLink to="/candidates">
                For Candidates
              </FooterLink>

            </div>

          </div>


          {/* SERVICES */}

          <div>

            <h3 className="font-semibold">
              Our Services
            </h3>

            <div className="mt-5 space-y-3 text-sm text-slate-400">

              <p>IT Recruitment</p>

              <p>Non-IT Recruitment</p>

              <p>Contract Staffing</p>

              <p>Executive Search</p>

              <p>RPO / Recruitment Support</p>

            </div>

          </div>


          {/* CONTACT */}

          <div>

            <h3 className="font-semibold">
              Contact Us
            </h3>

            <div className="mt-5 space-y-4 text-sm">

              <div className="flex gap-3">
                <span>📧</span>
                <span className="text-slate-400">
                  info@nextgenhrservices.com
                </span>
              </div>

              <div className="flex gap-3">
                <span>📞</span>
                <span className="text-slate-400">
                  +91 99999 99999
                </span>
              </div>

              <div className="flex gap-3">
                <span>📍</span>
                <span className="text-slate-400">
                  India
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* COPYRIGHT */}

      <div className="border-t border-slate-800">

        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 NextGen HR Services. All rights reserved.
          </p>

          <p>
            Built with React + Tailwind CSS
          </p>

        </div>

      </div>

    </footer>
  );
}


function FooterLink({ to, children }) {
  return (
    <motion.div whileHover={{ x: 4 }}>

      <Link
        to={to}
        className="block text-sm text-slate-400 transition hover:text-white"
      >
        {children}
      </Link>

    </motion.div>
  );
}


export default Footer;