import React from 'react';

interface ReviewProps {
  rating: number;
  maxRating?: number;
  onRate: (rating: number) => void;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5, onRate }) => {
  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  return (
    <div className="flex">
      {stars.map((star) => (
        <button
          key={star}
          onClick={() => onRate(star)}
          className={`h-8 w-8 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          aria-label={`Rate ${star} out of ${maxRating}`}
        >
          &#9733;
        </button>
      ))}
    </div>
  );
};

export default Review;
