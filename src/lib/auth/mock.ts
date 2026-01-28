export const MOCK_USER = {
  id: 'mock-user-123',
  email: 'demo@ezcare.com',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

export const MOCK_SESSION = {
  access_token: 'mock-token',
  refresh_token: 'mock-refresh',
  expires_in: 3600,
  token_type: 'bearer',
  user: MOCK_USER,
};

export const isDevelopment = false;

export function getMockUser() {
  return isDevelopment ? MOCK_USER : null;
}

export function getMockSession() {
  return isDevelopment ? MOCK_SESSION : null;
}