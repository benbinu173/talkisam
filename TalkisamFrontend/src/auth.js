// Tiny auth helper backed by localStorage.
const TOKEN_KEY = "talkisam_token";
const TYPE_KEY = "talkisam_type"; 

export const setAuth = (token, type) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(TYPE_KEY, type);
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const getType = () => localStorage.getItem(TYPE_KEY);

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TYPE_KEY);
};
