import {AxiosInstance} from 'axios';
import {Dispatch} from 'redux';
import {loadOffers, setOffersLoaded} from './action';
import {Offer} from '../types/offer';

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
