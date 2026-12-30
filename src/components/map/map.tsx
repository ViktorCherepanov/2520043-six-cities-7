import {useEffect, useRef} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {City, Offer} from '../../types/offer';

const defaultCustomIcon = L.icon({
  iconUrl: 'img/pin.svg',
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

const currentCustomIcon = L.icon({
  iconUrl: 'img/pin-active.svg',
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

type MarkerWithOffer = {
  marker: L.Marker;
  offerId: string;
};

type MapProps = {
  offers: Offer[];
  city: City;
  className?: string;
  activeOfferId?: string | null;
};

function Map({offers, city, className = 'cities__map', activeOfferId}: MapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<MarkerWithOffer[]>([]);

  useEffect(() => {
    if (mapRef.current === null) {
      return;
    }

    const map = L.map(mapRef.current).setView(
      [city.location.latitude, city.location.longitude],
      city.location.zoom
    );

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    leafletMapRef.current = map;

    return () => {
      map.remove();
      leafletMapRef.current = null;
    };
  }, [city]);

  useEffect(() => {
    const map = leafletMapRef.current;

    if (map === null) {
      return;
    }

    const markers = offers.map((offer) => ({
      marker: L.marker(
        [offer.location.latitude, offer.location.longitude],
        {icon: defaultCustomIcon}
      ),
      offerId: offer.id,
    }));

    const markersLayer = L.layerGroup(markers.map(({marker}) => marker)).addTo(map);
    markersRef.current = markers;

    return () => {
      markersLayer.remove();
      markersRef.current = [];
    };
  }, [offers]);

  useEffect(() => {
    markersRef.current.forEach(({marker, offerId}) => {
      marker.setIcon(
        offerId === activeOfferId ? currentCustomIcon : defaultCustomIcon
      );
    });
  }, [activeOfferId, offers]);

  return (
    <section className={`${className} map`} ref={mapRef}></section>
  );
}

export default Map;
