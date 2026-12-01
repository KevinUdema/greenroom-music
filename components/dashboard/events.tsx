import Image from "next/image";
import type { Event } from "@/data/events";

interface EventsProps {
  events: Event[];
}

export function Events({ events }: EventsProps) {
  return (
    <section className="card flex flex-col rounded-lg border border-[#3A4B40] bg-[#2D4035] p-5">
      <h1 className="pb-3 text-1xl font-semibold text-foreground sm:text-2xl">
        Upcoming events!
      </h1>
      <ul className="text-[#E9EDE3]">
        {events.map((event, index) => {
          const date = new Date(`${event.date}T12:00:00`);
          const formattedDate = new Intl.DateTimeFormat("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }).format(date);

          return (
            <li
              key={`${event.date}-${event.time}-${index}`}
              className="border-b border-[#E9EDE3]/15 py-3 last:border-b-0 last:pb-0 first:pt-0"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold">
                    {event.location}
                  </h2>
                  <time
                    dateTime={event.date}
                    className="mt-1 block text-xs uppercase tracking-wider text-[#E9EDE3]/60"
                  >
                    {formattedDate}
                  </time>
                </div>
                <time
                  dateTime={`${event.date}T${event.time}`}
                  className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#202A22] px-3 py-1.5 text-sm font-medium text-[#E9EDE3]/80"
                >
                  <Image
                    src="/icons/clock.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                  {event.time}
                </time>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
