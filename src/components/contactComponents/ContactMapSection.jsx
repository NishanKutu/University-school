import * as React from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Orbit, Compass } from "lucide-react";

export default function ContactMapSection({ mapConfig = {} }) {
  const {
    eyebrow = "Campus Coordinates",
    title = "Locate Our Campus",
    subtitle = "Set exact latitude, longitude, zoom level, or a custom map embed directly from the Admin Dashboard.",
    campusName = "Main Academic Campus",
    address = "Madhyapur Thimi, Bhaktapur / Kathmandu Valley, Nepal",
    lat = 27.6788,
    lng = 85.3806,
    zoom = 15,
    embedUrl = "", // Optional: Admin can paste a full Google Maps / OpenStreetMap iframe URL to override lat/lng
    directionsLabel = "Get Directions",
    landmarks = [],
  } = mapConfig;

  // Build dynamic map iframe URL from Admin-provided coordinates unless an explicit embedUrl is set
  const resolvedEmbedSrc = React.useMemo(() => {
    if (embedUrl && embedUrl.trim().length > 0) {
      return embedUrl.trim();
    }
    const safeLat = Number(lat) || 27.6788;
    const safeLng = Number(lng) || 85.3806;
    const safeZoom = Number(zoom) || 15;
    return `https://maps.google.com/maps?q=${safeLat},${safeLng}&z=${safeZoom}&output=embed`;
  }, [embedUrl, lat, lng, zoom]);

  const externalDirectionsUrl = React.useMemo(() => {
    const safeLat = Number(lat) || 27.6788;
    const safeLng = Number(lng) || 85.3806;
    return `https://www.google.com/maps/dir/?api=1&destination=${safeLat},${safeLng}`;
  }, [lat, lng]);

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            <Compass className="h-3.5 w-3.5" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 max-w-2xl text-xs text-muted-foreground sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>

        <Button
          asChild
          variant="outline"
          size="sm"
          className="w-fit rounded-full border-border/80 bg-card/85 px-5 backdrop-blur-md hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400"
        >
          <a href={externalDirectionsUrl} target="_blank" rel="noreferrer">
            <Navigation className="mr-2 h-3.5 w-3.5 text-amber-500" />
            <span>{directionsLabel}</span>
          </a>
        </Button>
      </div>

      {/* Interactive Map Frame Container */}
      <div className="relative overflow-hidden rounded-3xl border border-border/85 bg-card/90 p-2 shadow-2xl backdrop-blur-md sm:p-3">
        {/* Top Floating Coordinate Telemetry Bar */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/60 bg-background/85 px-4 py-2.5 text-xs backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
            </span>
            <span className="font-bold text-foreground">{campusName}</span>
            <span className="hidden text-muted-foreground sm:inline">•</span>
            <span className="hidden text-muted-foreground sm:inline">
              {address}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <Orbit className="h-3.5 w-3.5 text-amber-500" />
            <span>
              {Number(lat).toFixed(4)}° N, {Number(lng).toFixed(4)}° E
            </span>
          </div>
        </div>

        {/* Responsive Map Iframe (Dark-mode tuned filter so it blends with Cosmos Dark) */}
        <div className="relative h-[360px] w-full overflow-hidden rounded-2xl bg-muted sm:h-[440px]">
          <iframe
            title={`${campusName} Location Map`}
            src={resolvedEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 transition-all duration-300 dark:invert-[0.9] dark:hue-rotate-180 dark:contrast-95"
          />
        </div>

        {/* Optional Admin-Configured Nearby Landmarks Strip */}
        {landmarks && landmarks.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
            {landmarks.map((item, idx) => (
              <span
                key={item.id || idx}
                className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/80 px-3 py-1 text-xs text-muted-foreground"
              >
                <MapPin className="h-3 w-3 text-amber-500" />
                <strong className="font-medium text-foreground">
                  {item.label}
                </strong>
                {item.distance && <span>({item.distance})</span>}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
