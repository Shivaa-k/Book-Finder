import React from 'react';

const BookCard = ({ book }) => {
  const formatAuthors = (authors) => {
    if (!authors || authors.length === 0) return 'Unknown Author';
    return authors.slice(0, 3).join(', ');
  };

  const getCoverUrl = (coverId) => {
    return coverId 
      ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
      : null;
  };

  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex gap-4">
        {/* Book Cover */}
        <div className="flex-shrink-0">
          {getCoverUrl(book.cover_i) ? (
            <img
              src={getCoverUrl(book.cover_i)}
              alt={`Cover of ${book.title}`}
              className="w-16 h-24 object-cover rounded border"
              onError={handleImageError}
            />
          ) : (
            <div className="w-16 h-24 bg-gray-200 rounded border flex items-center justify-center">
              <span className="text-gray-400 text-xs text-center">No Cover</span>
            </div>
          )}
        </div>

        {/* Book Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-gray-600 mb-1">
            <span className="font-medium">Author:</span> {formatAuthors(book.author_name)}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">First published:</span>{' '}
            {book.first_publish_year || 'Unknown'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookCard;