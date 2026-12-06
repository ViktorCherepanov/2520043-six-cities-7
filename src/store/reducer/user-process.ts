import {ActionType, Actions} from '../action';
import {AuthorizationStatus} from '../../const';

type UserProcessState = {
  authorizationStatus: AuthorizationStatus;
  userEmail: string | null;
};

const initialState: UserProcessState = {
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
};

const userProcess = (state: UserProcessState = initialState, action: Actions): UserProcessState => {
  switch (action.type) {
    case ActionType.RequireAuthorization:
      return {...state, authorizationStatus: action.payload};
    case ActionType.SetUserEmail:
      return {...state, userEmail: action.payload};
    default:
      return state;
  }
};

export {userProcess};
export type {UserProcessState};
