import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  CircleHelp,
  Moon,
  Snowflake,
  Sun,
} from 'lucide-react'

const ICONS = {
  clear: { day: Sun, night: Moon },
  'partly-cloudy': { day: CloudSun, night: CloudMoon },
  cloud: { day: Cloud, night: Cloud },
  fog: { day: CloudFog, night: CloudFog },
  drizzle: { day: CloudDrizzle, night: CloudDrizzle },
  rain: { day: CloudRain, night: CloudRain },
  snow: { day: CloudSnow, night: CloudSnow },
  snowflake: { day: Snowflake, night: Snowflake },
  storm: { day: CloudLightning, night: CloudLightning },
  unknown: { day: CircleHelp, night: CircleHelp },
}

/** Decorative by default: the condition text is always shown next to it. */
export default function WeatherIcon({ icon, isDay = true, size = 24, strokeWidth = 1.75 }) {
  const Icon = (ICONS[icon] ?? ICONS.unknown)[isDay === false ? 'night' : 'day']
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" />
}
