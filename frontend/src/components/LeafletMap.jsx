import { useEffect, useRef } from 'react';
import L from 'leaflet';

export function LeafletMap({
  center = [11.06, 77.04],
  zoom = 11,
  heightClass = 'h-[380px]',
  scrollWheelZoom = true,
  markers = [],
  circles = [],
  focusTarget = null,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layersRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, { scrollWheelZoom }).setView(center, zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    const layerGroup = L.layerGroup().addTo(map);
    mapRef.current = map;
    layersRef.current = layerGroup;

    return () => {
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !layersRef.current) return;
    const lg = layersRef.current;
    lg.clearLayers();

    circles.forEach((c) => {
      L.circle([c.lat, c.lng], {
        radius: c.radius || 1200,
        color: c.color || '#DC2626',
        fillColor: c.fillColor || '#EF4444',
        fillOpacity: c.fillOpacity ?? 0.22,
      }).addTo(lg);
    });

    markers.forEach((m) => {
      const marker = L.circleMarker([m.lat, m.lng], {
        radius: m.radius || 7,
        color: m.color || '#142B4B',
        fillColor: m.fillColor || '#2878F0',
        fillOpacity: m.fillOpacity ?? 0.9,
      }).addTo(lg);
      if (m.popup) {
        marker.bindPopup(m.popup);
      }
    });
  }, [markers, circles]);

  useEffect(() => {
    if (mapRef.current && focusTarget) {
      mapRef.current.setView([focusTarget.lat, focusTarget.lng], focusTarget.zoom || 13);
    }
  }, [focusTarget]);

  return <div ref={containerRef} className={`w-full z-10 ${heightClass}`} />;
}
