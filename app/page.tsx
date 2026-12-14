import { RecentSongs } from "@/components/dashboard/recentsongs";
import { Events } from "@/components/dashboard/events";
import { Practice } from "@/components/dashboard/practice";
import { Notes } from "@/components/dashboard/notes";
import { Setlists } from "@/components/dashboard/setlists";
import { getSetlists } from "@/data/setlists";
import { getEvents } from "@/data/events";
import { getNotes } from "@/data/notes";
import { getSongs } from "@/data/songs";

export default async function Home() {
  const setlists = await getSetlists();
  const events = await getEvents();
  const notes = await getNotes();
  const songs = await getSongs();

  return (
    <main className="flex min-h-full flex-col bg-[#202A22] backdrop-blur-sm">
      <section className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Welcome to Greenroom Music
        </h1>
        <p className="mt-1 text-sm text-foreground/50">
          Here&apos;s what&apos;s happening with your music
        </p>
        <div className="events flex grid grid-cols-3 gap-4 py-5">
          <Events events={events}></Events>
          <Practice></Practice>
          <Notes notes={notes}></Notes>
        </div>
        <div className="grid flex-1 gap-4 lg:grid-cols-2">
          <RecentSongs songs={songs}></RecentSongs>
          <Setlists setlists={setlists}></Setlists>
        </div>
      </section>
    </main>
  );
}
