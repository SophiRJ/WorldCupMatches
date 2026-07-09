// Mapa selección -> código ISO (para banderas de flagcdn) + iniciales de respaldo.
const CODES: Record<string, string> = {
  "Qatar": "qa", "Ecuador": "ec", "England": "gb-eng", "Iran": "ir",
  "Argentina": "ar", "Saudi Arabia": "sa", "Denmark": "dk", "Tunisia": "tn",
  "Spain": "es", "Costa Rica": "cr", "Germany": "de", "Japan": "jp",
  "Morocco": "ma", "Croatia": "hr", "Brazil": "br", "Serbia": "rs",
  "Portugal": "pt", "Ghana": "gh", "Mexico": "mx", "France": "fr",
  "Netherlands": "nl", "United States": "us", "USA": "us", "Australia": "au",
  "Russia": "ru", "Iceland": "is", "Switzerland": "ch", "Panama": "pa",
  "Uruguay": "uy", "Belgium": "be", "Greece": "gr", "Colombia": "co",
  "Italy": "it", "Wales": "gb-wls", "Scotland": "gb-sct", "Poland": "pl",
  "Senegal": "sn", "South Korea": "kr", "Cameroon": "cm", "Nigeria": "ng",
  "Sweden": "se", "Chile": "cl", "Peru": "pe", "Egypt": "eg",
};

export function countryCode(team: string): string | null {
  return CODES[team.trim()] ?? null;
}

// Iniciales (hasta 3 letras) para el escudo de respaldo.
export function teamInitials(team: string): string {
  const clean = team.trim();
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 3).toUpperCase();
}

// Color determinista a partir del nombre (para el fondo del respaldo).
export function teamColor(team: string): string {
  let hash = 0;
  for (let i = 0; i < team.length; i++) hash = team.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 45%, 35%)`;
}
