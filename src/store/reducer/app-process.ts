import {ActionType, Actions} from '../action';
import {CITIES} from '../../mocks/cities';
import {SortType} from '../../const';
import {City} from '../../types/offer';

type AppState = {
  city: City;
  sortType: SortType;
  activeOfferId: string | null;
};

const initialState: AppState = {
  city: CITIES[0],
  sortType: SortType.Popular,
  activeOfferId: null,
};

const appProcess = (state: AppState = initialState, action: Actions): AppState => {
  switch (action.type) {
    case ActionType.ChangeCity:
      return {...state, city: action.payload};
    case ActionType.ChangeSort:
      return {...state, sortType: action.payload};
    case ActionType.ChangeActiveOffer:
      return {...state, activeOfferId: action.payload};
    default:
      return state;
  }
};

export {appProcess};
export type {AppState};
