import {combineReducers} from '@reduxjs/toolkit';
import {appProcess} from './app-process';
import {offersData} from './offers-data';
import {userProcess} from './user-process';

const reducer = combineReducers({
  appProcess,
  offersData,
  userProcess,
});

export {reducer};
