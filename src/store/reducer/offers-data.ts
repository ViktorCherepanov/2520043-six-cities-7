import {ActionType, Actions} from '../action';
import {Offer} from '../../types/offer';

type OffersDataState = {
  offers: Offer[];
  isOffersLoaded: boolean;
};

const initialState: OffersDataState = {
  offers: [],
  isOffersLoaded: false,
};

const offersData = (state: OffersDataState = initialState, action: Actions): OffersDataState => {
  switch (action.type) {
    case ActionType.LoadOffers:
      return {...state, offers: action.payload};
    case ActionType.SetOffersLoaded:
      return {...state, isOffersLoaded: action.payload};
    default:
      return state;
  }
};

export {offersData};
export type {OffersDataState};
