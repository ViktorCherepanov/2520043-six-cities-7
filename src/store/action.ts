import {City, Offer} from '../types/offer';
import {AuthorizationStatus, SortType} from '../const';
import {Review} from '../types/review';

export enum ActionType {
  ChangeCity = 'CHANGE_CITY',
  LoadOffers = 'LOAD_OFFERS',
  SetOffersLoaded = 'SET_OFFERS_LOADED',
  LoadOffer = 'LOAD_OFFER',
  SetOfferLoaded = 'SET_OFFER_LOADED',
  LoadNearbyOffers = 'LOAD_NEARBY_OFFERS',
  LoadFavorites = 'LOAD_FAVORITES',
  SetFavoritesLoaded = 'SET_FAVORITES_LOADED',
  LoadComments = 'LOAD_COMMENTS',
  SetCommentsLoaded = 'SET_COMMENTS_LOADED',
  AddComment = 'ADD_COMMENT',
  SetCommentSending = 'SET_COMMENT_SENDING',
  RequireAuthorization = 'REQUIRE_AUTHORIZATION',
  SetUserEmail = 'SET_USER_EMAIL',
  ChangeSort = 'CHANGE_SORT',
  ChangeActiveOffer = 'CHANGE_ACTIVE_OFFER',
  UpdateOffer = 'UPDATE_OFFER',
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

export const loadOffer = (offer: Offer | null) => ({
  type: ActionType.LoadOffer,
  payload: offer,
} as const);

export const setOfferLoaded = (isOfferLoaded: boolean) => ({
  type: ActionType.SetOfferLoaded,
  payload: isOfferLoaded,
} as const);

export const loadNearbyOffers = (nearbyOffers: Offer[]) => ({
  type: ActionType.LoadNearbyOffers,
  payload: nearbyOffers,
} as const);

export const loadFavorites = (favorites: Offer[]) => ({
  type: ActionType.LoadFavorites,
  payload: favorites,
} as const);

export const setFavoritesLoaded = (isFavoritesLoaded: boolean) => ({
  type: ActionType.SetFavoritesLoaded,
  payload: isFavoritesLoaded,
} as const);

export const loadComments = (comments: Review[]) => ({
  type: ActionType.LoadComments,
  payload: comments,
} as const);

export const setCommentsLoaded = (isCommentsLoaded: boolean) => ({
  type: ActionType.SetCommentsLoaded,
  payload: isCommentsLoaded,
} as const);

export const addComment = (comment: Review) => ({
  type: ActionType.AddComment,
  payload: comment,
} as const);

export const setCommentSending = (isCommentSending: boolean) => ({
  type: ActionType.SetCommentSending,
  payload: isCommentSending,
} as const);

export const requireAuthorization = (status: AuthorizationStatus) => ({
  type: ActionType.RequireAuthorization,
  payload: status,
} as const);

export const setUserEmail = (email: string | null) => ({
  type: ActionType.SetUserEmail,
  payload: email,
} as const);

export const changeSort = (sortType: SortType) => ({
  type: ActionType.ChangeSort,
  payload: sortType,
} as const);

export const changeActiveOffer = (activeOfferId: string | null) => ({
  type: ActionType.ChangeActiveOffer,
  payload: activeOfferId,
} as const);

export const updateOffer = (updatedOffer: Offer) => ({
  type: ActionType.UpdateOffer,
  payload: updatedOffer,
} as const);

export type Actions =
  | ReturnType<typeof changeCity>
  | ReturnType<typeof loadOffers>
  | ReturnType<typeof setOffersLoaded>
  | ReturnType<typeof loadOffer>
  | ReturnType<typeof setOfferLoaded>
  | ReturnType<typeof loadNearbyOffers>
  | ReturnType<typeof loadFavorites>
  | ReturnType<typeof setFavoritesLoaded>
  | ReturnType<typeof loadComments>
  | ReturnType<typeof setCommentsLoaded>
  | ReturnType<typeof addComment>
  | ReturnType<typeof setCommentSending>
  | ReturnType<typeof requireAuthorization>
  | ReturnType<typeof setUserEmail>
  | ReturnType<typeof changeSort>
  | ReturnType<typeof changeActiveOffer>
  | ReturnType<typeof updateOffer>;
