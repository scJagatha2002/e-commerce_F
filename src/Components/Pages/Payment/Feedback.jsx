import * as React from 'react';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../../ApiConfig';

export default function Feedback() {
  const [value, setValue] = React.useState(0);
  const [review, setReview] = React.useState('');
  const [error, setError] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();


  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!value || !review.trim()) {
      setError('Choose a rating and enter a review before submitting.');
      return;
    }

    const requestData = {
      rating: value,
      productId: id,
    };
  
    const requestData1 = {
      productId: id,
      review: review.trim(),
    };

    try {
      setSubmitting(true);
      await api.post('/api/rating/post', requestData);
      await api.post('/api/review/post', requestData1);
      navigate(-1);
    } catch (error) {
      const responseMessage = error.response?.data?.message || error.response?.data?.detail;
      setError(responseMessage || (error.response?.status === 403
        ? 'You can only review products you have ordered.'
        : 'Unable to submit your review. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };
  

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Box sx={{ '& > legend': { mt: 2 } }}>
          <Typography component="legend">Rate this product</Typography>
          <Rating
            name="product-rating"
            value={value}
            onChange={(event, newValue) => setValue(newValue || 0)}
          />
        </Box>
        <TextField
          id="product-review"
          label="Your review"
          multiline
          rows={4}
          value={review}
          onChange={(event) => setReview(event.target.value)}
          fullWidth
          margin="normal"
          required
        />
        {error && <Alert severity="error" className="mb-3">{error}</Alert>}
        <Button type="submit" variant="contained" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit'}
        </Button>
      </form>
    </div>

  );
}