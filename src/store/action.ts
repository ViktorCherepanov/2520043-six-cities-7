import {City, Offer} from '../types/offer';
import {SortType} from '../const';

export enum ActionType {
  ChangeCity = 'CHANGE_CITY',
  LoadOffers = 'LOAD_OFFERS',
  SetOffersLoaded = 'SET_OFFERS_LOADED',
  ChangeSort = 'CHANGE_SORT',
  ChangeActiveOffer = 'CHANGE_ACTIVE_OFFER',
}

export const changeCity = (city: City) => ({
  type: ActionType.ChangeCity,
  payload: city,
} as const);

export const loadOffers = (offers: Offer[]) => ({
  type: ActionType.LoadOffers,
  payload: offers,
} as const);

export const setOffersLoaded = (isOffersLoaded: boolean) => ({
  type: ActionType.SetOffersLoaded,
  payload: isOffersLoaded,
} as const);

export const changeSort = (sortType: SortType) => ({
  type: ActionType.ChangeSort,
  payload: sortType,
} as const);

export const changeActiveOffer = (activeOfferId: string | null) => ({
  type: ActionType.ChangeActiveOffer,
  payload: activeOfferId,
} as const);

export type Actions =
  | ReturnType<typeof changeCity>
  | ReturnType<typeof loadOffers>
  | ReturnType<typeof setOffersLoaded>
  | ReturnType<typeof changeSort>
  | ReturnType<typeof changeActiveOffer>;
