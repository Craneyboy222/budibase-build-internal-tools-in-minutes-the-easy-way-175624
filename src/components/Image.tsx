import React from 'react';
import { useState } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => setLoading(false);
  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  return (
    <div className={classNames('relative', className)}>
      {isLoading && <div className="spinner" aria-label="Loading image..." />}
      {error ? (
        <div className="error" role="alert">Image failed to load</div>
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={classNames('object-cover', { hidden: isLoading })}
        />
      )}
    </div>
  );
};

Image.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default Image;
