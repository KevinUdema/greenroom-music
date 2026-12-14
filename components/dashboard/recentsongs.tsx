import SongEntry from "../songentry";
import type { Song } from "../../data/songs";

interface RecentSongsProps {
  songs: Song[];
}

export function RecentSongs({ songs }: RecentSongsProps) {
  return (
    <section className="flex flex-col card rounded-lg border border-[#3D4747] bg-[#303A3A] p-5">
      <h1 className="text-xl font-semibold text-foreground sm:text-2xl pb-3">
        Your Recent Songs
      </h1>
      <div className="flex examplesongs grid grid-cols-1 gap-4 ">
        {songs.map((song, index) => (
          <SongEntry
            key={`${song.band}-${song.name}-${index}`}
            title={song.name}
            band={song.band}
            status={song.status}
          />
        ))}
      </div>
    </section>
  );
}
