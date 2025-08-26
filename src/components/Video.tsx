import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, autoPlay = false, loop = false, className }) => {
  return (
    <video
      className={className}
      src={src}
      controls={controls}
      autoPlay={autoPlay}
      loop={loop}
      aria-label="Video content"
    />
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  controls: PropTypes.bool,
  autoPlay: PropTypes.bool,
  loop: PropTypes.bool,
  className: PropTypes.string,
};

export default Video;
