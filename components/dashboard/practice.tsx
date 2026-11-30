import Image from "next/image";

export function Practice() {
  return (
    <section className="card flex flex-col rounded-lg border border-[#354B3B] bg-[#354B3B] p-5">
      <h1 className="pb-3 text-1xl font-semibold text-foreground sm:text-2xl">
        Practice this week!
      </h1>
      <div className="flex items-center gap-3 border-b border-[#E9EDE3]/20 pb-4 text-[#E9EDE3]">
        <Image
          src="/Icarus.jpg"
          alt="Stagebraeker logo"
          width={56}
          height={56}
          className="size-14 rounded-sm border border-[#E9EDE3]/30 object-cover"
        />
        <div>
          <p className="text-sm font-medium uppercase tracking-wider opacity-70">
            Stagebraeker
          </p>
          <h2 className="text-lg font-semibold">Weekly practice</h2>
        </div>
      </div>
      <div className="pt-4 text-[#E9EDE3]">
        <div className="flex items-center justify-between gap-2">
          <p className="font-medium">2 of 3 practices</p>
          <p className="text-sm opacity-70">This week</p>
        </div>
        <div
          role="progressbar"
          aria-label="Weekly practice goal"
          aria-valuemin={0}
          aria-valuemax={3}
          aria-valuenow={2}
          className="mt-3 h-2 overflow-hidden rounded-full bg-[#E9EDE3]/20"
        >
          <div className="h-full w-2/3 rounded-full bg-emerald-400" />
        </div>
        <p className="mt-2 text-sm opacity-70">
          One more session to hit your weekly goal.
        </p>
      </div>
    </section>
  );
}
