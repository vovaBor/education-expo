import * as Crypto from "expo-crypto";

export const generateSalt = async (): Promise<string> => {
  const randomBytes = await Crypto.getRandomBytesAsync(32);
  return Array.from(randomBytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

export const hashPin = async (
  pin: string,
  salt?: string,
): Promise<{ hash: string; salt: string }> => {
  const pinSalt = salt || (await generateSalt());
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    pin + pinSalt,
  );

  return { hash, salt: pinSalt };
};

export const verifyPin = async (
  pin: string,
  hash: string,
  salt: string,
): Promise<boolean> => {
  const { hash: computedHash } = await hashPin(pin, salt);
  return computedHash === hash;
};

export const validatePin = (
  pin: string,
): { isValid: boolean; error?: string } => {
  if (pin.length !== 4) {
    return { isValid: false, error: "PIN должен содержать ровно 4 цифры" };
  }

  if (!/^\d+$/.test(pin)) {
    return { isValid: false, error: "PIN должен содержать только цифры" };
  }

  return { isValid: true };
};

export const logSecurityEvent = (
  event: string,
  success: boolean,
  details?: any,
) => {
  const timestamp = new Date().toISOString();
  const logEntry = {
    timestamp,
    event,
    success,
    details,
  };

  if (__DEV__) {
    console.log("🔒 Security Event:", logEntry);
  }
};
