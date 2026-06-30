import {
  FiMenu,
  FiBell,
  FiMoon,
  FiSearch,
  FiCpu,
} from "react-icons/fi";

const Navbar = ({
  collapsed,
  setCollapsed,
  setMobileOpen,
}) => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">

      <div className="flex h-20 items-center justify-between px-6">

        {/* Left */}

        <div className="flex items-center gap-4">

          {/* Mobile Menu */}

          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-xl p-2 hover:bg-[var(--card)] lg:hidden"
          >
            <FiMenu size={22} />
          </button>

          {/* Desktop Collapse */}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-xl p-2 hover:bg-[var(--card)] lg:block"
          >
            <FiMenu size={20} />
          </button>

          <div>
            <h2 className="text-xl font-bold">
              Welcome Back 👋
            </h2>

            <p className="text-sm text-[var(--muted)]">
              {today}
            </p>
          </div>

        </div>

        {/* Center */}

        <div className="hidden w-full max-w-xl lg:flex">

          <div className="relative w-full">

            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              size={18}
            />

            <input
              type="text"
              placeholder="Ask CareerPilot AI anything..."
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] py-3 pl-12 pr-4 outline-none transition-all focus:border-[var(--primary)]"
            />

          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-4">

          {/* AI Status */}

          <div className="hidden items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 md:flex">

            <FiCpu
              className="text-green-400"
              size={16}
            />

            <span className="text-sm text-green-400">
              AI Ready
            </span>

          </div>

          {/* Theme */}

          <button
            className="rounded-xl bg-[var(--card)] p-3 transition hover:scale-105"
          >
            <FiMoon />
          </button>

          {/* Notification */}

          <button
            className="relative rounded-xl bg-[var(--card)] p-3 transition hover:scale-105"
          >
            <FiBell />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--accent)]"></span>

          </button>

          {/* Profile */}

          <div className="flex items-center gap-3 rounded-2xl bg-[var(--card)] px-3 py-2">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary)] text-lg font-bold text-black">
              G
            </div>

            <div className="hidden lg:block">

              <h3 className="text-sm font-semibold">
                Vibhoo
              </h3>

              <p className="text-xs text-[var(--muted)]">
                AI Developer
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Navbar;