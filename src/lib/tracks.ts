import { mediaUrl } from "@/lib/media";

export type Track = {
  id: string;
  title: string;
  /** Optional so a song can be added before its film/year is known. */
  film?: string;
  year?: number;
  artist?: string;
  /** Duration in seconds, probed from the source file. */
  duration: number;
  src: string;
};

export const tracks: Track[] = [
  {
    id: "dekha-ek-khwab",
    title: "Dekha Ek Khwab",
    film: "Silsila",
    year: 1981,
    artist: "Kishore Kumar, Lata Mangeshkar",
    duration: 267,
    src: mediaUrl("/music/01-dekha-ek-khwab.mp3"),
  },
  {
    id: "mere-sapno-ki-rani",
    title: "Mere Sapno Ki Rani",
    film: "Aradhana",
    year: 1969,
    artist: "Kishore Kumar",
    duration: 431,
    src: mediaUrl("/music/02-mere-sapno-ki-rani.mp3"),
  },
  {
    id: "kya-hua-tera-wada",
    title: "Kya Hua Tera Wada",
    film: "Hum Kisise Kum Nahin",
    year: 1977,
    artist: "Mohammed Rafi",
    duration: 275,
    src: mediaUrl("/music/03-kya-hua-tera-wada.mp3"),
  },
  {
    id: "meri-pyari-bindu",
    title: "Meri Pyari Bindu",
    film: "Padosan",
    year: 1968,
    artist: "Kishore Kumar",
    duration: 204,
    src: mediaUrl("/music/04-meri-pyari-bindu.mp3"),
  },
  {
    id: "o-mere-dil-ke-chain",
    title: "O Mere Dil Ke Chain",
    film: "Mere Jeevan Saathi",
    year: 1972,
    artist: "Kishore Kumar",
    duration: 274,
    src: mediaUrl("/music/05-o-mere-dil-ke-chain.mp3"),
  },
  {
    id: "panna-ki-tamanna-hai",
    title: "Panna Ki Tamanna Hai",
    film: "Heera Panna",
    year: 1973,
    artist: "Kishore Kumar, Lata Mangeshkar",
    duration: 367,
    src: mediaUrl("/music/06-panna-ki-tamanna-hai.mp3"),
  },
  {
    id: "tere-bina-dil-lagta-nahi",
    title: "Tere Bina Dil Lagta Nahi",
    film: "Deewana Mastana",
    year: 1997,
    artist: "Alka Yagnik, Vinod Rathod, Udit Narayan",
    duration: 158,
    src: mediaUrl("/music/07-tere-bina-dil-lagta-nahi.mp3"),
  },
  {
    id: "mere-rang-mein-rangne-wali",
    title: "Mere Rang Mein Rangne Wali",
    film: "Maine Pyar Kiya",
    year: 1989,
    artist: "S. P. Balasubrahmanyam",
    duration: 413,
    src: mediaUrl("/music/08-mere-rang-mein-rangne-wali.mp3"),
  },
  {
    id: "ek-ajnabee-haseena-se",
    title: "Ek Ajnabee Haseena Se",
    film: "Ajnabee",
    year: 1974,
    artist: "Kishore Kumar",
    duration: 477,
    src: mediaUrl("/music/09-ek-ajnabee-haseena-se.mp3"),
  },
  {
    id: "chunnari-chunnari",
    title: "Chunnari Chunnari",
    film: "Biwi No.1",
    year: 1999,
    artist: "Abhijeet Bhattacharya, Anuradha Sriram",
    duration: 301,
    src: mediaUrl("/music/10-chunnari-chunnari.mp3"),
  },
  {
    id: "main-nikla-gaddi-leke",
    title: "Main Nikla Gaddi Leke",
    film: "Gadar: Ek Prem Katha",
    year: 2001,
    artist: "Udit Narayan",
    duration: 336,
    src: mediaUrl("/music/11-main-nikla-gaddi-leke.mp3"),
  },
  {
    id: "main-toh-raste-se-ja-raha-tha",
    title: "Main Toh Raste Se Ja Raha Tha",
    film: "Coolie No.1",
    year: 1995,
    artist: "Kumar Sanu, Alka Yagnik",
    duration: 212,
    src: mediaUrl("/music/12-main-toh-raste-se-ja-raha-tha.mp3"),
  },
  {
    id: "odhani-odh-ke-nachu",
    title: "Odhani Odh Ke Nachu",
    film: "Tere Naam",
    year: 2003,
    artist: "Udit Narayan, Alka Yagnik",
    duration: 409,
    src: mediaUrl("/music/13-odhani-odh-ke-nachu.mp3"),
  },
];

/** "Silsila · 1981", or "" when the metadata is missing. */
export function trackMeta(track: Track) {
  return [track.film, track.year ? String(track.year) : null]
    .filter(Boolean)
    .join(" · ");
}

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}
