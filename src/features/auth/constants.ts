export const MOCK_USERS: Record<string, string> = {
  muser1: 'mpassword1',
  muser2: 'mpassword2',
};

export const BLOCKED_USER = {
  username: 'muser3',
  password: 'mpassword3',
} as const;

export const AUTH_ERRORS = {
  BLOCKED: 'Ce compte a été bloqué.',
  INVALID: 'Informations de connexion invalides',
} as const;
