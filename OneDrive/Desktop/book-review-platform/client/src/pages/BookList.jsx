import React, { useEffect, useState, useMemo } from 'react';
import { Grid, Card, CardContent, Typography, TextField, CardActionArea, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import api from '../api';
import RatingStars from '../components/RatingStars';

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [q, setQ] = useState('');

  useEffect(()=>{
    api.get('/books').then(res=> setBooks(res.data)).catch(console.error);
  },[]);

  const filtered = useMemo(()=>{
    const s = q.trim().toLowerCase();
    if (!s) return books;
    return books.filter(b =>
      b.title.toLowerCase().includes(s) || b.author.toLowerCase().includes(s)
    );
  }, [q, books]);

  return (
    <Box>
      <TextField fullWidth placeholder="Search by title or author..." value={q} onChange={e=>setQ(e.target.value)} sx={{ mb:3 }} />
      <Grid container spacing={2}>
        {filtered.map(b => (
          <Grid item xs={12} sm={6} md={4} key={b._id}>
            <Card>
              <CardActionArea component={Link} to={`/books/${b._id}`}>
                <CardContent>
                  <Typography variant="h6">{b.title}</Typography>
                  <Typography variant="subtitle2" color="text.secondary">{b.author}</Typography>
                  <Box sx={{ mt:1, display:'flex', alignItems:'center', gap:1 }}>
                    <RatingStars value={b.avgRating || 0} />
                    <Typography variant="body2">({(b.avgRating||0).toFixed(1)}) • {b.reviewCount||0} reviews</Typography>
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
