import {AxiosInstance} from 'axios';
import {Dispatch} from 'redux';
import {
  loadComments,
  loadNearbyOffers,
  loadOffer,
  loadOffers,
  requireAuthorization,
  setCommentsLoaded,
  setOfferLoaded,
  setOffersLoaded,
  setUserEmail,
} from './action';
import {AuthorizationStatus} from '../const';
import {Offer} from '../types/offer';
import {AuthInfo} from '../types/auth-info';
import {Review} from '../types/review';
import {saveToken} from '../api';

type ServerComment = {
  id: string;
  date: string;
  user: {
    name: string;
    avatarUrl: string;
    isPro: boolean;
  };
  comment: string;
  rating: number;
};

const adaptServerComment = (serverComment: ServerComment): Review => ({
  id: serverComment.id,
  user: serverComment.user,
  rating: serverComment.rating,
  comment: serverComment.comment,
  date: serverComment.date.slice(0, 10),
});

export const fetchOffersAction =
  () =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      try {
        const {data} = await api.get<Offer[]>('/offers');
        dispatch(loadOffers(data));
      } finally {
        dispatch(setOffersLoaded(true));
      }
    };

export const checkAuthAction =
  () =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      try {
        const {data} = await api.get<AuthInfo>('/login');
        saveToken(data.token);
        dispatch(requireAuthorization(AuthorizationStatus.Auth));
        dispatch(setUserEmail(data.email));
      } catch {
        dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
      }
    };

export const loginAction =
  ({email, password}: {email: string; password: string}) =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      const {data} = await api.post<AuthInfo>('/login', {email, password});
      saveToken(data.token);
      api.defaults.headers.common['x-token'] = data.token;
      dispatch(requireAuthorization(AuthorizationStatus.Auth));
      dispatch(setUserEmail(data.email));
    };

export const fetchOfferAction =
  (id: string) =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      try {
        const {data} = await api.get<Offer>(`/offers/${id}`);
        dispatch(loadOffer(data));
      } catch {
        dispatch(loadOffer(null));
      } finally {
        dispatch(setOfferLoaded(true));
      }
    };

export const fetchNearbyOffersAction =
  (id: string) =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      const {data} = await api.get<Offer[]>(`/offers/${id}/nearby`);
      dispatch(loadNearbyOffers(data));
    };

export const fetchCommentsAction =
  (id: string) =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      try {
        const {data} = await api.get<ServerComment[]>(`/comments/${id}`);
        dispatch(loadComments(data.map(adaptServerComment)));
      } finally {
        dispatch(setCommentsLoaded(true));
      }
    };
