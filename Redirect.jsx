import React, { useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UrlContext } from '../../context/UrlContext';
import { Typography } from '@mui/material'; // Add this import
import './Redirect.css';

const Redirect = () => {
  const { shortcode } = useParams();
  const { shortenedUrls } = useContext(UrlContext);
  const navigate = useNavigate();

  useEffect(() => {
    const url = shortenedUrls.find(u => u.shortenedUrl.includes(shortcode));
    if (url) {
      window.location.href = url.originalUrl;
    } else {
      navigate('/');
    }
  }, [shortcode, shortenedUrls, navigate]);

  return (
    <div className="Redirect">
      <Typography variant="h6">Redirecting...</Typography>
    </div>
  );
};

export default Redirect;