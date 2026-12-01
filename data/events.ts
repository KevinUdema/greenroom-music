export interface Event {
  location: string;
  date: string;
  time: string;
}

const events: Event[] = [
  {
    location: "Winschoten",
    date: "2026-11-18",
    time: "20:15",
  },
  {
    location: "Winschoten",
    date: "2026-11-18",
    time: "20:15",
  },
  {
    location: "Winschoten",
    date: "2026-11-18",
    time: "20:15",
  },
];

export async function getEvents(): Promise<Event[]> {
  return events;
}
