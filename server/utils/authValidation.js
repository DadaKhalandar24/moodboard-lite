const validator = require('validator');

function validateSignupInput(body = {}) {
  const username =
    typeof body.username === 'string' ? body.username.trim() : '';

  const email =
    typeof body.email === 'string'
      ? body.email.trim().toLowerCase()
      : '';

  const password =
    typeof body.password === 'string' ? body.password : '';

  if (!username || !email || !password) {
    return {
      valid: false,
      message: 'Username, email and password are required',
    };
  }

  if (username.length < 3 || username.length > 30) {
    return {
      valid: false,
      message: 'Username must be between 3 and 30 characters',
    };
  }

  if (!validator.isEmail(email)) {
    return {
      valid: false,
      message: 'Please provide a valid email address',
    };
  }

  if (password.length < 6) {
    return {
      valid: false,
      message: 'Password must be at least 6 characters long',
    };
  }

  return {
    valid: true,
    data: { username, email, password },
  };
}

function isDuplicateAccountError(error) {
  return error?.code === 11000;
}

module.exports = {
  validateSignupInput,
  isDuplicateAccountError,
};
