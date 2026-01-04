import { REMOVE_BIOMETRICS, SET_BIOMETRICS } from "../constants"

export const setBiometricsInRedux = (data) => {
    return {
        type: SET_BIOMETRICS,
        data: data,
    }
}

export const removeBiometricsFromRedux = () => {
    return {
        type: REMOVE_BIOMETRICS,
        data: false,
    }
}