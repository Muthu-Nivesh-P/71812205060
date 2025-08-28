export const validateUrl = (url) => {
  const pattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
  return pattern.test(url);
};

export const validateShortcode = (shortcode) => {
  const pattern = /^[a-zA-Z0-9_-]{4,12}$/;
  return pattern.test(shortcode);
};