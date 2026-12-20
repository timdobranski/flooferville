"use client";

import "leaflet/dist/leaflet.css";
import type { FitBoundsOptions } from "leaflet";
import { useEffect, useRef } from "react";
import { communities } from "./site";

const pinColors = ["#ff2e97", "#00b4ff", "#00e676", "#a259ff", "#ff8c00"];
// Extra right padding keeps the inland pin labels inside the frame.
const fitOptions: FitBoundsOptions = { paddingTopLeft: [40, 40], paddingBottomRight: [150, 40] };

export function AreaMap() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    // Leaflet touches `window` on import, so it loads only in the browser.
    import("leaflet").then((L) => {
      if (cancelled || !container.current) return;
      const bounds = L.latLngBounds(communities.map(({ lat, lng }) => [lat, lng]));
      const map = L.map(container.current, {
        scrollWheelZoom: false,
        dragging: !L.Browser.mobile,
        zoomSnap: 0.25,
        attributionControl: false,
      });
      L.control.attribution({ prefix: false }).addTo(map);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      map.fitBounds(bounds, fitOptions);

      communities.forEach(({ name, lat, lng }, index) => {
        const icon = L.divIcon({
          className: "map-pin",
          html: `<span class="pin-dot" style="--pin:${pinColors[index % pinColors.length]};--i:${index}"></span><span class="pin-label">${name}</span>`,
          iconSize: [16, 16],
        });
        L.marker([lat, lng], { icon, title: name, riseOnHover: true })
          .addTo(map)
          .on("click", () => map.flyTo([lat, lng], 13, { duration: 1.2 }));
      });

      const reset = new L.Control({ position: "topright" });
      reset.onAdd = () => {
        const button = L.DomUtil.create("button", "map-reset");
        button.type = "button";
        button.textContent = "Show all";
        L.DomEvent.disableClickPropagation(button).on(button, "click", () => map.flyToBounds(bounds, { ...fitOptions, duration: 1.2 }));
        return button;
      };
      reset.addTo(map);

      cleanup = () => map.remove();
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div className="area-map" data-reveal>
      <div ref={container} className="area-map-canvas" role="region" aria-label="Map of North County San Diego communities we serve" />
    </div>
  );
}
