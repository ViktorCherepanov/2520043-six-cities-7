import {ActionType, Actions} from './action';
import {CITIES} from '../mocks/cities';
import {City, Offer} from '../types/offer';

type State = {
  city: City;
  offers: Offer[];
};

const initialState: State = {
  city: CITIES[0],
  offers: [],
};

const reducer = (state: State = initialState, action: Actions): State => {
  switch (action.type) {
    case ActionType.ChangeCity:
      return {...state, city: action.payload};
    case ActionType.FillOffersList:
      return {...state, offers: action.payload};
    default:
      return state;
  }
};

export {reducer};
export type {State};
