export function saveAuth(token, username, role) {
  localStorage.setItem('token', token);
  localStorage.setItem('username', username);
  localStorage.setItem('role', role);
}
export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  localStorage.removeItem('role');
}
export function getAuth() {
  return {
    token: localStorage.getItem('token'),
    username: localStorage.getItem('username'),
    role: localStorage.getItem('role')
  };
}
export function isLoggedIn() {
  return !!localStorage.getItem('token');
}
export function isAdmin() {
  return localStorage.getItem('role') === 'ADMIN';
}
export function saveAuth(token, username, role) {
  localStorage.setItem('token', token);
  localStorage.setItem('username', username);
  localStorage.setItem('role', role);
}
export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  localStorage.removeItem('role');
}
export function getAuth() {
  return {
    token: localStorage.getItem('token'),
    username: localStorage.getItem('username'),
    role: localStorage.getItem('role')
  };
}
export function isLoggedIn() {
  return !!localStorage.getItem('token');
}
export function isAdmin() {
  return localStorage.getItem('role') === 'ADMIN';
}