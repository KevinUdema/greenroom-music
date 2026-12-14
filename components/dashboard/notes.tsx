import Link from "next/link";
import Image from "next/image";

export function Notes() {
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
          className="min-w-0 h-10 p-2 flex-1 rounded border border-[#66705F] p-1 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#66705F]"
        />
        <button
          type="button"
          aria-label="Add note"
          className="rounded h-10 w-10 p-0 inline-flex items-cetner justify-center border border-[#66705F] bg-[#202A22] text-[#E9EDE3] transition-colors hover:bg-[#66705F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9EDE3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#354B3B] cursor-pointer"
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
    </section>
  );
}
