import {
  FiFileText,
  FiMic,
  FiMap,
  FiMessageSquare,
  FiArrowRight,
  FiCpu,
  FiTrendingUp,
  FiClock,
} from "react-icons/fi";
import { motion } from "framer-motion";

const features = [
  {
    title: "Resume Review",
    description: "Analyze your resume and improve your ATS score.",
    icon: <FiFileText size={28} />,
    color: "bg-lime-300",
  },
  {
    title: "Career Chat",
    description: "Ask AI anything about jobs, skills or interviews.",
    icon: <FiMessageSquare size={28} />,
    color: "bg-cyan-300",
  },
  {
    title: "Interview Prep",
    description: "Practice technical and HR interviews with AI.",
    icon: <FiMic size={28} />,
    color: "bg-amber-300",
  },
  {
    title: "Learning Roadmap",
    description: "Generate a personalized learning roadmap.",
    icon: <FiMap size={28} />,
    color: "bg-pink-300",
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">

      {/* Hero */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="mb-3 text-sm font-medium text-[var(--primary)]">
              AI Career Platform
            </p>

            <h1 className="text-4xl font-bold leading-tight">
              Build Your Dream Career with
              <span className="text-[var(--primary)]">
                {" "}
                CareerPilot AI
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              Resume analysis, interview preparation, AI career guidance
              and personalized learning—all in one intelligent platform.
            </p>

            <div className="mt-8 flex gap-4">

              <button className="rounded-xl bg-[var(--primary)] px-6 py-3 font-semibold text-black transition hover:scale-105">
                Get Started
              </button>

              <button className="rounded-xl border border-[var(--border)] px-6 py-3 transition hover:bg-[var(--sidebar)]">
                Learn More
              </button>

            </div>

          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-[var(--sidebar)] p-6 w-full max-w-sm">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-[var(--primary)] p-3 text-black">
                <FiCpu size={26} />
              </div>

              <div>

                <h3 className="font-semibold">
                  AI Engine
                </h3>

                <p className="text-sm text-[var(--muted)]">
                  Gemini Ready
                </p>

              </div>

            </div>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between">
                <span className="text-[var(--muted)]">
                  Status
                </span>

                <span className="font-medium text-green-400">
                  Online
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[var(--muted)]">
                  Response
                </span>

                <span>~1.2 sec</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[var(--muted)]">
                  Version
                </span>

                <span>v1.0</span>
              </div>

            </div>

          </div>

        </div>

      </motion.div>

      {/* Feature Cards */}

      <section>

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            AI Tools
          </h2>

          <button className="flex items-center gap-2 text-[var(--primary)] hover:gap-3 transition-all">
            Explore
            <FiArrowRight />
          </button>

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {features.map((item) => (

            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              key={item.title}
              className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 transition hover:border-[var(--primary)]"
            >

              <div
                className={`inline-flex rounded-2xl p-4 ${item.color} text-black`}
              >
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm text-[var(--muted)]">
                {item.description}
              </p>

              <button className="mt-6 flex items-center gap-2 text-[var(--primary)]">
                Open
                <FiArrowRight />
              </button>

            </motion.div>

          ))}

        </div>

      </section>

      {/* Bottom Section */}

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Activity */}

        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6">

          <h2 className="mb-6 text-xl font-bold">
            Recent Activity
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-4">

              <FiTrendingUp
                className="text-[var(--primary)]"
                size={22}
              />

              <div>

                <p>Start your first resume analysis.</p>

                <small className="text-[var(--muted)]">
                  No activity yet
                </small>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <FiClock
                className="text-[var(--accent)]"
                size={22}
              />

              <div>

                <p>Practice your first interview.</p>

                <small className="text-[var(--muted)]">
                  AI feedback will appear here.
                </small>

              </div>

            </div>

          </div>

        </div>

        {/* Tips */}

        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6">

          <h2 className="mb-6 text-xl font-bold">
            Career Tip of the Day
          </h2>

          <div className="rounded-2xl bg-[var(--sidebar)] p-5">

            <p className="leading-8 text-[var(--muted)]">
              Recruiters spend only a few seconds reviewing a resume.
              Keep it concise, quantify your achievements, and tailor it
              to each job description for the best results.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;