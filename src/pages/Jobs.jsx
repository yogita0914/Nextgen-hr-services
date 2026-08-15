import { useMemo, useState } from "react";
import { motion } from "motion/react";

import PageHero from "../components/PageHero";
import JobCard from "../components/JobCard";

import { jobs } from "../data/jobs";

function Jobs() {

  const [search, setSearch] = useState("");

  const [location, setLocation] = useState("All");

  const [experience, setExperience] = useState("All");


  const filteredJobs = useMemo(() => {

    return jobs.filter((job) => {

      const searchText = search.toLowerCase();

      const matchesSearch =
        job.title.toLowerCase().includes(searchText) ||
        job.company.toLowerCase().includes(searchText) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(searchText)
        );

      const matchesLocation =
        location === "All" ||
        job.location === location;

      const matchesExperience =
        experience === "All" ||
        job.experience === experience;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesExperience
      );

    });

  }, [search, location, experience]);


  return (
    <main>

      <PageHero
        title="Find Your Next Opportunity"
        description="Explore career opportunities with leading organizations and take the next step in your career."
      />


      {/* SEARCH SECTION */}

      <section className="border-b border-slate-800 bg-[#091525] px-6 py-10">

        <div className="mx-auto max-w-7xl">

          <div className="rounded-2xl border border-slate-800 bg-[#0f1c2e] p-5 md:p-6">

            <div className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr_auto]">


              {/* SEARCH */}

              <div className="relative">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600">
                  🔍
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Job title, skills or keyword"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3.5 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />

              </div>


              {/* LOCATION */}

              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3.5 text-sm text-slate-300 outline-none focus:border-blue-500"
              >

                <option value="All">
                  All Locations
                </option>

                <option value="Gurgaon">
                  Gurgaon
                </option>

                <option value="Bangalore">
                  Bangalore
                </option>

                <option value="Noida">
                  Noida
                </option>

                <option value="Delhi">
                  Delhi
                </option>

                <option value="Pune">
                  Pune
                </option>

              </select>


              {/* EXPERIENCE */}

              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3.5 text-sm text-slate-300 outline-none focus:border-blue-500"
              >

                <option value="All">
                  All Experience
                </option>

                <option value="1 - 3 Years">
                  1 - 3 Years
                </option>

                <option value="2 - 4 Years">
                  2 - 4 Years
                </option>

                <option value="2 - 5 Years">
                  2 - 5 Years
                </option>

                <option value="3 - 6 Years">
                  3 - 6 Years
                </option>

              </select>


              {/* RESET */}

              <button
                onClick={() => {
                  setSearch("");
                  setLocation("All");
                  setExperience("All");
                }}
                className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Reset
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* JOB LIST */}

      <section className="bg-[#07111f] px-6 py-20">

        <div className="mx-auto max-w-7xl">


          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

            <div>

              <p className="text-sm text-slate-500">
                Explore available opportunities
              </p>

              <h2 className="mt-1 text-2xl font-bold text-white">
                {filteredJobs.length} Jobs Available
              </h2>

            </div>

          </div>


          {filteredJobs.length > 0 ? (

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {filteredJobs.map((job, index) => (

                <motion.div
                  key={job.id}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.05,
                  }}
                >

                  <JobCard job={job} />

                </motion.div>

              ))}

            </div>

          ) : (

            <div className="rounded-2xl border border-dashed border-slate-800 bg-[#0f1c2e] px-6 py-20 text-center">

              <div className="text-5xl">
                🔎
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                No jobs found
              </h3>

              <p className="mt-2 text-slate-500">
                Try changing your search or filters.
              </p>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Jobs;