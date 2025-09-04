// API configuration and utilities
const BASE_URL = 'https://openlibrary.org/search.json';
const DEFAULT_LIMIT = 20;
const DEFAULT_FIELDS = ['key', 'title', 'author_name', 'first_publish_year', 'cover_i'];
const DEFAULT_TIMEOUT_MS = 10000;
export const searchBooks = async (title, limitOrOptions = DEFAULT_LIMIT) => {
  const options =
    typeof limitOrOptions === 'number' ? { limit: limitOrOptions } : (limitOrOptions || {});

  const {
    limit = DEFAULT_LIMIT,
    page = 1,
    fields = DEFAULT_FIELDS,
    signal: externalSignal,
    timeoutMs = DEFAULT_TIMEOUT_MS
  } = options;

  const url = new URL(BASE_URL);
  url.searchParams.set('title', title);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('page', String(page));
  if (Array.isArray(fields) && fields.length > 0) {
    url.searchParams.set('fields', fields.join(','));
  }

  const controller = new AbortController();
  let didTimeout = false;
  const timeoutId = setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, timeoutMs);

  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener('abort', () => controller.abort(), { once: true });
  }

  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data && Array.isArray(data.docs) ? data.docs : [];
  } catch (error) {
    if (error && error.name === 'AbortError') {
      throw new Error(didTimeout ? 'Request timed out. Please try again.' : 'Request was aborted.');
    }
    console.error('API Error:', error);
    throw new Error('Failed to fetch books from the API');
  } finally {
    clearTimeout(timeoutId);
  }
};

export const getCoverUrl = (coverId, size = 'M') => {
  if (!coverId) return null;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
};

export const formatAuthors = (authors, maxAuthors = 3) => {
  if (!authors || authors.length === 0) return 'Unknown Author';
  
  const displayAuthors = authors.slice(0, maxAuthors);
  const remaining = authors.length - maxAuthors;
  
  let result = displayAuthors.join(', ');
  if (remaining > 0) {
    result += ` and ${remaining} more`;
  }
  
  return result;
};