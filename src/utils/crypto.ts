import CryptoJS from 'crypto-js';

const SECRET_KEY = 'sdcd25';

export function encrypt(plainText: string, secretKey: string = SECRET_KEY): string {
  const encrypted = CryptoJS.AES.encrypt(plainText, secretKey);
  return encrypted.toString();
}

export function decrypt(encrypted: string, secretKey: string = SECRET_KEY): string | null {
  try {
    // Apply the same fix as production: convert spaces back to +
    const cleanEncrypted = encrypted.trim().replace(/ /g, '+');

    const decrypted = CryptoJS.AES.decrypt(cleanEncrypted, secretKey);
    const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);

    return decryptedString || null; // Return null if empty (failed)
  } catch (error) {
    return null;
  }
}

// Helper functions for validation and diagnostics
export function isValidBase64(str: string): boolean {
  try {
    return btoa(atob(str)) === str;
  } catch {
    return false;
  }
}

export function hasSpaces(str: string): boolean {
  return str.includes(' ');
}

export function hasPlusSigns(str: string): boolean {
  return str.includes('+');
}