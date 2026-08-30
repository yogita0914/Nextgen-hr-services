import { Link } from "react-router-dom";
import Logo from "../assets/Logo.png";

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-gradient-to-br from-slate-300 via-white to-blue-300 px-4 py-14 text-slate-800 sm:px-6 lg:px-8">

      {/* Background Glow */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-indigo-100/50 blur-3xl" />


      <div className="relative mx-auto max-w-7xl">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">


          {/* =========================
              BRAND
          ========================= */}

          <div className="sm:col-span-2 lg:col-span-1">

            <Link
              to="/"
              className="group inline-flex items-center gap-3"
            >

              {/* LOGO */}

              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-slate-200 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:ring-blue-200">
                            <img
                              src={Logo}
                              alt="NextGen HR Services"
                              className="h-10 w-10 object-contain"
                            />
              </div>


              <div>

                <p className="font-extrabold tracking-tight text-slate-900">
                  NextGen HR
                </p>

                <p className="text-[10px] font-bold tracking-[0.2em] text-blue-600">
                  SERVICES
                </p>

              </div>

            </Link>


            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
              Connecting the Right Talent with the Right Opportunities.
              We help organizations build stronger teams and
              professionals discover meaningful career opportunities.
            </p>


            {/* Small Badge */}

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-600 shadow-sm">

              <span className="h-2 w-2 rounded-full bg-blue-600" />

              Talent. Opportunity. Growth.

            </div>

          </div>


          {/* =========================
              QUICK LINKS
          ========================= */}

          <div>

            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm">

              <Link
                to="/"
                className="w-fit text-slate-600 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="w-fit text-slate-600 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
              >
                About Us
              </Link>

              <Link
                to="/services"
                className="w-fit text-slate-600 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
              >
                Services
              </Link>

              <Link
                to="/jobs"
                className="w-fit text-slate-600 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
              >
                Open Positions
              </Link>

            </div>

          </div>


          {/* =========================
              FOR YOU
          ========================= */}

          <div>

            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              For You
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm">

              <Link
                to="/employers"
                className="w-fit text-slate-600 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
              >
                Hire Talent
              </Link>

              <Link
                to="/candidates"
                className="w-fit text-slate-600 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
              >
                Find Opportunities
              </Link>

              <Link
                to="/contact"
                className="w-fit text-slate-600 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
              >
                Contact Us
              </Link>

            </div>

          </div>


          {/* =========================
              CONTACT
          ========================= */}

          <div>

            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Contact
            </h3>

            <div className="mt-5 space-y-4 text-sm">


              {/* EMAIL */}

              <a
                href="mailto:info@nextgenhrservices.com"
                className="group flex items-start gap-3 text-slate-600 transition hover:text-blue-600"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  ✉
                </span>

                <span className="pt-2">
                  info@nextgenhrservices.com
                </span>

              </a>


              {/* PHONE */}

              <a
                href="tel:+919999999999"
                className="group flex items-start gap-3 text-slate-600 transition hover:text-blue-600"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  ☎
                </span>

                <span className="pt-2">
                  +91 99999 99999
                </span>

              </a>


              {/* LOCATION */}

              <div className="flex items-start gap-3 text-slate-600">

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  📍
                </span>

                <span className="pt-2">
                  India
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* =========================
            BOTTOM
        ========================= */}

        <div className="mt-12 border-t border-slate-200 pt-6">

          <div className="flex flex-col gap-3 text-center text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">

            <p>
              © {new Date().getFullYear()} NextGen HR Services.
              All rights reserved.
            </p>

            <p className="font-medium text-slate-500">
              Connecting Talent.
              <span className="text-blue-600"> Creating Opportunities.</span>
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;