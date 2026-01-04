import { SET_AUTH_ID, REMOVE_AUTH_ID } from "../constants"

export const setAuthIDInRedux = (data) => {
    return {
        type: SET_AUTH_ID,
        data: data,
    }
}

export const removeAuthIDFromRedux = () => {
    return {
        type: REMOVE_AUTH_ID,
        data: '',
    }
}