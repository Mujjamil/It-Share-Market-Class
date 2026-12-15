import React from "react";
import { ShoppingBag, ShieldCheck } from "lucide-react";

function Ticket() {
  return (
    <>
      <rect x="30" y="16" width="260" height="148" rx="14" fill="white" />
      <ShoppingBag x="49" y="32" size={18} color="#07854d" />
      <text x="76" y="46" fontSize="15" fontWeight="520">
        Sample buy order
      </text>
      <path d="M49 59H271M160 70V105" stroke="#e1eae6" />
      <g fill="#576b62" fontSize="12">
        <text x="50" y="81">
          Quantity
        </text>
        <text x="181" y="81">
          Limit price
        </text>
      </g>
      <g fontSize="16" fontWeight="490">
        <text x="50" y="102">
          10 shares
        </text>
        <text x="181" y="102">
          ₹250
        </text>
      </g>
      <rect x="47" y="117" width="226" height="34" rx="8" fill="#087849" />
      <g fill="white" fontSize="14">
        <text x="60" y="139">
          Order value
        </text>
        <text x="260" y="139" textAnchor="end">
          ₹2,500
        </text>
      </g>
    </>
  );
}

function Chart({ breakout }) {
  const points = breakout
    ? [
        132, 119, 98, 106, 87, 75, 93, 112, 102, 86, 74, 83, 94, 79, 67, 43, 52,
        37, 24,
      ]
    : [
        101, 83, 61, 46, 63, 71, 97, 113, 133, 109, 116, 94, 77, 53, 44, 55, 81,
        96, 83, 105, 127, 133, 110, 95, 69, 57,
      ];
  return (
    <>
      <defs>
        <pattern
          id={breakout ? "tradeGrid" : "taGrid"}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path d="M32 0H0V32" fill="none" stroke="#a1bbc1" opacity=".32" />
        </pattern>
      </defs>
      <rect
        width="320"
        height="180"
        fill={breakout ? "url(#tradeGrid)" : "url(#taGrid)"}
      />
      {breakout ? (
        <>
          <rect
            x="178"
            y="26"
            width="142"
            height="46"
            fill="#88e6bc"
            opacity=".32"
          />
          <rect
            x="178"
            y="72"
            width="142"
            height="35"
            fill="#ff9d83"
            opacity=".22"
          />
          <path d="M10 72H320" stroke="#3b6bc1" strokeDasharray="5 3" />
          <path d="M178 26H320" stroke="#008659" />
          <path d="M178 107H320" stroke="#ca5946" />
          <g fontSize="13" fontWeight="500">
            <text x="248" y="44" fill="#056447">
              Target
            </text>
            <text x="248" y="66" fill="#2d528e">
              Entry
            </text>
            <text x="248" y="98" fill="#ac3f30">
              Stop
            </text>
          </g>
          <text x="18" y="30" fontSize="15" fontWeight="500">
            Breakout
          </text>
          {points.map((_, i) => (
            <rect
              key={i}
              x={12 + i * 12}
              y={168 - (i === 14 ? 28 : 7 + ((i * 7) % 11))}
              width="7"
              height={i === 14 ? 28 : 7 + ((i * 7) % 11)}
              fill="#89a3c4"
              opacity=".55"
            />
          ))}
        </>
      ) : (
        <>
          <rect y="35" width="320" height="14" fill="#fdd6c8" />
          <rect y="131" width="320" height="14" fill="#bce9d3" />
          <path d="M0 42H320" stroke="#c75745" strokeDasharray="4 3" />
          <path d="M0 138H320" stroke="#078550" strokeDasharray="4 3" />
          <text x="17" y="26" fontSize="14" fill="#a34232">
            Resistance
          </text>
          <text x="17" y="164" fontSize="14" fill="#056b47">
            Support
          </text>
        </>
      )}
      {points.map((v, i) => {
        const last = points[i - 1] ?? v + 10,
          y = Math.min(v, last),
          height = Math.abs(v - last);
        return (
          <g
            key={i}
            transform={"translate(" + (15 + i * (breakout ? 12 : 11.6)) + ",0)"}
            fill={v < last ? "#01845b" : "#dc6953"}
          >
            <rect
              x="-.7"
              y={y - 5 - (i % 4)}
              width="1.4"
              height={height + 10 + (i % 4)}
            />
            <rect x="-3.5" y={y} width="7" height={height} rx=".8" />
          </g>
        );
      })}
    </>
  );
}

function Risk() {
  return (
    <>
      <rect x="24" y="18" width="272" height="144" rx="14" fill="white" />
      <ShieldCheck x="42" y="34" size={20} color="#087849" />
      <text x="69" y="50" fontWeight="500" fontSize="16">
        Risk per trade
      </text>
      <text x="42" y="83" fontSize="24" fontWeight="480">
        ₹500
      </text>
      <text x="275" textAnchor="end" y="81" fontSize="14" fill="#58675f">
        of ₹50,000
      </text>
      <rect x="43" y="98" width="232" height="10" rx="5" fill="#e9ede9" />
      <rect x="43" y="98" width="2.32" height="10" fill="#c5592d" />
      <circle cx="48" cy="133" r="4" fill="#c5592d" />
      <text x="59" y="138" fontSize="14">
        1% risk limit
      </text>
      <text x="275" y="138" textAnchor="end" fontSize="13" fill="#576b62">
        Example
      </text>
    </>
  );
}

const examples = [
  [
    "#dff4e8",
    "Sample order for 10 shares at ₹250 each, worth ₹2,500.",
    <Ticket />,
  ],
  [
    "#f8f6ef",
    "Candles repeatedly reverse near support and resistance zones.",
    <Chart />,
  ],
  [
    "#eaf2fd",
    "A breakout with example entry, target and stop levels.",
    <Chart breakout />,
  ],
  ["#f7ebde", "A sample 1% risk limit on ₹50,000 is ₹500.", <Risk />],
];
export default function CourseVisual({ index }) {
  const [background, label, graphic] = examples[index];
  return (
    <svg
      className="cover"
      role="img"
      aria-label={label}
      viewBox="0 0 320 180"
      fill="#132f25"
      fontWeight="420"
      fontSize="14"
      style={{ background }}
    >
      {graphic}
    </svg>
  );
}
