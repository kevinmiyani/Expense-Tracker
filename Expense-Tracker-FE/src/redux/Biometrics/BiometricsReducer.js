import { SET_BIOMETRICS, REMOVE_BIOMETRICS } from "../constants";

const initialState = false;

export const BiometricsReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_BIOMETRICS:
            return action.data;
        case REMOVE_BIOMETRICS:
            return false;
        default:
            return state;
    }
}