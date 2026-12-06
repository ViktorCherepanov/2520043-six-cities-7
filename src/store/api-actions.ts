import {AxiosInstance} from 'axios';
import {Dispatch} from 'redux';
import {
  loadOffers,
  requireAuthorization,
  setOffersLoaded,
  setUserEmail,
} from './action';
import {AuthorizationStatus} from '../const';
import {Offer} from '../types/offer';
import {AuthInfo} from '../types/auth-info';
import {saveToken} from '../api';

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
