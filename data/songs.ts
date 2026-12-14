export type SongStatus = "In Progress" | "Completed" | "Not Started";


export interface Song {
  name: string;
  band: string;
  status: SongStatus;
}

const Songs: Song[] = [
  {
    name: "Executioners",
    band: "Stagebraeker",
    status: "Completed",
  },{
    name: "Medusa",
    band: "Stagebraeker",
    status: "In Progress",
  },{
    name: "White Lies",
    band: "Stagebraeker",
    status: "Not Started",
  },

];

export async function getSongs(): Promise<Song[]> {
  return Songs;
}
