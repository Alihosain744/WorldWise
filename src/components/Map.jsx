import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

/*
the above lines of code are removing default behavior of 
leaflet for getting icon url, which doesn't fit with bundlers
like webpack, vite, so write this lines of code in order to
show markers properly, otherwise the markers are rendered on
the map but because it couldn't found any image for that, 
it renders nothing to the map.
*/
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});
import { useCities } from "../Contexts/CitiesContext";
import { useGeolocation } from "../hooks/useGeolocation";

import useUrlPosition from "../hooks/useUrlPosition";

import {
  MapContainer,
  TileLayer,
  Popup,
  Marker,
  useMap,
  useMapEvent,
} from "react-leaflet";
import { useNavigate } from "react-router-dom";

import styles from "./Map.module.css";
import { useEffect, useState } from "react";
import Button from "./Button";

function Map() {
  /*
  Here notice, How I get access to cities state from Map component,
  because it is inside a context and is global and every component
  throughout the app can access it
  */
  const { cities } = useCities();

  const [lat, lng] = useUrlPosition();

  // [34.5553, 69.2075];

  const {
    lat: curLat,
    lng: curLng,
    isLoading: geolocationIsLoading,
    getPosition,
  } = useGeolocation();

  const [mapPosition, setMapPosition] = useState([34.5553, 69.2075]);

  useEffect(
    function () {
      if (lat && lng) setMapPosition([lat, lng]);
    },
    [lat, lng]

    /*
    Here when the user clicks on back button, so the lat and lng params are removed from url
    so I synchronize them with mapPosition state, so even if they disappeared from URL, still
    they are stored in state and therefore the map stays on previously selected city by the user.
    */
  );

  useEffect(
    function () {
      if (curLat && curLng) setMapPosition([curLat, curLng]);
    },
    [curLat, curLng]
    /*
    when user clicks the button "use your location", then mapPosition state is set to that position
    and therefore map moves there.
    */
  );

  return (
    <div className={styles.mapContainer}>
      {!curLat && !curLng && (
        <Button type="position" onclick={getPosition}>
          {geolocationIsLoading ? "Loading..." : "Use your location"}
        </Button>
      )}
      <MapContainer
        className={styles.map}
        scrollWheelZoom={true}
        center={mapPosition}
        zoom={5}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap Contributors"
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />

        {cities.map((city) => (
          <Marker
            key={city.id}
            position={[city.position.lat, city.position.lng]}
          >
            <Popup>
              <img className={styles.popup_img} src={city.emoji} />{" "}
              <span>{city.cityName}</span>
            </Popup>
          </Marker>
        ))}

        <ChangeCenter position={mapPosition} />
        <DetectClick />
      </MapContainer>
    </div>
  );
}

function ChangeCenter({ position }) {
  /*
   get the current instance of the map that is currently being displayed
  */
  const map = useMap();

  /*move map to given position*/
  map.setView(position);

  return null;
}

function DetectClick() {
  const navigate = useNavigate();

  useMapEvent({
    click: (e) => navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`),
  });
}

export default Map;
