
import { useEffect, useState } from "react";
import {
  ArrowDownUp,
  Ruler,
  Weight,
  Thermometer,
  Maximize,
  Droplets,
  Gauge,
  Copy,
  Check,
} from "lucide-react";

type UnitCategory =
  | "Length"
  | "Weight"
  | "Temperature"
  | "Area"
  | "Volume"
  | "Speed";

const units: Record<UnitCategory, string[]> = {
  Length: ["mm", "cm", "m", "km", "in", "ft", "mi"],
  Weight: ["mg", "g", "kg", "lb", "oz"],
  Temperature: ["°C", "°F", "K"],
  Area: ["m²", "km²", "cm²", "ha", "ft²"],
  Volume: ["ml", "l", "m³", "gal"],
  Speed: ["m/s", "km/h", "mph"],
};

const categories = [
  { name: "Length", icon: Ruler },
  { name: "Weight", icon: Weight },
  { name: "Temperature", icon: Thermometer },
  { name: "Area", icon: Maximize },
  { name: "Volume", icon: Droplets },
  { name: "Speed", icon: Gauge },
] as const;

const factors: Record<string, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
  mi: 1609.344,

  mg: 0.000001,
  g: 0.001,
  kg: 1,
  lb: 0.45359237,
  oz: 0.0283495,

  "m²": 1,
  "km²": 1000000,
  "cm²": 0.0001,
  ha: 10000,
  "ft²": 0.092903,

  ml: 0.001,
  l: 1,
  "m³": 1000,
  gal: 3.78541,

  "m/s": 1,
  "km/h": 1 / 3.6,
  mph: 0.44704,
};

function convert(value: number, from: string, to: string): number {
  if (from === to) return value;

  if (from === "°C") {
    if (to === "°F") return (value * 9) / 5 + 32;
    if (to === "K") return value + 273.15;
  }

  if (from === "°F") {
    if (to === "°C") return ((value - 32) * 5) / 9;
    if (to === "K") return ((value - 32) * 5) / 9 + 273.15;
  }

  if (from === "K") {
    if (to === "°C") return value - 273.15;
    if (to === "°F") return ((value - 273.15) * 9) / 5 + 32;
  }

  return (value * factors[from]) / factors[to];
}

function loadStorage(key: string): string[] {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function UnitConverter() {
  const [category, setCategory] = useState<UnitCategory>("Length");
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("m");
  const [to, setTo] = useState("km");
  const [copied, setCopied] = useState(false);

  const [conversionHistory, setConversionHistory] = useState<string[]>(
    () => loadStorage("conversionHistory")
  );

  const [favorites, setFavorites] = useState<string[]>(
    () => loadStorage("conversionFavorites")
  );

  const favoriteKey = `${from}|${to}`;
  const getFavoriteCount = (categoryName: UnitCategory) => {
  return favorites.filter((favorite) => {
    const [favoriteFrom, favoriteTo] = favorite.split("|");

    return (
      units[categoryName].includes(favoriteFrom) &&
      units[categoryName].includes(favoriteTo)
    );
  }).length;
};

  useEffect(() => {
    localStorage.setItem(
      "conversionHistory",
      JSON.stringify(conversionHistory)
    );
  }, [conversionHistory]);

  useEffect(() => {
    localStorage.setItem(
      "conversionFavorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const result = convert(Number(value) || 0, from, to);

  const formattedResult = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 8,
  }).format(result);

  const toggleFavorite = () => {
    setFavorites((previous) =>
      previous.includes(favoriteKey)
        ? previous.filter((item) => item !== favoriteKey)
        : [...previous, favoriteKey]
    );
  };

  const useFavorite = (favorite: string) => {
    const [favoriteFrom, favoriteTo] = favorite.split("|");

    const matchingCategory = categories.find(({ name }) =>
      units[name].includes(favoriteFrom) &&
      units[name].includes(favoriteTo)
    );

    if (matchingCategory) {
      setCategory(matchingCategory.name);
      setFrom(favoriteFrom);
      setTo(favoriteTo);
    }
  };

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(
        `${value || "0"} ${from} = ${formattedResult} ${to}`
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch {
      setCopied(false);
    }
  };

  const saveConversion = () => {
    const entry = `${value || "0"} ${from} = ${formattedResult} ${to}`;

    setConversionHistory((previous) =>
      [entry, ...previous].slice(0, 15)
    );
  };

  const changeCategory = (next: UnitCategory) => {
    setCategory(next);
    setValue("1");
    setFrom(units[next][0]);
    setTo(units[next][1]);
  };

  const swapUnits = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <section className="converter-page">
      <div className="converter-header">
        <span className="converter-eyebrow">
          CONVERSION TOOLS
        </span>

        <h2>Unit Converter</h2>

        <p>
          Convert measurements quickly and accurately.
        </p>
      </div>

      <div className="converter-categories">
        {categories.map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            className={`converter-category ${
              category === name ? "active" : ""
            }`}
            onClick={() => changeCategory(name)}
          >
            <Icon size={18} />
            <span>{name}</span>
            <span className="category-favorite-count">
                    {getFavoriteCount(name)}
            </span>
          </button>
        ))}
      </div>

      <div className="converter-card">
        <div className="converter-inputs">
          <div className="converter-field">
            <label>FROM</label>

            <input
              type="number"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />

            <select
              value={from}
              onChange={(event) => setFrom(event.target.value)}
            >
              {units[category].map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>

          <div className="converter-actions">
            <button
              className="converter-swap"
              type="button"
              onClick={swapUnits}
              title="Swap units"
            >
              <ArrowDownUp size={20} />
            </button>

            <button
              type="button"
              className="converter-favorite"
              onClick={toggleFavorite}
              title="Add to favorites"
            >
              {favorites.includes(favoriteKey) ? "★" : "☆"}
            </button>
          </div>

          <div className="converter-field">
            <label>TO</label>

            <input
              value={
                Number.isFinite(result)
                  ? Number(result.toPrecision(10)).toString()
                  : "Error"
              }
              readOnly
            />

            <select
              value={to}
              onChange={(event) => setTo(event.target.value)}
            >
              {units[category].map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="converter-result">
          <span>CONVERSION RESULT</span>

          <strong>
            {value || "0"} {from} ={" "}
            {Number.isFinite(result) ? formattedResult : "Error"} {to}
          </strong>

          <button
            className="converter-copy"
            onClick={copyResult}
            type="button"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy Result"}
          </button>

          <button
            className="converter-save"
            onClick={saveConversion}
            type="button"
          >
            Save Conversion
          </button>
        </div>
      </div>

      {conversionHistory.length > 0 && (
        <div className="conversion-history">
          <div className="conversion-history-heading">
            <h3>Recent Conversions</h3>

            <button
              type="button"
              onClick={() => setConversionHistory([])}
            >
              Clear History
            </button>
          </div>

          {conversionHistory.map((item, index) => (
            <div
              className="conversion-history-item"
              key={index}
            >
              <span>{item}</span>
            </div>
          ))}
        </div>
      )}

      {favorites.length > 0 && (
        <div className="conversion-favorites">
          <h3>Favorite Conversions</h3>

          <div className="favorite-list">
            {favorites.map((favorite) => {
              const [favoriteFrom, favoriteTo] =
                favorite.split("|");

              return (
                <button
                className={favoriteKey === favorite? "favorite-conversion active": "favorite-conversion"}
                  key={favorite}
                  type="button"
                  onClick={() => useFavorite(favorite)}
                >
                  {favoriteFrom} → {favoriteTo}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
