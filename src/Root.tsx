import { Composition } from "remotion";
import { MashaVideo } from "./MashaVideo";

export const RemotionRoot = () => (
  <Composition
    id="MashaZombie"
    component={MashaVideo}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      audioSrc: "/voiceover.mp3.mp3",
      scenes: [
        { text: "Ранним утром город замер",                              start: 0,   end: 90,  emoji: "🌅" },
        { text: "Маша смотрит в окно — по улице шаркают зомби",          start: 90,  end: 210, emoji: "🧟" },
        { text: "«Тихо… главное — не шуметь»",                           start: 210, end: 300, emoji: "🤫" },
        { text: "Грохот! Кастрюли падают — зомби поворачивают головы",   start: 300, end: 420, emoji: "🍳" },
        { text: "Рюкзак: вода, фонарик, батончик. Дверь скрипит…",       start: 420, end: 540, emoji: "🎒" },
        { text: "Сердце колотится, но всё стихает",                      start: 540, end: 600, emoji: "💓" },
        { text: "«Маша… сюда…» — соседка: «На крыше безопаснее»",        start: 600, end: 720, emoji: "👀" },
        { text: "Крадутся по лестнице. Снизу — рычание",                 start: 720, end: 810, emoji: "🪜" },
        { text: "Крыша. Ветер. Город пустой, но живой.\n«Окей… выживаем»", start: 810, end: 900, emoji: "🌆" },
      ],
    }}
  />
);
