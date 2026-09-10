export type GalleryPhoto = {
  id: string;
  src: string;
  name: string;
};

export const GALLERY: GalleryPhoto[] = [
  { id: "cafe", src: "/gallery/cafe.jpg", name: "Cafe" },
  { id: "boat", src: "/gallery/boat.jpg", name: "Boat" },
  { id: "kite", src: "/gallery/kite.jpg", name: "Kite" },
];

export type MusicTrack = {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover: string;
  album?: string;
  href?: string;
};

/** Soft ambient / instrumental previews only — no songs. */
export const TRACKS: MusicTrack[] = [
  {
    id: "soft-piano",
    title: "Soft Piano",
    artist: "Upbeat Study Music",
    album: "Soft Tunes",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d6/d8/5e/d6d85ee7-3b5c-0a9f-413c-d19da5afaf90/mzaf_6425460723771737557.plus.aac.p.m4a",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/cc/86/4a/cc864a14-4c99-298b-5b18-7762c87cb014/23864.jpg/600x600bb.jpg",
  },
  {
    id: "calm-piano",
    title: "Calm Piano",
    artist: "Soothing Piano",
    album: "Soft Tunes",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/9b/2b/63/9b2b639b-41ab-5b17-c214-4e4a9c7fa93f/mzaf_3236195423555268919.plus.aac.p.m4a",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/00/42/db/0042dba1-c9df-d044-6ddb-9ba55ca997a5/4680960555015.jpg/600x600bb.jpg",
  },
  {
    id: "soft-ambient",
    title: "Soft Ambient",
    artist: "Zen Music Garden",
    album: "Soft Tunes",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/36/fd/1c/36fd1cd3-bd90-39ce-2b35-48f408029de3/mzaf_7183099672906693878.plus.aac.p.m4a",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d9/a0/82/d9a08264-35ff-9662-191e-7dd7f3f8dc5e/5063863676541_cover.jpg/600x600bb.jpg",
  },
  {
    id: "coffee-break",
    title: "Coffee Break",
    artist: "FM STAR",
    album: "Soft Tunes",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f6/6f/c3/f66fc389-74df-5b3d-a521-e3e973a17ade/mzaf_8719818730949209327.plus.aac.p.m4a",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5c/ec/98/5cec981a-53c1-aa7b-59dd-95c0f921921d/4550759792948_cover.png/600x600bb.jpg",
  },
];

export const RESUME_FILE = {
  id: "resume",
  name: "Rattan_RR.pdf",
  href: "/files/Rattan_RR.pdf",
};

export type WeatherSnap = {
  temp: number;
  code: number;
  place: string;
  wind: number;
  humidity: number;
  high: number;
  low: number;
};

export function weatherLabel(code: number) {
  if (code <= 1) return "Clear";
  if (code <= 3) return "Cloud";
  if (code <= 48) return "Fog";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Showers";
  return "Storm";
}

export const FALLBACK_WEATHER: WeatherSnap = {
  temp: 24,
  code: 1,
  place: "Mohali",
  wind: 8,
  humidity: 48,
  high: 31,
  low: 19,
};

export const MOHALI = { lat: 30.7046, lon: 76.7179, place: "Mohali" };

export async function fetchWeather(
  lat = MOHALI.lat,
  lon = MOHALI.lon,
  place = MOHALI.place
): Promise<WeatherSnap> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m` +
    `&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("weather");
  const data = await res.json();
  const current = data.current ?? data.current_weather ?? {};
  const daily = data.daily ?? {};
  return {
    temp: Math.round(
      current.temperature_2m ?? current.temperature ?? FALLBACK_WEATHER.temp
    ),
    code: current.weather_code ?? current.weathercode ?? 1,
    place,
    wind: Math.round(
      current.wind_speed_10m ?? current.windspeed ?? FALLBACK_WEATHER.wind
    ),
    humidity: Math.round(
      current.relative_humidity_2m ?? FALLBACK_WEATHER.humidity
    ),
    high: Math.round(daily.temperature_2m_max?.[0] ?? FALLBACK_WEATHER.high),
    low: Math.round(daily.temperature_2m_min?.[0] ?? FALLBACK_WEATHER.low),
  };
}
