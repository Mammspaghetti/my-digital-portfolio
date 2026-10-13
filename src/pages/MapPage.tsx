import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import L from "leaflet";
import { useTranslation } from "react-i18next";
import { Loader2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountryPopup } from "@/components/CountryPopup";

interface Country {
    name: string;
    lat: number;
    lng: number;
    capital?: string;
    population?: number;
    region?: string;
    flag?: string;
}

// Hauteur de la Navbar globale (h-16 = 64px), rendue une seule fois par App.tsx
const NAVBAR_H = 64;

// Fix Leaflet icons
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Centre la carte sur le pays sélectionné
function CenterMap({ lat, lng }: { lat: number; lng: number }) {
    const map = useMap();
    useEffect(() => {
        map.setView([lat, lng], 6, { animate: true });
    }, [lat, lng, map]);
    return null;
}

export default function MapPage() {
    const { t } = useTranslation();
    const [countries, setCountries] = useState<Country[]>([]);
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    // L'instance Render gratuite démarre à froid : on prévient au bout de 4s
    const [slow, setSlow] = useState(false);
    const [attempt, setAttempt] = useState(0);

    // Fetch des pays
    useEffect(() => {
        let cancelled = false;
        setStatus("loading");
        setSlow(false);
        const slowTimer = setTimeout(() => {
            if (!cancelled) setSlow(true);
        }, 4000);

        fetch("https://spaghetticountries.onrender.com/countries")
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                if (cancelled) return;
                setCountries(Array.isArray(data) ? data : []);
                setStatus("ready");
            })
            .catch((err) => {
                if (cancelled) return;
                console.error(err);
                setStatus("error");
            })
            .finally(() => clearTimeout(slowTimer));

        return () => {
            cancelled = true;
            clearTimeout(slowTimer);
        };
    }, [attempt]);

    // Grouper par continent
    const regions: { [key: string]: Country[] } = {};
    countries.forEach((c) => {
        const cont = c.region || t("map.unknownRegion");
        if (!regions[cont]) regions[cont] = [];
        regions[cont].push(c);
    });

    return (
        <div className="h-screen flex flex-col">
            {/* Contenu principal (la Navbar vient de App.tsx) */}
            <div className="flex flex-1 relative" style={{ marginTop: NAVBAR_H }}>
                {/* Sidebar scrollable */}
                <div
                    className="w-80 p-4 overflow-y-auto bg-gray-900 text-white border-r border-gray-700"
                    style={{ height: `calc(100vh - ${NAVBAR_H}px)` }}
                >
                    <h2 className="text-xl font-bold mb-4">{t("map.sidebarTitle")}</h2>

                    {status === "loading" && (
                        <div className="flex flex-col gap-2 py-6 text-sm">
                            <span className="flex items-center gap-2">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                {t("map.loading")}
                            </span>
                            {slow && <p className="text-xs text-gray-400">{t("map.coldStart")}</p>}
                        </div>
                    )}

                    {status === "error" && (
                        <div className="flex flex-col items-start gap-3 py-6 text-sm">
                            <span className="flex items-start gap-2">
                                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                                {t("map.error")}
                            </span>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setAttempt((a) => a + 1)}
                            >
                                {t("map.retry")}
                            </Button>
                        </div>
                    )}

                    {status === "ready" &&
                        Object.keys(regions).map((continent) => (
                            <div key={continent} className="mb-4">
                                <h3 className="text-lg font-semibold mb-2 border-b border-gray-700 pb-1">
                                    {continent}
                                </h3>
                                <ul>
                                    {regions[continent].map((c) => (
                                        <li
                                            key={c.name}
                                            className="cursor-pointer p-2 rounded hover:bg-gray-700 flex items-center gap-2"
                                            onClick={() => setSelectedCountry({ ...c })}
                                        >
                                            {c.flag && (
                                                <img
                                                    src={c.flag}
                                                    alt={`${c.name} flag`}
                                                    className="w-5 h-3 object-cover rounded-sm"
                                                />
                                            )}
                                            <span>{c.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                </div>

                {/* Carte fixe */}
                <div className="flex-1">
                    <div className="fixed left-80 right-0 bottom-0" style={{ top: NAVBAR_H }}>
                        <MapContainer
                            center={[46.5, 2]}
                            zoom={4}
                            className="w-full h-full"
                            scrollWheelZoom={true}
                            >
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution="&copy; OpenStreetMap contributors"
                            />

                            {/* Tous les markers */}
                            {countries
                                .filter((c) => c.lat !== undefined && c.lng !== undefined)
                                .map((c) => (
                                <Marker key={c.name} position={[c.lat, c.lng]} />
                                ))}

                            {/* Marker et popup du pays sélectionné */}
                            {selectedCountry && (
                                <>
                                <CenterMap lat={selectedCountry.lat} lng={selectedCountry.lng} />
                                    <Marker position={[selectedCountry.lat, selectedCountry.lng]}>
                                        <CountryPopup lat={selectedCountry.lat} lng={selectedCountry.lng}>
                                            <strong>{selectedCountry.name}</strong>
                                            <br />
                                            {t("map.population")}: {selectedCountry.population ?? t("map.na")}
                                            <br />
                                            {t("map.capital")}: {selectedCountry.capital ?? t("map.na")}
                                            <br />
                                            {t("map.continent")}: {selectedCountry.region ?? t("map.na")}
                                        </CountryPopup>
                                    </Marker>
                                </>
                            )}
                        </MapContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
