import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Paper, Typography, Box, TextField, Button, Divider, List, ListItem, ListItemText } from '@mui/material';
import api from '../api';
import RatingStars from '../components/RatingStars';

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const token = localStorage.getItem('token');

  const load = async () => {
    const { data } = await api.get(`/books/${id}`);
    setBook(data);
  };

  useEffect(()=>{ load(); }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reviews', { bookId: id, rating: Number(rating), comment });
      setComment('');
      await load();
    } catch (e) {
      alert(e.response?.data?.error || 'Failed');
    }
  };

  if (!book) return null;

  return (
    <Box>
      <Paper sx={{ p:3, mb:3 }}>
        <Typography variant="h4">{book.title}</Typography>
        <Typography variant="subtitle1" color="text.secondary">{book.author}</Typography>
        <Box sx={{ mt:1, display:'flex', alignItems:'center', gap:1 }}>
          <RatingStars value={book.avgRating || 0} />
          <Typography variant="body2">({(book.avgRating||0).toFixed(1)}) • {book.reviewCount||0} reviews</Typography>
        </Box>
        <Typography sx={{ mt:2 }}>{book.description}</Typography>
      </Paper>

      <Paper sx={{ p:3, mb:3 }}>
        <Typography variant="h6" sx={{ mb:2 }}>Add / Update Your Review</Typography>
        {token ? (
          <Box component="form" onSubmit={submit} sx={{ display:'grid', gap:2, maxWidth: 480 }}>
            <TextField label="Rating (1-5)" type="number" inputProps={{ min:1, max:5 }} value={rating} onChange={e=>setRating(e.target.value)} />
            <TextField label="Comment" multiline rows={3} value={comment} onChange={e=>setComment(e.target.value)} />
            <Button type="submit" variant="contained">Submit</Button>
          </Box>
        ) : (
          <Typography color="text.secondary">Please login to add a review.</Typography>
        )}
      </Paper>

      <Paper sx={{ p:3 }}>
        <Typography variant="h6">Reviews</Typography>
        <Divider sx={{ my:2 }} />
        <List>
          {book.reviews.length === 0 && <Typography>No reviews yet.</Typography>}
          {book.reviews.map(r => (
            <ListItem key={r._id} alignItems="flex-start">
              <ListItemText
                primary={<><RatingStars value={r.rating} /> <strong> {r.userId?.name || 'User'} </strong></>}
                secondary={<>
                  <Typography component="span" variant="body2">{r.comment || '(no comment)'}</Typography>
                  <br />
                  <Typography component="span" variant="caption" color="text.secondary">
                    {new Date(r.createdAt).toLocaleString()}
                  </Typography>
                </>}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
