import Link from "next/link";
import Image from "next/image";
import type { Note } from "@/data/notes";

interface NotesProps {
  notes: Note[];
}

export function Notes({ notes }: NotesProps) {
  const recentNotes = [...notes]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 2);
  return (
    <section className="card flex flex-col rounded-lg border border-[#354B3B] bg-[#354B3B] p-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground sm:text-2xl">
          Notes
        </h1>
        {/* TODO: Change link to notes page when it exists */}
        <Link
          href="/"
          aria-label="Open notes"
          className="flex items-center gap-2 rounded-full bg-[#202A22] border-[#66705F] border-2 px-3 py-2 text-[#E9EDE3] hover:bg-[#66705F]"
        >
          Open notes
          <Image
            src="/icons/arrow-right.svg"
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
          />
        </Link>
      </div>
      <div className="my-2 flex items-center gap-2">
        <input
          type="text"
          placeholder="Add note..."
          className="h-10 min-w-0 flex-1 rounded border border-[#66705F] bg-[#202A22] px-4 text-sm text-[#E9EDE3] shadow-inner transition-colors placeholder:text-[#b9c9bf] focus:border-[#b9c9bf] focus:outline-none focus:ring-2 focus:ring-[#b9c9bf]/30"
        />
        <button
          type="button"
          aria-label="Add note"
          className="rounded h-10 w-10 p-0 inline-flex items-center justify-center border border-[#66705F] bg-[#202A22] text-[#E9EDE3] transition-colors hover:bg-[#66705F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9EDE3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#354B3B] cursor-pointer"
        >
          <Image
            src="/icons/send.svg"
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
          />
        </button>
      </div>
      <ul className="my-2 flex w-full flex-col gap-2">
        {recentNotes.map((note, index) => {
          const date = new Date(`${note.date}T12:00:00`);
          const formattedDate = new Intl.DateTimeFormat("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }).format(date);

          return (
            <li
              key={`${note.date}-${note.song}-${index}`}
              className="flex h-24 w-full flex-col rounded-lg border border-[#66705F] bg-[#202A22] p-3 text-sm text-[#E9EDE3]"
            >
              <p className="line-clamp-2">{note.noteText}</p>
              <span className="mt-auto pt-2 text-xs font-medium text-[#b9c9bf]">
                {note.song} ·{" "}
                <time dateTime={note.date}>{formattedDate}</time>{" "}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
