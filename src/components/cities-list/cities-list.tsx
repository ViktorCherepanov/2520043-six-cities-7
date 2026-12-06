import {memo} from 'react';
import {City} from '../../types/offer';

type CitiesListProps = {
  cities: City[];
  activeCity: City;
  onCityClick: (city: City) => void;
};

function CitiesList({cities, activeCity, onCityClick}: CitiesListProps) {
  return (
    <ul className="locations__list tabs__list">
      {cities.map((city) => (
        <li className="locations__item" key={city.name}>
          <a
            className={
              city.name === activeCity.name
                ? 'locations__item-link tabs__item tabs__item--active'
                : 'locations__item-link tabs__item'
            }
            href="#"
            onClick={(evt) => {
              evt.preventDefault();
              onCityClick(city);
            }}
          >
            <span>{city.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const MemoizedCitiesList = memo(CitiesList);

export default MemoizedCitiesList;
