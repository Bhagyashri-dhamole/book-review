import React from 'react';
import { Star, StarBorder } from '@mui/icons-material';

export default function RatingStars({ value=0, size='small' }) {
  const rounded = Math.round(value);
  return (
    <span>
      {Array.from({ length: 5 }).map((_,i)=> i < rounded ? <Star key={i} fontSize={size} /> : <StarBorder key={i} fontSize={size} />)}
    </span>
  );
}
