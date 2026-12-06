import {ActionType, Actions} from './action';
import {CITIES} from '../mocks/cities';
import {AuthorizationStatus, SortType} from '../const';
import {City, Offer} from '../types/offer';

type State = {
  city: City;
  offers: Offer[];
  isOffersLoaded: boolean;
  authorizationStatus: AuthorizationStatus;
  userEmail: string | null;
  sortType: SortType;
  activeOfferId: string | null;
};

const initialState: State = {
  city: CITIES[0],
  offers: [],
  isOffersLoaded: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
  sortType: SortType.Popular,
  activeOfferId: null,
};

const reducer = (state: State = initialState, action: Actions): State => {
  switch (action.type) {
    case ActionType.ChangeCity:
      return {...state, city: action.payload};
    case ActionType.LoadOffers:
      return {...state, offers: action.payload};
    case ActionType.SetOffersLoaded:
      return {...state, isOffersLoaded: action.payload};
    case ActionType.RequireAuthorization:
      return {...state, authorizationStatus: action.payload};
    case ActionType.SetUserEmail:
      return {...state, userEmail: action.payload};
    case ActionType.ChangeSort:
      return {...state, sortType: action.payload};
    case ActionType.ChangeActiveOffer:
      return {...state, activeOfferId: action.payload};
    default:
      return state;
  }
};

export {reducer};
export type {State};
