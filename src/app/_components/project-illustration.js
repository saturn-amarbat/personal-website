import Image from "next/image";
import { CloudSun, Wind } from "lucide-react";

function Forecast() {
  return (
    <>
      <CloudSun x={52} y={30} width={66} height={66} strokeWidth={1} />
      <Wind x={254} y={44} width={46} height={46} strokeWidth={1} />
      <path d="M12 120 Q64 114 104 96 T204 90 T348 88" stroke="var(--text)" strokeWidth={2}/>
      <path d="M12 134 Q98 112 158 124 T348 106" strokeDasharray="4 5"/>
      <circle cx={152} cy={84} r={5} fill="var(--text)" />
    </>
  );
}

function Board() {
  return (
    <g transform="translate(180 80) scale(1 .56) rotate(45) translate(-96 -96)">
      <pattern id="squares" width={48} height={48} patternUnits="userSpaceOnUse">
        <path d="M0 0h24v24H0zM24 24h24v24H24z" fill="#414141" stroke="none"/>
      </pattern>
      <rect width={192} height={192} fill="url(#squares)" />
      {[[12,60],[36,36],[84,84],[84,36],[132,36],[108,108],[60,156],[108,156],[156,108]].map(([x,y]) => (
        <circle key={x + "-" + y} cx={x} cy={y} r={9} fill={y < 100 ? "#858585" : "var(--text)"} stroke="#101111" strokeWidth={2}/>
      ))}
      <path d="M108 108L60 60" stroke="var(--text)" strokeDasharray="4 4" strokeWidth={2}/>
    </g>
  );
}

function Candles() {
  const levels = [124,116,121,104,89,94,63,44,54,68,60,72,76,61,42,34];
  return (
    <>
      {levels.map((y,i) => {
        const prev = levels[i-1] ?? 132;
        const top = Math.min(y,prev);
        const height = Math.abs(prev-y);
        return (
          <g key={i} transform={"translate(" + (30+i*20) + " " + top + ")"} stroke={y < prev ? "var(--text)" : "var(--muted)"}>
            <path d={"M0 -8V" + (height+8)} />
            <rect x={-5} width={10} height={height} fill={y < prev ? "var(--text)" : "#303030"} />
          </g>
        );
      })}
      <path d="M164 24l116 27M164 62l116 27" strokeDasharray="4 4" />
    </>
  );
}

export function ProjectIllustration({ id }) {
  return (
    <div className="media-viewport">
      {id === "stagecraft" ? (
        <Image className="media-content" src="/media/stagecraft.png" width={1024} height={698}
          alt="StageCraft marketplace search, rental filters and equipment listings" unoptimized />
      ) : (
        <svg className="media-content" viewBox="0 0 360 160" aria-hidden="true" fill="none" stroke="var(--muted)">
          {id === "castward" && <Forecast />}
          {id === "checkers2088" && <Board />}
          {id === "trade-ops" && <Candles />}
        </svg>
      )}
    </div>
  );
}
