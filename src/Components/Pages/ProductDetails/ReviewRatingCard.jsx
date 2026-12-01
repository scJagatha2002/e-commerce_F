import React from 'react';
import Avatar from '@mui/material/Avatar';
import Rating from '@mui/material/Rating';
import { deepOrange } from '@mui/material/colors';

const ReviewRatingCard = (props) => {
    return (
        <div className='flex flex-row p-6 text-black'>
            <div className="avatar">
                <Avatar sx={{ bgcolor: deepOrange[500] }}>
                    {props.review?.user?.firstName?.charAt(0) || 'C'}
                </Avatar>
            </div>
            <div className='flex flex-col ml-2'>
                <p className='text-left'>{props.review?.user?.firstName || 'Customer'}</p>
                <p className='text-left'>{props.review?.createdAt && props.review?.createdAt.substring(0, 10)}</p>
                {props.rating != null && <Rating value={props.rating} readOnly size="small" />}
                <p className='text-left'>"{props.review?.review}"</p>
            </div>
        </div>
    )
}

export default ReviewRatingCard;