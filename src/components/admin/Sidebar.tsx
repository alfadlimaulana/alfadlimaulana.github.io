import { FileCode } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  const [openProjects, setOpenProjects] = useState<boolean>(false);

  const isProjectsActive = location.pathname.startsWith("/admin/projects");
  const isTechStackActive = location.pathname.startsWith("/admin/tech-stacks");

  return (
    <aside className="absolute left-0 top-0 z-[9999] flex h-screen w-72.5 -translate-x-full flex-col overflow-y-hidden border-r border-brand-white/10 bg-brand-blue duration-300 ease-linear lg:static lg:translate-x-0">
      <Link className="flex items-center gap-2 px-6 py-6" to="/">
        <img src={"/logo.png"} className="block w-8" alt="Logo" />
        <span className="text-sm font-bold tracking-tight">Alfadli Siddik</span>
      </Link>

      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="px-4 py-4 lg:px-6">
          <div>
            <h3 className="mb-4 ml-4 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/40">
              Menu
            </h3>

            <ul className="mb-6 flex flex-col gap-1">
              <li className="flex flex-col gap-1">
                <Link
                  onClick={() => setOpenProjects(!openProjects)}
                  className={`group relative flex items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    isProjectsActive
                      ? "bg-brand-white/5 text-brand-yellow"
                      : "text-brand-white/70 hover:bg-brand-white/5 hover:text-brand-yellow"
                  }`}
                  to="/admin"
                >
                  <FileCode width={18} height={18} />
                  Projects
                  <svg
                    className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current transition-transform ${
                      openProjects ? "rotate-180" : ""
                    }`}
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                      fill=""
                    />
                  </svg>
                </Link>

                {openProjects && (
                  <div className="overflow-hidden">
                    <ul className="flex flex-col gap-1 py-1 pl-11">
                      <li>
                        <Link
                          className="block rounded-lg px-3 py-2 text-sm font-light text-brand-white/50 transition-colors duration-200 hover:text-brand-yellow"
                          to="/admin/add"
                        >
                          Add Project
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </li>
              <li>
                <Link
                  className={`group relative flex items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    isTechStackActive
                      ? "bg-brand-white/5 text-brand-yellow"
                      : "text-brand-white/70 hover:bg-brand-white/5 hover:text-brand-yellow"
                  }`}
                  to="/admin/tech-stacks"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"></path>
                  </svg>
                  Tech Stack
                </Link>
              </li>
              <li className="mt-2 border-t border-brand-white/10 pt-2">
                <Link
                  className="group relative flex items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium text-brand-white/70 transition-colors duration-200 hover:bg-brand-white/5 hover:text-brand-yellow"
                  to="/"
                >
                  <svg
                    className="fill-current"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M6.10322 0.956299H2.53135C1.5751 0.956299 0.787598 1.7438 0.787598 2.70005V6.27192C0.787598 7.22817 1.5751 8.01567 2.53135 8.01567H6.10322C7.05947 8.01567 7.84697 7.22817 7.84697 6.27192V2.72817C7.8751 1.7438 7.0876 0.956299 6.10322 0.956299ZM6.60947 6.30005C6.60947 6.5813 6.38447 6.8063 6.10322 6.8063H2.53135C2.2501 6.8063 2.0251 6.5813 2.0251 6.30005V2.72817C2.0251 2.44692 2.2501 2.22192 2.53135 2.22192H6.10322C6.38447 2.22192 6.60947 2.44692 6.60947 2.72817V6.30005Z" />
                    <path d="M15.4689 0.956299H11.8971C10.9408 0.956299 10.1533 1.7438 10.1533 2.70005V6.27192C10.1533 7.22817 10.9408 8.01567 11.8971 8.01567H15.4689C16.4252 8.01567 17.2127 7.22817 17.2127 6.27192V2.72817C17.2127 1.7438 16.4252 0.956299 15.4689 0.956299ZM15.9752 6.30005C15.9752 6.5813 15.7502 6.8063 15.4689 6.8063H11.8971C11.6158 6.8063 11.3908 6.5813 11.3908 6.30005V2.72817C11.3908 2.44692 11.6158 2.22192 11.8971 2.22192H15.4689C15.7502 2.22192 15.9752 2.44692 15.9752 2.72817V6.30005Z" />
                    <path d="M6.10322 9.92822H2.53135C1.5751 9.92822 0.787598 10.7157 0.787598 11.672V15.2438C0.787598 16.2001 1.5751 16.9876 2.53135 16.9876H6.10322C7.05947 16.9876 7.84697 16.2001 7.84697 15.2438V11.7001C7.8751 10.7157 7.0876 9.92822 6.10322 9.92822ZM6.60947 15.272C6.60947 15.5532 6.38447 15.7782 6.10322 15.7782H2.53135C2.2501 15.7782 2.0251 15.5532 2.0251 15.272V11.7001C2.0251 11.4188 2.2501 11.1938 2.53135 11.1938H6.10322C6.38447 11.1938 6.60947 11.4188 6.60947 11.7001V15.272Z" />
                    <path d="M15.4689 9.92822H11.8971C10.9408 9.92822 10.1533 10.7157 10.1533 11.672V15.2438C10.1533 16.2001 10.9408 16.9876 11.8971 16.9876H15.4689C16.4252 16.9876 17.2127 16.2001 17.2127 15.2438V11.7001C17.2127 10.7157 16.4252 9.92822 15.4689 9.92822ZM15.9752 15.272C15.9752 15.5532 15.7502 15.7782 15.4689 15.7782H11.8971C11.6158 15.7782 11.3908 15.5532 11.3908 15.272V11.7001C11.3908 11.4188 11.6158 11.1938 11.8971 11.1938H15.4689C15.7502 11.1938 15.9752 11.4188 15.9752 11.7001V15.272Z" />
                  </svg>
                  Back to Home
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
