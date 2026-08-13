export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateName = (name) => {
  if (!name || name.trim().length === 0) return false;
  if (name.length < 20 || name.length > 60) return false;
  return true;
};

export const validateAddress = (address) => {
  if (!address) return true;
  if (address.length > 400) return false;
  return true;
};

export const validatePassword = (password) => {
  if (!password || password.length < 8 || password.length > 16) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;
  return true;
};

export const validateRating = (rating) => {
  const ratingNum = parseInt(rating);
  return !isNaN(ratingNum) && ratingNum >= 1 && ratingNum <= 5;
};

export const validateRole = (role) => {
  return ['admin', 'user', 'store_owner'].includes(role);
};
