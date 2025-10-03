
import type { AppState } from "./types";
import type { appStateAction } from "./types";

export const initialAppState: AppState = {
    snackBarInfo: null,
    openSnackBar: false,
    token: "",
    currentUser: null,
    selectedPage: "dashboard",
    users: [],
    roles: [],
    statuses: [],
};

export function appReducer(state: AppState, action: appStateAction): AppState {
    switch (action.type) {
        case "setSnackBarInfo": {
            const newState: AppState = { ...state, snackBarInfo: action.value };
            return newState;
        }
        case "setOpenSnackBar": {
            const newState: AppState = { ...state, openSnackBar: action.value };
            return newState;
        }
        case "setToken": {
            const newState: AppState = { ...state, token: action.value };
            return newState;
        }
        case "setCurrentUser": {
            const newState: AppState = { ...state, currentUser: action.value };
            return newState;
        }
        case "setSelectedPage": {
            const newState: AppState = { ...state, selectedPage: action.value };
            return newState
        }
        case "setUsers": {
            const newState: AppState = { ...state, users: action.value };
            return newState
        }
        case "setRoles": {
            const newState: AppState = { ...state, roles: action.value };
            return newState
        }
        case "setStatuses": {
            const newState: AppState = { ...state, statuses: action.value };
            return newState
        }
        default:
            return state;
    }
}