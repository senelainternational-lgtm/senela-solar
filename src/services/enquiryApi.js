const API_BASE_URL = import.meta.env.DEV
  ? ''
  : 'https://backend.seneladigital.com';
const API_URL = `${API_BASE_URL}/api/enquiries/submit/`;

export async function submitEnquiry(data) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error('The server returned an invalid response.');
  }

  if (!response.ok) {
    let errorMessage = 'Unable to submit your enquiry.';

    if (result?.errors) {
      errorMessage = Object.entries(result.errors)
        .map(([field, messages]) => {
          const message = Array.isArray(messages)
            ? messages.join(', ')
            : String(messages);

          return `${field}: ${message}`;
        })
        .join(' ');
    } else if (result?.message) {
      errorMessage = result.message;
    }

    throw new Error(errorMessage);
  }

  return result;
}