import { useContext } from 'react';
import { UrlContext } from '../context/UrlContext';

export const useUrlShortener = () => {
  return useContext(UrlContext);
};