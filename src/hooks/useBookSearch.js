import { useState, useCallback } from 'react';
import { searchBooks as searchBooksAPI } from '../utils/api';

const useBookSearch = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [currentSearchTerm, setCurrentSearchTerm] = useState('');

  const searchBooks = useCallback(async (searchTerm) => {
    if (!searchTerm.trim()) {
      setError('Please enter a book title to search');
      return;
    }

    setLoading(true);
    setError('');
    setHasSearched(true);
    setCurrentSearchTerm(searchTerm);
    
    try {
      const results = await searchBooksAPI(searchTerm);
      setBooks(results);
      
      if (results.length === 0) {
        setError('No books found. Try a different search term.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error('Error fetching books:', err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError('');
  }, []);

  const resetSearch = useCallback(() => {
    setBooks([]);
    setLoading(false);
    setError('');
    setHasSearched(false);
    setCurrentSearchTerm('');
  }, []);

  return {
    books,
    loading,
    error,
    hasSearched,
    currentSearchTerm,
    searchBooks,
    clearError,
    resetSearch
  };
};

export default useBookSearch;