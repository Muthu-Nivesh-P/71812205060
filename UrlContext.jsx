import { createContext, useState } from 'react';

export const UrlContext = createContext();

export const UrlProvider = ({ children }) => {
  const [shortenedUrls, setShortenedUrls] = useState([]);

  const addShortenedUrl = (newUrl) => {
    setShortenedUrls([...shortenedUrls, newUrl]);
  };

  return (
    <UrlContext.Provider value={{ shortenedUrls, addShortenedUrl }}>
      {children}
    </UrlContext.Provider>
  );
};