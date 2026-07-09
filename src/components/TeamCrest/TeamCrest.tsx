import { useState } from "react";
import { countryCode, teamColor, teamInitials } from "../../utils/countryCode";
import styles from "./TeamCrest.module.css";

interface Props {
  team: string;
  size?: number;
}

// Escudo circular del equipo: bandera desde flagcdn con fallback a iniciales.
export function TeamCrest({ team, size = 64 }: Props) {
  const code = countryCode(team);
  const [failed, setFailed] = useState(false);
  const showFlag = code && !failed;

  return (
    <div className={styles.crest} style={{ width: size, height: size }}>
      {showFlag ? (
        <img
          className={styles.img}
          src={`https://flagcdn.com/w160/${code}.png`}
          alt={team}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={styles.initials} style={{ background: teamColor(team) }}>
          {teamInitials(team)}
        </span>
      )}
    </div>
  );
}
