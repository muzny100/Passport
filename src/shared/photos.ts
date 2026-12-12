/** Wikimedia asks apps to identify themselves when they load its images. */
export const photoSource = (uri: string) => ({
  uri,
  headers: { 'User-Agent': 'PassportStudentApp/1.0' },
});
