import React from 'react';
import BookCard from './BookCard';

const BookList = ({ books, isLoading, searchTerm, hasSearched }) => {
  // Loading State
  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="text-gray-600 mt-2">Searching for books...</p>
      </div>
    );
  }

  // Initial State (no search performed yet)
  if (!hasSearched) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">Start by searching for a book title above</p>
      </div>
    );
  }

  // No Results State
  if (hasSearched && books.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No books found for "{searchTerm}"</p>
        <p className="text-gray-500 mt-2">Try searching with a different title</p>
      </div>
    );
  }

  // Results State
  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Found {books.length} book{books.length !== 1 ? 's' : ''}
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {books.map((book, index) => (
          <BookCard
            key={`${book.key}-${index}`}
            book={book}
          />
        ))}
      </div>
    </div>
  );
};

export default BookList;