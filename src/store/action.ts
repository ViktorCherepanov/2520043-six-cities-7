import {City, Offer} from '../types/offer';
import {SortType} from '../const';

export enum ActionType {
  ChangeCity = 'CHANGE_CITY',
  FillOffersList = 'FILL_OFFERS_LIST',
  ChangeSort = 'CHANGE_SORT',
  ChangeActiveOffer = 'CHANGE_ACTIVE_OFFER',
}

export const changeCity = (city: City) => ({
  type: ActionType.ChangeCity,
  payload: city,
} as const);

export const fillOffers = (offers: Offer[]) => ({
  type: ActionType.FillOffersList,
  payload: offers,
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
  | ReturnType<typeof fillOffers>
  | ReturnType<typeof changeSort>
  | ReturnType<typeof changeActiveOffer>;
