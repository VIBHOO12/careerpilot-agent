import { HiSparkles } from "react-icons/hi2";

const WorkspaceHeader = () => {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#2A3C31] bg-[#18241C] px-8 py-5 shadow-lg">

      <div>
        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#CEF29D]">
            <HiSparkles className="text-2xl text-[#101C14]" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-[#F8FFF1]">
              CareerPilot AI
            </h1>

            <p className="text-sm text-gray-400">
              Your Intelligent Career Assistant powered by Agentic AI
            </p>
          </div>

        </div>
      </div>

      <div className="hidden lg:flex items-center gap-6">

        <div className="text-right">
          <p className="text-sm text-gray-400">
            Status
          </p>

          <p className="font-semibold text-[#7ED957]">
            ● AI Ready
          </p>
        </div>

        <div className="h-12 w-[1px] bg-[#2A3C31]" />

        <div className="text-right">
          <p className="text-sm text-gray-400">
            Active Model
          </p>

          <p className="font-semibold text-[#CEF29D]">
            Gemini 2.5 Flash
          </p>
        </div>

      </div>

    </div>
  );
};

export default WorkspaceHeader;