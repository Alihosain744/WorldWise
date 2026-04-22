import { useCities } from "../Contexts/CitiesContext";
import styles from "./CityItem.module.css";
import { Link } from "react-router-dom";
const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

function CityItem({ city }) {
  const { currentCity, deleteCity } = useCities();

  const { cityName, country, emoji, date, id, position } = city;

  function handleDeleteCity(e) {
    e.preventDefault();
    deleteCity(id);
  }

  return (
    <li>
      <Link
        className={`${styles.cityItem} ${
          id === currentCity.id ? styles["cityItem--active"] : ""
        }`}
        // Here to prop is {`${id}?lat=${position.lat}&lng=${position.lng}`}
        // so it is relative to the current route, since CityItem which is the component that I am inside it
        // now, is a child component of City component, which the City component is mapped to cities route
        // so to={`${id}?lat=${position.lat}&lng=${position.lng}`}, means go to id?lat=something&lng=something relative to current
        // url, so the current url is cities/  so  it finally becomes cities/id?lat=something&lng=something

        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
      >
        <img className={styles.emoji} src={emoji} alt={country} />
        <span className={styles.name}>{cityName}</span>
        <time className={styles.date}>({formatDate(date)})</time>

        <button onClick={handleDeleteCity} className={styles.deleteBtn}>
          &times;
        </button>
      </Link>
    </li>
  );
}

export default CityItem;
