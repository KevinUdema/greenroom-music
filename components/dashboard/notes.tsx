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
    </section>
  );
}
