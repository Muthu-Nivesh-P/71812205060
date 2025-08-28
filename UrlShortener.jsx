import React, { useState, useContext } from 'react';
import { TextField, Button, Box, Typography, Container } from '@mui/material';
import { UrlContext } from '../../context/UrlContext';
import { logEvent } from '../../utils/logging';
import './UrlShortener.css';

const UrlShortener = () => {
  const [urls, setUrls] = useState([{ originalUrl: '', validity: '', shortcode: '' }]);
  const { addShortenedUrl } = useContext(UrlContext);

  const handleInputChange = (index, field, value) => {
    const updatedUrls = [...urls];
    updatedUrls[index][field] = value;
    setUrls(updatedUrls);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = urls.every(url => {
      return url.originalUrl && (!url.validity || !isNaN(url.validity));
    });
    if (!isValid) {
      alert('Please provide valid inputs.');
      return;
    }

    const newShortenedUrls = urls.map(url => ({
      originalUrl: url.originalUrl,
      shortenedUrl: `http://localhost:3000/${url.shortcode || Math.random().toString(36).substring(2, 8)}`,
      expiry: new Date(Date.now() + (url.validity || 30) * 60000).toISOString(),
      clicks: 0,
    }));

    newShortenedUrls.forEach(url => {
      addShortenedUrl(url);
      logEvent({
        stack: 'frontend',
        level: 'info',
        package: 'url-shortener',
        message: `URL shortened: ${url.shortenedUrl}`,
      });
    });
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      <form onSubmit={handleSubmit}>
        {urls.map((url, index) => (
          <Box key={index} mb={2}>
            <TextField
              label="Original URL"
              value={url.originalUrl}
              onChange={(e) => handleInputChange(index, 'originalUrl', e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Validity (minutes)"
              type="number"
              value={url.validity}
              onChange={(e) => handleInputChange(index, 'validity', e.target.value)}
              fullWidth
            />
            <TextField
              label="Custom Shortcode"
              value={url.shortcode}
              onChange={(e) => handleInputChange(index, 'shortcode', e.target.value)}
              fullWidth
            />
          </Box>
        ))}
        <Button type="submit" variant="contained" color="primary">Shorten URLs</Button>
      </form>
    </Container>
  );
};

export default UrlShortener;