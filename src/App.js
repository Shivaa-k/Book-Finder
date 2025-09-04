import React from 'react';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import ErrorMessage from './components/ErrorMessage';
import useBookSearch from './hooks/useBookSearch';
import './styles/app.css';

function App() {
  const {
    books,
    loading,
    error,
    hasSearched,
    currentSearchTerm,
    searchBooks,
    clearError
  } = useBookSearch();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📚 Book Finder</h1>
          <p className="text-gray-600">Discover books using the Open Library API</p>
        </header>

        {/* Search Bar */}
        <SearchBar onSearch={searchBooks} isLoading={loading} />

        {/* Error Message */}
        <ErrorMessage error={error} onDismiss={clearError} />

        {/* Book List */}
        <main>
          <BookList
            books={books}
            isLoading={loading}
            searchTerm={currentSearchTerm}
            hasSearched={hasSearched}
          />
        </main>
      </div>
    </div>
  );
}

export default App;