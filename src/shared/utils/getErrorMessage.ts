/** Turns an RTK Query or thrown error into a sentence a user can act on. */
export function getErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null) {
    if ('status' in error) {
      if (error.status === 'FETCH_ERROR') {
        return 'No connection. Check your internet and try again.';
      }
      if (error.status === 'TIMEOUT_ERROR') {
        return 'The server took too long to respond. Please try again.';
      }
    }
    if ('data' in error) {
      const data = error.data;
      if (typeof data === 'object' && data !== null && 'message' in data) {
        return String(data.message);
      }
    }
  }
  return 'Something went wrong. Please try again.';
}
