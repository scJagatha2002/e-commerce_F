import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getOrderById } from '../../../Redux/Order/ActionCreator';
import { Alert, AlertTitle } from '@mui/material';
import Stepper from './Stepper.jsx';
import OrderItemCard from './OrderItemCard.jsx';
import { useParams } from 'react-router-dom';
import NavigationBar from '../HomePage/NavigationBar.jsx';
import Footer from './footer.jsx';
import { api } from '../../../ApiConfig';
const PaymentSuccess = () => {
    const params = useParams();
    const order_Id = params.orderId;
    const sessionId = new URLSearchParams(window.location.search).get('session_id');
    const [paymentStatus, setPaymentStatus] = useState('verifying');
    const [paymentError, setPaymentError] = useState('');

    const dispatch = useDispatch();
    
    useEffect(() => {
        let isCurrent = true;
        if (!sessionId) {
            setPaymentStatus('failed');
            setPaymentError('Stripe did not return a checkout session for this order.');
            return () => {
                isCurrent = false;
            };
        }

        api.post(`/api/payment/verify/${order_Id}`, null, { params: { session_id: sessionId } })
            .then(() => {
                if (!isCurrent) return;
                setPaymentStatus('success');
                dispatch(getOrderById(order_Id));
                window.dispatchEvent(new Event('cart-updated'));
            })
            .catch((error) => {
                if (!isCurrent) return;
                setPaymentError(error.response?.data?.message || error.response?.data?.detail
                    || 'Stripe could not confirm this payment.');
                setPaymentStatus('failed');
            });

        return () => {
            isCurrent = false;
        };
    }, [dispatch, order_Id, sessionId])

    return (
        <div className='px-2 bg-orange-100'>
            <NavigationBar/>
            <div className='flex flex-col justify-center items-center p-3'>
                <Alert
                    variant='filled'
                    severity={paymentStatus === 'success' ? 'success' : paymentStatus === 'failed' ? 'error' : 'info'}
                    sx={{ mb: 6, width: "fit-content" }}
                >
                    <AlertTitle>
                        {paymentStatus === 'success' ? 'Stripe test payment successful'
                            : paymentStatus === 'failed' ? 'Payment not confirmed' : 'Verifying Stripe payment'}
                    </AlertTitle>
                    {paymentStatus === 'success'
                        ? 'Your order is placed. Stripe test mode does not charge real money.'
                        : paymentStatus === 'failed' ? paymentError : 'Please wait while Stripe confirms your payment.'}
                </Alert>
            </div>
            {paymentStatus === 'success' && (
                <>
                    <div className='overflow-auto'>
                        <Stepper/>
                    </div>
                    <OrderItemCard/>
                </>
            )}
            <Footer/>
        </div>
       
    )
}

export default PaymentSuccess;