import {ActionType, Actions} from '../action';
import {Offer} from '../../types/offer';
import {Review} from '../../types/review';

type OffersDataState = {
  offers: Offer[];
  isOffersLoaded: boolean;
  offer: Offer | null;
  isOfferLoaded: boolean;
  nearbyOffers: Offer[];
  comments: Review[];
  isCommentsLoaded: boolean;
  isCommentSending: boolean;
  favorites: Offer[];
  isFavoritesLoaded: boolean;
};

const initialState: OffersDataState = {
  offers: [],
  isOffersLoaded: false,
  offer: null,
  isOfferLoaded: false,
  nearbyOffers: [],
  comments: [],
  isCommentsLoaded: false,
  isCommentSending: false,
  favorites: [],
  isFavoritesLoaded: false,
};

const offersData = (state: OffersDataState = initialState, action: Actions): OffersDataState => {
  switch (action.type) {
    case ActionType.LoadOffers:
      return {...state, offers: action.payload};
    case ActionType.SetOffersLoaded:
      return {...state, isOffersLoaded: action.payload};
    case ActionType.LoadOffer:
      return {...state, offer: action.payload};
    case ActionType.SetOfferLoaded:
      return {...state, isOfferLoaded: action.payload};
    case ActionType.LoadNearbyOffers:
      return {...state, nearbyOffers: action.payload};
    case ActionType.LoadComments:
      return {...state, comments: action.payload};
    case ActionType.SetCommentsLoaded:
      return {...state, isCommentsLoaded: action.payload};
    case ActionType.UpdateOffer:
      return {
        ...state,
        offers: state.offers.map((offer) =>
          offer.id === action.payload.id ? action.payload : offer
        ),
        favorites: state.favorites.map((offer) =>
          offer.id === action.payload.id ? action.payload : offer
        ),
        offer:
          state.offer?.id === action.payload.id ? action.payload : state.offer,
      };
    case ActionType.LoadFavorites:
      return {...state, favorites: action.payload};
    case ActionType.SetFavoritesLoaded:
      return {...state, isFavoritesLoaded: action.payload};
    case ActionType.AddComment:
      return {...state, comments: [...state.comments, action.payload]};
    case ActionType.SetCommentSending:
      return {...state, isCommentSending: action.payload};
    default:
      return state;
  }
};

export {offersData};
export type {OffersDataState};
