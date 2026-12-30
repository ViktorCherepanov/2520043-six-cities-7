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
};

const initialState: OffersDataState = {
  offers: [],
  isOffersLoaded: false,
  offer: null,
  isOfferLoaded: false,
  nearbyOffers: [],
  comments: [],
  isCommentsLoaded: false,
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
    default:
      return state;
  }
};

export {offersData};
export type {OffersDataState};
