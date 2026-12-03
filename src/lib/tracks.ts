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
  /** Square album art printed on the spinning disc. */
  cover?: string;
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
    cover: mediaUrl("/covers/01-dekha-ek-khwab.jpg"),
  },
  {
    id: "mere-sapno-ki-rani",
    title: "Mere Sapno Ki Rani",
    film: "Aradhana",
    year: 1969,
    artist: "Kishore Kumar",
    duration: 431,
    src: mediaUrl("/music/02-mere-sapno-ki-rani.mp3"),
    cover: mediaUrl("/covers/02-mere-sapno-ki-rani.jpg"),
  },
  {
    id: "kya-hua-tera-wada",
    title: "Kya Hua Tera Wada",
    film: "Hum Kisise Kum Nahin",
    year: 1977,
    artist: "Mohammed Rafi",
    duration: 275,
    src: mediaUrl("/music/03-kya-hua-tera-wada.mp3"),
    cover: mediaUrl("/covers/03-kya-hua-tera-wada.jpg"),
  },
  {
    id: "meri-pyari-bindu",
    title: "Meri Pyari Bindu",
    film: "Padosan",
    year: 1968,
    artist: "Kishore Kumar",
    duration: 204,
    src: mediaUrl("/music/04-meri-pyari-bindu.mp3"),
    cover: mediaUrl("/covers/04-meri-pyari-bindu.jpg"),
  },
  {
    id: "o-mere-dil-ke-chain",
    title: "O Mere Dil Ke Chain",
    film: "Mere Jeevan Saathi",
    year: 1972,
    artist: "Kishore Kumar",
    duration: 274,
    src: mediaUrl("/music/05-o-mere-dil-ke-chain.mp3"),
    cover: mediaUrl("/covers/05-o-mere-dil-ke-chain.jpg"),
  },
  {
    id: "panna-ki-tamanna-hai",
    title: "Panna Ki Tamanna Hai",
    film: "Heera Panna",
    year: 1973,
    artist: "Kishore Kumar, Lata Mangeshkar",
    duration: 367,
    src: mediaUrl("/music/06-panna-ki-tamanna-hai.mp3"),
    cover: mediaUrl("/covers/06-panna-ki-tamanna-hai.jpg"),
  },
  {
    id: "tere-bina-dil-lagta-nahi",
    title: "Tere Bina Dil Lagta Nahi",
    film: "Deewana Mastana",
    year: 1997,
    artist: "Alka Yagnik, Vinod Rathod, Udit Narayan",
    duration: 158,
    src: mediaUrl("/music/07-tere-bina-dil-lagta-nahi.mp3"),
    cover: mediaUrl("/covers/07-tere-bina-dil-lagta-nahi.jpg"),
  },
  {
    id: "mere-rang-mein-rangne-wali",
    title: "Mere Rang Mein Rangne Wali",
    film: "Maine Pyar Kiya",
    year: 1989,
    artist: "S. P. Balasubrahmanyam",
    duration: 413,
    src: mediaUrl("/music/08-mere-rang-mein-rangne-wali.mp3"),
    cover: mediaUrl("/covers/08-mere-rang-mein-rangne-wali.jpg"),
  },
  {
    id: "ek-ajnabee-haseena-se",
    title: "Ek Ajnabee Haseena Se",
    film: "Ajnabee",
    year: 1974,
    artist: "Kishore Kumar",
    duration: 477,
    src: mediaUrl("/music/09-ek-ajnabee-haseena-se.mp3"),
    cover: mediaUrl("/covers/09-ek-ajnabee-haseena-se.jpg"),
  },
  {
    id: "chunnari-chunnari",
    title: "Chunnari Chunnari",
    film: "Biwi No.1",
    year: 1999,
    artist: "Abhijeet Bhattacharya, Anuradha Sriram",
    duration: 301,
    src: mediaUrl("/music/10-chunnari-chunnari.mp3"),
    cover: mediaUrl("/covers/10-chunnari-chunnari.jpg"),
  },
  {
    id: "main-nikla-gaddi-leke",
    title: "Main Nikla Gaddi Leke",
    film: "Gadar: Ek Prem Katha",
    year: 2001,
    artist: "Udit Narayan",
    duration: 336,
    src: mediaUrl("/music/11-main-nikla-gaddi-leke.mp3"),
    cover: mediaUrl("/covers/11-main-nikla-gaddi-leke.jpg"),
  },
  {
    id: "main-toh-raste-se-ja-raha-tha",
    title: "Main Toh Raste Se Ja Raha Tha",
    film: "Coolie No.1",
    year: 1995,
    artist: "Kumar Sanu, Alka Yagnik",
    duration: 212,
    src: mediaUrl("/music/12-main-toh-raste-se-ja-raha-tha.mp3"),
    cover: mediaUrl("/covers/12-main-toh-raste-se-ja-raha-tha.jpg"),
  },
  {
    id: "odhani-odh-ke-nachu",
    title: "Odhani Odh Ke Nachu",
    film: "Tere Naam",
    year: 2003,
    artist: "Udit Narayan, Alka Yagnik",
    duration: 409,
    src: mediaUrl("/music/13-odhani-odh-ke-nachu.mp3"),
    cover: mediaUrl("/covers/13-odhani-odh-ke-nachu.jpg"),
  },
  {
    id: "aaye-ho-meri-zindagi-mein",
    title: "Aaye Ho Meri Zindagi Mein",
    film: "Raja Hindustani",
    year: 1996,
    artist: "Alka Yagnik",
    duration: 308,
    src: mediaUrl("/music/14-aaye-ho-meri-zindagi-mein.mp3"),
    cover: mediaUrl("/covers/14-aaye-ho-meri-zindagi-mein.jpg"),
  },
  {
    id: "chori-chori-dil-tera",
    title: "Chori Chori Dil Tera",
    film: "Phool Aur Angaar",
    year: 1993,
    artist: "Kumar Sanu, Sujata Goswamy",
    duration: 279,
    src: mediaUrl("/music/15-chori-chori-dil-tera.mp3"),
    cover: mediaUrl("/covers/15-chori-chori-dil-tera.jpg"),
  },
  {
    id: "mujhse-mohabbat-ka-izhaar",
    title: "Mujhse Mohabbat Ka Izhaar",
    film: "Hum Hain Rahi Pyar Ke",
    year: 1993,
    artist: "Kumar Sanu, Alka Yagnik",
    duration: 300,
    src: mediaUrl("/music/16-mujhse-mohabbat-ka-izhaar.mp3"),
    cover: mediaUrl("/covers/16-mujhse-mohabbat-ka-izhaar.jpg"),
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
