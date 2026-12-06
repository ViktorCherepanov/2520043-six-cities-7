import {ActionType, Actions} from './action';
import {CITIES} from '../mocks/cities';
import {SortType} from '../const';
import {City, Offer} from '../types/offer';

type State = {
  city: City;
  offers: Offer[];
  sortType: SortType;
  activeOfferId: string | null;
};

const initialState: State = {
  city: CITIES[0],
  offers: [],
  sortType: SortType.Popular,
  activeOfferId: null,
};

const reducer = (state: State = initialState, action: Actions): State => {
  switch (action.type) {
    case ActionType.ChangeCity:
      return {...state, city: action.payload};
    case ActionType.FillOffersList:
      return {...state, offers: action.payload};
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
