export interface Setlist {
  name: string;
  eventLocation: string;
  eventDate: string;
  songs: string[];
}

const setlists: Setlist[] = [
  {
    name: "Winschoten Set",
    eventLocation: "Winschoten",
    eventDate: "2026-11-18",
    songs: ["Executioners", "Medusa", "White Lies", "The Northstar"],
  },
  {
    name: "Winschoten Set 2",
    eventLocation: "Winschoten",
    eventDate: "2026-11-18",
    songs: ["Executioners", "Medusa", "White Lies", "The Northstar"],
  },
];

export async function getSetlists(): Promise<Setlist[]> {
  return setlists;
}
