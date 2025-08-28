import React, { useContext } from 'react';
import { Box, Typography, Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { UrlContext } from '../../context/UrlContext';
import './Statistics.css';

const Statistics = () => {
  const { shortenedUrls } = useContext(UrlContext);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Statistics</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Shortened URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Expires At</TableCell>
              <TableCell>Clicks</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {shortenedUrls.map((url, index) => (
              <TableRow key={index}>
                <TableCell>{url.shortenedUrl}</TableCell>
                <TableCell>{url.originalUrl}</TableCell>
                <TableCell>{new Date().toLocaleString()}</TableCell>
                <TableCell>{new Date(url.expiry).toLocaleString()}</TableCell>
                <TableCell>{url.clicks}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Statistics;