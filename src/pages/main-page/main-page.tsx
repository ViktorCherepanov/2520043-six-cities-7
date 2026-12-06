import {useDispatch, useSelector} from 'react-redux';
import {useMemo} from 'react';
import {Link} from 'react-router-dom';
import CitiesList from '../../components/cities-list/cities-list.tsx';
import Map from '../../components/map/map.tsx';
import OffersList from '../../components/offers-list/offers-list.tsx';
import SortingOptions from '../../components/sorting-options/sorting-options.tsx';
import Spinner from '../../components/spinner/spinner.tsx';
import {AppRoute, AuthorizationStatus, SortType} from '../../const';
import {CITIES} from '../../mocks/cities';
import {changeActiveOffer, changeCity, changeSort} from '../../store/action';
import {RootState} from '../../store';

function MainPage() {
  const city = useSelector((state: RootState) => state.appProcess.city);
  const offers = useSelector((state: RootState) => state.offersData.offers);
  const sortType = useSelector((state: RootState) => state.appProcess.sortType);
  const isOffersLoaded = useSelector(
    (state: RootState) => state.offersData.isOffersLoaded
  );
  const authorizationStatus = useSelector(
    (state: RootState) => state.userProcess.authorizationStatus
  );
  const userEmail = useSelector((state: RootState) => state.userProcess.userEmail);
  const dispatch = useDispatch();

  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;
  const favoritesCount = offers.filter((offer) => offer.isFavorite).length;

  const cityOffers = offers.filter((offer) => offer.city.name === city.name);
  const activeOfferId = useSelector(
    (state: RootState) => state.appProcess.activeOfferId
  );

  const sortedCityOffers = useMemo(() => {
    switch (sortType) {
      case SortType.PriceLowToHigh:
        return [...cityOffers].sort((a, b) => a.price - b.price);
      case SortType.PriceHighToLow:
        return [...cityOffers].sort((a, b) => b.price - a.price);
      case SortType.TopRatedFirst:
        return [...cityOffers].sort((a, b) => b.rating - a.rating);
      default:
        return cityOffers;
    }
  }, [cityOffers, sortType]);

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active"
                to={AppRoute.Main}
              >
                <img className="header__logo" src="img/logo.svg"
                  alt="6 cities logo" width="81" height="41"
                />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  {isAuthorized
                    ? (
                      <Link
                        className="header__nav-link header__nav-link--profile"
                        to={AppRoute.Favorites}
                      >
                        <div
                          className="header__avatar-wrapper user__avatar-wrapper"
                        >
                        </div>
                        <span className="header__user-name user__name">
                          {userEmail}
                        </span>
                        <span className="header__favorite-count">
                          {favoritesCount}
                        </span>
                      </Link>
                    )
                    : (
                      <Link
                        className="header__nav-link header__nav-link--profile"
                        to={AppRoute.Login}
                      >
                        <div
                          className="header__avatar-wrapper user__avatar-wrapper"
                        >
                        </div>
                        <span className="header__login">Sign in</span>
                      </Link>
                    )}
                </li>
                {isAuthorized &&
                  <li className="header__nav-item">
                    <a className="header__nav-link" href="#">
                      <span className="header__signout">Sign out</span>
                    </a>
                  </li>}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CitiesList
              cities={CITIES}
              activeCity={city}
              onCityClick={(selectedCity) => dispatch(changeCity(selectedCity))}
            />
          </section>
        </div>
        {isOffersLoaded
          ? (
            <div className="cities">
              <div className="cities__places-container container">
                <section className="cities__places places">
                  <h2 className="visually-hidden">Places</h2>
                  <b className="places__found">{cityOffers.length} places to stay in {city.name}</b>
                  <SortingOptions
                    activeSortType={sortType}
                    onSortTypeChange={(selectedSortType) => dispatch(changeSort(selectedSortType))}
                  />
                  <div className="cities__places-list places__list tabs__content">
                    <OffersList
                      offers={sortedCityOffers}
                      onMouseEnter={(id) => dispatch(changeActiveOffer(id))}
                      onMouseLeave={() => dispatch(changeActiveOffer(null))}
                    />
                  </div>
                </section>
                <div className="cities__right-section">
                  <Map
                    offers={sortedCityOffers}
                    city={city}
                    activeOfferId={activeOfferId}
                  />
                </div>
              </div>
            </div>
          )
          : <Spinner/>}
      </main>
    </div>
  );
}

export default MainPage;
