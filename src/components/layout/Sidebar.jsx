import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiMessageSquare,
  FiFileText,
  FiMic,
  FiMap,
  FiInfo,
  FiCpu,
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

const menuItems = [
  {
    title: "Dashboard",
    path: "/",
    icon: <FiHome size={20} />,
  },
  {
    title: "Career Chat",
    path: "/chat",
    icon: <FiMessageSquare size={20} />,
  },
  {
    title: "Resume Review",
    path: "/resume",
    icon: <FiFileText size={20} />,
  },
  {
    title: "Interview Prep",
    path: "/interview",
    icon: <FiMic size={20} />,
  },
  {
    title: "Learning Roadmap",
    path: "/roadmap",
    icon: <FiMap size={20} />,
  },
  {
    title: "About",
    path: "/about",
    icon: <FiInfo size={20} />,
  },
];

const Sidebar = ({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) => {
  return (
    <>
      {/* ================= Mobile Sidebar ================= */}
      <aside
        className={`fixed lg:hidden top-0 left-0 z-40 h-screen w-72 bg-[var(--sidebar)] border-r border-[var(--border)] transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
          <div>
            <h1 className="text-xl font-bold text-[var(--primary)]">
              CareerPilot AI
            </h1>

            <p className="text-xs text-[var(--muted)] mt-1">
              Smart Career Assistant
            </p>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="text-xl text-[var(--text)]"
          >
            <FiX />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-300 ${
                  isActive
                    ? "bg-[var(--primary)] text-black font-semibold"
                    : "text-[var(--text)] hover:bg-[var(--card)]"
                }`
              }
            >
              {item.icon}
              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>

        {/* AI Card */}
        <div className="absolute bottom-5 left-4 right-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[var(--primary)] p-2 text-black">
                <FiCpu />
              </div>

              <div>
                <h3 className="font-semibold">Gemini AI</h3>
                <p className="text-xs text-[var(--muted)]">
                  Status : Ready
                </p>
              </div>
            </div>

            <div className="mt-4 h-2 rounded-full bg-[var(--border)] overflow-hidden">
              <div className="h-full w-full rounded-full bg-[var(--success)]"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* ================= Desktop Sidebar ================= */}

      <aside
        className={`hidden lg:flex flex-col justify-between border-r border-[var(--border)] bg-[var(--sidebar)] transition-all duration-300 ${
          collapsed ? "w-20" : "w-72"
        }`}
      >
        {/* Top */}
        <div>
          {/* Logo */}
          <div className="flex items-center justify-between p-5">
            {!collapsed && (
              <div>
                <h1 className="text-xl font-bold text-[var(--primary)]">
                  CareerPilot AI
                </h1>

                <p className="text-xs text-[var(--muted)] mt-1">
                  Smart Career Assistant
                </p>
              </div>
            )}

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="rounded-lg p-2 text-[var(--primary)] hover:bg-[var(--card)]"
            >
              {collapsed ? (
                <FiChevronRight />
              ) : (
                <FiChevronLeft />
              )}
            </button>
          </div>

          {/* Navigation */}

          <nav className="mt-5 px-3">
            {menuItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.path}
                className={({ isActive }) =>
                  `mb-2 flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-300 ${
                    isActive
                      ? "bg-[var(--primary)] text-black font-semibold"
                      : "text-[var(--text)] hover:bg-[var(--card)]"
                  }`
                }
              >
                {item.icon}

                {!collapsed && (
                  <span className="text-sm">
                    {item.title}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom */}

        <div className="p-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[var(--primary)] p-2 text-black">
                <FiCpu />
              </div>

              {!collapsed && (
                <div>
                  <h3 className="font-semibold">
                    Gemini AI
                  </h3>

                  <p className="text-xs text-[var(--muted)]">
                    Connected
                  </p>
                </div>
              )}
            </div>

            {!collapsed && (
              <>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                  <div className="h-full w-full rounded-full bg-[var(--success)]"></div>
                </div>

                <p className="mt-2 text-xs text-[var(--muted)]">
                  System Status : Online
                </p>
              </>
            )}
          </div>

          {!collapsed && (
            <p className="mt-4 text-center text-xs text-[var(--muted)]">
              Version 1.0
            </p>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;