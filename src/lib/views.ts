import { mediaUrl, videoUrl } from "@/lib/media";

export type RoadView = "morning" | "afternoon" | "evening";

export type RoadViewDef = {
  id: RoadView;
  label: string;
  video: string;
  poster: string;
};

export const roadViews: RoadViewDef[] = [
  {
    id: "morning",
    label: "Morning",
    video: videoUrl("/truck/morning.mp4"),
    poster: mediaUrl("/truck/morning.jpg"),
  },
  {
    id: "afternoon",
    label: "Afternoon",
    video: videoUrl("/truck/afternoon.mp4"),
    poster: mediaUrl("/truck/afternoon.jpg"),
  },
  {
    id: "evening",
    label: "Evening",
    video: videoUrl("/truck/evening.mp4"),
    poster: mediaUrl("/truck/evening.jpg"),
  },
];
