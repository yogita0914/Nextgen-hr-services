import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/LOGO.png";

function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Services",
      path: "/services",
    },
    {
      name: "Jobs",
      path: "/jobs",
    },
    {
      name: "Employers",
      path: "/employers",
    },
    {
      name: "Candidates",
      path: "/candidates",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">

      <div className="mx-auto flex h-[72px] w-[calc(100%-28px)] max-w-7xl items-center justify-between">

        {/* LOGO */}

        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-2"
        >

          <div className="flex h-10 w-10 shrink-0 items-center justify-center">
            <img
              src={Logo}
              alt="NextGen HR Services"
              className="h-10 w-10 object-contain"
            />
          </div>

          <div className="min-w-0">

            <p className="truncate text-sm font-extrabold tracking-tight text-[#061426] sm:text-base">
              NextGen HR
            </p>

            <p className="hidden text-[10px] font-semibold tracking-widest text-blue-600 sm:block">
              SERVICES
            </p>

          </div>

        </Link>


        {/* DESKTOP NAV */}

        <nav className="hidden items-center gap-5 lg:flex">

          {links.map((link) => (

            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-blue-600"
                    : "text-slate-600 hover:text-blue-600"
                }`
              }
            >
              {link.name}
            </NavLink>

          ))}

        </nav>


        {/* DESKTOP BUTTON */}

        <Link
          to="/employers"
          className="hidden rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 lg:inline-flex"
        >
          Hire Talent
        </Link>


        {/* MOBILE BUTTON */}

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-600 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >

          {open ? (
            <span className="text-xl">✕</span>
          ) : (
            <span className="text-xl">☰</span>
          )}

        </button>

      </div>


      {/* MOBILE MENU */}

      {open && (

        <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-lg lg:hidden">

          <nav className="mx-auto flex max-w-2xl flex-col gap-1">

            {links.map((link) => (

              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >
                {link.name}
              </NavLink>

            ))}

            <Link
              to="/employers"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Hire Talent →
            </Link>

          </nav>

        </div>

      )}

    </header>
  );
}

export default Header;
