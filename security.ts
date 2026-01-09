
// In a real production app, use a robust library like bcrypt. 
// For this demo context, we simulate a secure hash.
export const hashPassword = async (password: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const verifyPassword = async (input: string, storedHash: string): Promise<boolean> => {
  const inputHash = await hashPassword(input);
  return inputHash === storedHash;
};
