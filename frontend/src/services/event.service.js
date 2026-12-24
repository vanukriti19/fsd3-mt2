const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

const EVENTS_URL = `${API_BASE_URL}/api/events`;

const parseResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
};

export const getEvents = async (search = '') => {
  const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';
  const response = await fetch(`${EVENTS_URL}${query}`);
  return parseResponse(response);
};

export const createEvent = async (eventData) => {
  const response = await fetch(EVENTS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData),
  });
  return parseResponse(response);
};

export const deleteEvent = async (id) => {
  const response = await fetch(`${EVENTS_URL}/${id}`, {
    method: 'DELETE',
  });
  return parseResponse(response);
};
