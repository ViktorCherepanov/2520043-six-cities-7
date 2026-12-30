import axios from 'axios';
import {AxiosInstance} from 'axios';
import {Dispatch} from 'redux';
import {
  addComment,
  loadComments,
  loadFavorites,
  loadNearbyOffers,
  loadOffer,
  loadOffers,
  requireAuthorization,
  setCommentSending,
  setCommentsLoaded,
  setFavoritesLoaded,
  setOfferLoaded,
  setOffersLoaded,
  setUserEmail,
  updateOffer,
} from './action';
import {AuthorizationStatus} from '../const';
import {Offer} from '../types/offer';
import {AuthInfo} from '../types/auth-info';
import {Review} from '../types/review';
import {saveToken, dropToken} from '../api';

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

export const postCommentAction =
  ({offerId, comment, rating}: {offerId: string; comment: string; rating: number}) =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      dispatch(setCommentSending(true));
      try {
        const {data} = await api.post<ServerComment>(`/comments/${offerId}`, {
          comment,
          rating,
        });
        dispatch(addComment(adaptServerComment(data)));
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          dropToken();
          api.defaults.headers.common['x-token'] = '';
          dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
          dispatch(setUserEmail(null));
        }
        throw error;
      } finally {
        dispatch(setCommentSending(false));
      }
    };

export const toggleFavoriteAction =
  ({offerId, status}: {offerId: string; status: number}) =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      const {data} = await api.post<Offer>(`/favorite/${offerId}/${status}`);
      dispatch(updateOffer(data));
    };

export const fetchFavoritesAction =
  () =>
    async (dispatch: Dispatch, _getState: () => unknown, api: AxiosInstance) => {
      try {
        const {data} = await api.get<Offer[]>('/favorite');
        dispatch(loadFavorites(data));
      } finally {
        dispatch(setFavoritesLoaded(true));
      }
    };
