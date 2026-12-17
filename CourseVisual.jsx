import React from "react";
import { ShoppingBag } from "lucide-react";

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

function Snapshot({ title, rows }) {
  return (
    <>
      <rect x="24" y="16" width="272" height="148" rx="14" fill="white" />
      <text x="43" y="46" fontSize="17" fontWeight="500">
        {title}
      </text>
      <path stroke="#dae6de" d="M43 59H277" />
      {rows.map(([label, value], i) => (
        <g key={label} transform={`translate(43 ${84 + 29 * i})`}>
          <text>{label}</text>
          <text x="234" textAnchor="end" fill="#087548">
            {value}
          </text>
        </g>
      ))}
    </>
  );
}

function Study({ pattern }) {
  return (
    <>
      <text x="20" y="30" fontSize="16">
        {pattern ? "Double top" : "Moving averages"}
      </text>
      {[54, 84, 114, 144].map((y) => (
        <path key={y} d={`M16 ${y}H304`} stroke="#193125" opacity=".09" />
      ))}
      {pattern ? (
        <>
          <path
            d="M20 151L55 110L68 117L106 54L125 82L133 78L158 114L180 90L190 96L221 54L241 90L251 86L295 153"
            stroke="#08784b"
            strokeWidth="3"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M28 114H300M106 54H221"
            stroke="#bd573b"
            strokeDasharray="5 4"
          />
          {[106, 221].map((x) => (
            <circle key={x} cx={x} cy="54" r="5" fill="#bd573b" />
          ))}
          <text x="115" y="139">
            Neckline
          </text>
        </>
      ) : (
        <>
          <path
            d="M18 123L47 88L68 111L98 73L121 115L150 127L178 89L194 108L222 56L244 84L258 63L274 75L302 39"
            fill="none"
            stroke="#81958e"
            strokeWidth="2"
          />
          <path
            d="M18 137Q85 81 144 109T302 76"
            stroke="#3865bb"
            fill="none"
            strokeWidth="3"
          />
          <path
            d="M18 129Q83 68 135 113T302 56"
            stroke="#008447"
            fill="none"
            strokeWidth="3"
          />
          <text x="188" y="157" fill="#008447">
            EMA
          </text>
          <text x="250" y="157" fill="#3865bb">
            SMA
          </text>
        </>
      )}
    </>
  );
}

const examples = {
  "stock-market-fundamentals": [
    "#dff4e8",
    "Sample order for 10 shares at ₹250 each, worth ₹2,500.",
    <Ticket />,
  ],
  "fundamental-analysis": [
    "#edf1ff",
    "Example profit and loss statement",
    <Snapshot
      title="Sample income statement"
      rows={[
        ["Revenue", "₹80,000"],
        ["Expenses", "₹62,000"],
        ["Net profit", "₹18,000"],
      ]}
    />,
  ],
  "technical-analysis": [
    "#f8f6ef",
    "Candles repeatedly reverse near support and resistance zones.",
    <Chart />,
  ],
  "chart-patterns": [
    "#fff3e9",
    "Double top with two peaks and a neckline",
    <Study pattern />,
  ],
  "technical-indicators": [
    "#e8f5f3",
    "Two moving averages plotted over a price series",
    <Study />,
  ],
  "futures-trading": [
    "#f7ebde",
    "Illustrative futures contract size",
    <Snapshot
      title="Sample futures contract"
      rows={[
        ["Lot size", "50 units"],
        ["Price per unit", "₹200"],
        ["Contract value", "₹10,000"],
      ]}
    />,
  ],
  "options-trading": [
    "#eaf1fd",
    "Example call and put premiums at one strike",
    <Snapshot
      title="Sample option chain"
      rows={[
        ["Strike price", "₹1,000"],
        ["Call premium", "₹28"],
        ["Put premium", "₹22"],
      ]}
    />,
  ],
  "strategy-building": [
    "#eaf2fd",
    "A breakout with example entry, target and stop levels.",
    <Chart breakout />,
  ],
  "trading-psychology": [
    "#f5efff",
    "Trade journal with mindset prompts",
    <Snapshot
      title="Trading journal"
      rows={[
        ["Before entry", "Check the plan"],
        ["During trade", "Note emotions"],
        ["After exit", "Review decisions"],
      ]}
    />,
  ],
  "additional-markets": [
    "#dff4e8",
    "Examples of currencies, commodities and funds",
    <Snapshot
      title="Market examples"
      rows={[
        ["Currency pair", "USD / INR"],
        ["Commodity", "Gold"],
        ["Mutual fund", "Equity fund"],
      ]}
    />,
  ],
};
export default function CourseVisual({ id }) {
  const [background, label, graphic] = examples[id];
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
