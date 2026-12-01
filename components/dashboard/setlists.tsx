import type { Setlist } from "@/data/setlists";

interface SetlistsProps {
  setlists: Setlist[];
}

export function Setlists({ setlists }: SetlistsProps) {
  return (
    <section className="card flex flex-col rounded-lg border border-[#3D4747] bg-[#303A3A] p-5">
      <h1 className="pb-3 text-1xl font-semibold text-foreground sm:text-2xl">
        Your Setlists
      </h1>
      <div className="flex flex-col gap-2 text-[#E9EDE3]">
        {setlists.map((setlist) => {
          const eventDate = new Date(`${setlist.eventDate}T12:00:00`);
          const formattedDate = new Intl.DateTimeFormat("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }).format(eventDate);

          return (
            <details
              key={`${setlist.name}-${setlist.eventDate}`}
              className="group rounded-lg border border-[#E9EDE3]/10 bg-[#202A22]/50"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h2 className="truncate text-lg font-semibold">
                    {setlist.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#E9EDE3]/60">
                    {setlist.eventLocation} · {formattedDate}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="rounded-full bg-[#303A3A] px-3 py-1 text-xs font-medium text-[#E9EDE3]/80">
                    {setlist.songs.length} songs
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex size-6 items-center justify-center rounded-full bg-[#303A3A] text-base leading-none text-[#E9EDE3]/70"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">-</span>
                  </span>
                </div>
              </summary>
              <ol className="mx-4 border-t border-[#E9EDE3]/15 py-2">
                {setlist.songs.map((song, index) => (
                  <li
                    key={song}
                    className="flex items-center gap-3 py-1.5 text-sm"
                  >
                    <span className="font-mono text-xs text-emerald-300/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{song}</span>
                  </li>
                ))}
              </ol>
            </details>
          );
        })}
      </div>
    </section>
  );
}
