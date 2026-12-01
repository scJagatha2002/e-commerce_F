import { CREATE_PAYMENT_SUCCESS, CREATE_PAYMENT_REQUEST, CREATE_PAYMENT_FAILURE } from "./ActionType";
import { api } from "../../ApiConfig";

export const createPayment = (orderId) => async (dispatch) => {
    dispatch({ type: CREATE_PAYMENT_REQUEST });
    try {
        const { data } = await api.post(`/api/payment/${orderId}`);
        if (!data.payment_link_url) {
            throw new Error("Stripe did not return a checkout URL.");
        }
        dispatch({ type: CREATE_PAYMENT_SUCCESS, payload: data });
        window.location.href = data.payment_link_url;
    } catch (error) {
        dispatch({
            type: CREATE_PAYMENT_FAILURE,
            payload: error.response?.data?.message || error.response?.data?.detail || error.message
        });
        throw error;
    }
}