import {memo, useCallback} from 'react';
import type {MouseEvent} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Link, useNavigate} from 'react-router-dom';
import {AppRoute, AuthorizationStatus} from '../../const';
import {Offer} from '../../types/offer';
import {AppDispatch, RootState} from '../../store';
import {toggleFavoriteAction} from '../../store/api-actions';

export type PlaceCardType = 'cities' | 'favorites' | 'near-places';

type PlaceCardProps = {
  offer: Offer;
  cardType?: PlaceCardType;
  onMouseEnter?: (id: string) => void;
  onMouseLeave?: () => void;
}

function PlaceCard({offer, cardType = 'cities', onMouseEnter, onMouseLeave}: PlaceCardProps){
  const {id, title, type, price, isPremium, rating, previewImage, isFavorite} = offer;
  const isFavorites = cardType === 'favorites';
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const authorizationStatus = useSelector(
    (state: RootState) => state.userProcess.authorizationStatus
  );
  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;

  const handleBookmarkClick = useCallback(
    (evt: MouseEvent<HTMLButtonElement>) => {
      evt.preventDefault();
      if (!isAuthorized) {
        navigate(AppRoute.Login);
        return;
      }
      dispatch(
        toggleFavoriteAction({offerId: id, status: isFavorite ? 0 : 1})
      );
    },
    [isAuthorized, id, isFavorite, dispatch, navigate]
  );

  return (
    <article className={`${cardType}__card place-card`}
      onMouseEnter={() => onMouseEnter?.(id)}
      onMouseLeave={() => onMouseLeave?.()}
    >
      {isPremium &&
        <div className="place-card__mark">
          <span>Premium</span>
        </div>}
      <div
        className={`${cardType}__image-wrapper place-card__image-wrapper`}
      >
        <Link to={`/offer/${id}`}>
          <img className="place-card__image"
            src={previewImage}
            width={isFavorites ? '150' : '260'}
            height={isFavorites ? '110' : '200'}
            alt="Place image"
          />
        </Link>
      </div>
      <div className={isFavorites ? 'favorites__card-info place-card__info' : 'place-card__info'}>
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span
              className="place-card__price-text"
            >&#47;&nbsp;night
            </span>
          </div>
          <button
            className={`place-card__bookmark-button button${isFavorite ? ' place-card__bookmark-button--active' : ''}`}
            type="button"
            onClick={handleBookmarkClick}
          >
            <svg className="place-card__bookmark-icon" width="18"
              height="19"
            >
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">
              {isFavorite ? 'In bookmarks' : 'To bookmarks'}
            </span>
          </button>
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{width: `${rating * 20}%`}}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={`/offer/${id}`}>{title}</Link>
        </h2>
        <p className="place-card__type">{type}</p>
      </div>
    </article>
  );
}

const MemoizedPlaceCard = memo(PlaceCard);

export default MemoizedPlaceCard;
