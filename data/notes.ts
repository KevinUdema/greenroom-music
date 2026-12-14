export interface Note {
  noteText: string;
  date: string;
  song: string;
}

const Notes: Note[] = [
  {
    noteText: "Change the bassline in the chorus slightly to lock in better with the drums.",
    date: "2026-11-18",
    song: "Medusa",
  },  {
    noteText: "Make the breakdown more technical and add some other notes to it.",
    date: "2026-11-18",
    song: "Icarus",
  }

];

export async function getNotes(): Promise<Note[]> {
  return Notes;
}
