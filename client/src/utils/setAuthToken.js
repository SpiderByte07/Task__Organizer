import axios from 'axios';

// This function takes a token and does two things:
// 1. Adds it to the 'x-auth-token' header for all future axios requests.
// 2. If the token is null/false, it deletes that header.
const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['x-auth-token'] = token;
  } else {
    delete axios.defaults.headers.common['x-auth-token'];
  }
};

export default setAuthToken;