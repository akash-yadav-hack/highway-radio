import { mediaUrl, videoUrl } from "@/lib/media";

export type RoadView = "morning" | "afternoon" | "evening";

export type RoadViewDef = {
  id: RoadView;
  label: string;
  hours: string;
  hint: string;
  video: string;
  poster: string;
};

export const roadViews: RoadViewDef[] = [
  {
    id: "morning",
    label: "Morning",
    hours: "5 am – 12 pm",
    hint: "first light",
    video: videoUrl("/truck/morning.mp4"),
    poster: mediaUrl("/truck/morning.jpg"),
  },
  {
    id: "afternoon",
    label: "Afternoon",
    hours: "12 pm – 5 pm",
    hint: "open highway",
    video: videoUrl("/truck/afternoon.mp4"),
    poster: mediaUrl("/truck/afternoon.jpg"),
  },
  {
    id: "evening",
    label: "Evening",
    hours: "5 pm – 5 am",
    hint: "headlights on",
    video: videoUrl("/truck/evening.mp4"),
    poster: mediaUrl("/truck/evening.jpg"),
  },
];

export function getRoadView(id: RoadView) {
  return roadViews.find((view) => view.id === id) ?? roadViews[0];
}

export function viewForHour(hour: number): RoadView {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  return "evening";
}

export function currentRoadView(date = new Date()) {
  return viewForHour(date.getHours());
}
