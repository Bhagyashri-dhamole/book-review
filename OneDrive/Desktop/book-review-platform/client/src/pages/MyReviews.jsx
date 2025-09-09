import React, { useEffect, useState } from 'react';
import { Paper, Typography, List, ListItem, ListItemText } from '@mui/material';
import api from '../api';

export default function MyReviews() {
  const [items, setItems] = useState([]);

  useEffect(()=>{
    // Simple client-side filter: fetch all books then flatten reviews of current user.
    async function load() {
      const { data: books } = await api.get('/books');
      const me = JSON.parse(localStorage.getItem('user'));
      const reviews = [];
      for (const b of books) {
        const { data } = await api.get(`/books/${b._id}`);
        data.reviews.forEach(r => {
          if (r.userId?._id === me.id) reviews.push({ ...r, book: { title: data.title, id: data._id } });
        });
      }
      setItems(reviews);
    }
    load();
  }, []);

  return (
    <Paper sx={{ p:3 }}>
      <Typography variant="h6" sx={{ mb:2 }}>My Reviews</Typography>
      <List>
        {items.length === 0 && <Typography>No reviews yet.</Typography>}
        {items.map(r => (
          <ListItem key={r._id}>
            <ListItemText
              primary={`${r.book.title} — ${r.rating}★`}
              secondary={r.comment || '(no comment)'}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
