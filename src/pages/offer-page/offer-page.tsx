import {useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Navigate} from 'react-router-dom';
import {useParams} from 'react-router-dom';
import Map from '../../components/map/map.tsx';
import OffersList from '../../components/offers-list/offers-list.tsx';
import ReviewsList from '../../components/reviews-list/reviews-list.tsx';
import Spinner from '../../components/spinner/spinner.tsx';
import {AppRoute} from '../../const';
import {AppDispatch, RootState} from '../../store';
import {
  fetchCommentsAction,
  fetchNearbyOffersAction,
  fetchOfferAction,
} from '../../store/api-actions';

const MAX_GALLERY_IMAGES = 6;
const MAX_COMMENTS = 10;

function OfferPage() {
  const {id} = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const offer = useSelector((state: RootState) => state.offersData.offer);
  const isOfferLoaded = useSelector(
    (state: RootState) => state.offersData.isOfferLoaded
  );
  const nearbyOffers = useSelector(
    (state: RootState) => state.offersData.nearbyOffers
  );
  const comments = useSelector((state: RootState) => state.offersData.comments);

  const mapOffers = useMemo(
    () => (offer === null
      ? nearbyOffers.slice(0, 3)
      : [offer, ...nearbyOffers.slice(0, 3)]),
    [offer, nearbyOffers]
  );

  useEffect(() => {
    if (id === undefined) {
      return;
    }
    dispatch(fetchOfferAction(id));
    dispatch(fetchNearbyOffersAction(id));
    dispatch(fetchCommentsAction(id));
  }, [id, dispatch]);

  if (!isOfferLoaded) {
    return <Spinner/>;
  }

  if (offer === null) {
    return <Navigate to={AppRoute.NotFound} replace/>;
  }

  const offerType = offer.type.charAt(0).toUpperCase() + offer.type.slice(1);
  const visibleComments = [...comments]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, MAX_COMMENTS);

  return (
    <main className="page__main page__main--offer">
      <section className="offer">
        <div className="offer__gallery-container container">
          <div className="offer__gallery">
            {offer.images?.slice(0, MAX_GALLERY_IMAGES).map((image) => (
              <div className="offer__image-wrapper" key={image}>
                <img className="offer__image" src={image} alt="Photo studio"/>
              </div>
            ))}
          </div>
        </div>
        <div className="offer__container container">
          <div className="offer__wrapper">
            {offer.isPremium &&
              <div className="offer__mark">
                <span>Premium</span>
              </div>}
            <div className="offer__name-wrapper">
              <h1 className="offer__name">
                {offer.title}
              </h1>
              <button className="offer__bookmark-button button" type="button">
                <svg className="offer__bookmark-icon" width="31" height="33">
                  <use xlinkHref="#icon-bookmark"></use>
                </svg>
                <span className="visually-hidden">To bookmarks</span>
              </button>
            </div>
            <div className="offer__rating rating">
              <div className="offer__stars rating__stars">
                <span style={{width: `${Math.round(offer.rating) * 20}%`}}></span>
                <span className="visually-hidden">Rating</span>
              </div>
              <span className="offer__rating-value rating__value">
                {offer.rating.toFixed(1)}
              </span>
            </div>
            <ul className="offer__features">
              <li className="offer__feature offer__feature--entire">
                {offerType}
              </li>
              <li className="offer__feature offer__feature--bedrooms">
                {offer.bedrooms} {offer.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
              </li>
              <li className="offer__feature offer__feature--adults">
                Max {offer.maxAdults} {offer.maxAdults === 1 ? 'adult' : 'adults'}
              </li>
            </ul>
            <div className="offer__price">
              <b className="offer__price-value">&euro;{offer.price}</b>
              <span className="offer__price-text">&nbsp;night</span>
            </div>
            <div className="offer__inside">
              <h2 className="offer__inside-title">What&apos;s inside</h2>
              <ul className="offer__inside-list">
                {offer.goods?.map((good) => (
                  <li className="offer__inside-item" key={good}>
                    {good}
                  </li>
                ))}
              </ul>
            </div>
            <div className="offer__host">
              <h2 className="offer__host-title">Meet the host</h2>
              <div className="offer__host-user user">
                <div
                  className={`offer__avatar-wrapper user__avatar-wrapper${offer.host?.isPro ? ' offer__avatar-wrapper--pro' : ''}`}
                >
                  <img className="offer__avatar user__avatar"
                    src={offer.host?.avatarUrl} width="74" height="74"
                    alt="Host avatar"
                  />
                </div>
                <span className="offer__user-name">
                  {offer.host?.name}
                </span>
                {offer.host?.isPro &&
                  <span className="offer__user-status">
                    Pro
                  </span>}
              </div>
              <div className="offer__description">
                <p className="offer__text">
                  {offer.description}
                </p>
              </div>
            </div>
            <ReviewsList reviews={visibleComments} offerId={offer.id} />
          </div>
        </div>
        <Map
          offers={mapOffers}
          city={offer.city}
          className="offer__map"
          activeOfferId={offer.id}
        />
      </section>
      <div className="container">
        <section className="near-places places">
          <h2 className="near-places__title">Other places in the
            neighbourhood
          </h2>
          <div className="near-places__list places__list">
            <OffersList offers={nearbyOffers.slice(0, 3)} cardType="near-places" />
          </div>
        </section>
      </div>
    </main>
  );
}

export default OfferPage;
