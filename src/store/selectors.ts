import {createSelector} from '@reduxjs/toolkit';
import {SortType} from '../const';
import {RootState} from './index';

export const selectCity = (state: RootState) => state.appProcess.city;
export const selectSortType = (state: RootState) => state.appProcess.sortType;
export const selectOffers = (state: RootState) => state.offersData.offers;

export const selectCityOffers = createSelector(
  [selectOffers, selectCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city.name)
);

export const selectSortedCityOffers = createSelector(
  [selectCityOffers, selectSortType],
  (cityOffers, sortType) => {
    switch (sortType) {
      case SortType.PriceLowToHigh:
        return [...cityOffers].sort((a, b) => a.price - b.price);
      case SortType.PriceHighToLow:
        return [...cityOffers].sort((a, b) => b.price - a.price);
      case SortType.TopRatedFirst:
        return [...cityOffers].sort((a, b) => b.rating - a.rating);
      default:
        return cityOffers;
    }
  }
);

export const selectFavoriteOffers = createSelector(
  [selectOffers],
  (offers) => offers.filter((offer) => offer.isFavorite)
);

export const selectFavoritesCount = createSelector(
  [selectFavoriteOffers],
  (favoriteOffers) => favoriteOffers.length
);
