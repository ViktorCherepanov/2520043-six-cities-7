import {City, Offer} from '../types/offer';

export enum ActionType {
  ChangeCity = 'CHANGE_CITY',
  FillOffersList = 'FILL_OFFERS_LIST',
}

export const changeCity = (city: City) => ({
  type: ActionType.ChangeCity,
  payload: city,
} as const);

export const fillOffers = (offers: Offer[]) => ({
  type: ActionType.FillOffersList,
  payload: offers,
} as const);

export type Actions = ReturnType<typeof changeCity> | ReturnType<typeof fillOffers>;
