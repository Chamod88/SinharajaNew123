const parseCsv = (value = "") =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const isProduction = () => process.env.NODE_ENV === "production";

export const getMongoUri = () => process.env.MONGODB_URI || process.env.MONGO_URI;

export const getAllowedOrigins = () => {
  const configuredOrigins = parseCsv(process.env.CORS_ORIGINS);

  if (configuredOrigins.length > 0) {
    return configuredOrigins;
  }

  if (!isProduction()) {
    return [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:5174",
    ];
  }

  return [];
};

export const validateEnv = () => {
  const missing = [];

  if (!getMongoUri()) {
    missing.push("MONGODB_URI");
  }

  if (!process.env.JWT_SECRET) {
    missing.push("JWT_SECRET");
  }

  if (isProduction()) {
    [
      "JWT_EXPIRE",
      "JWT_COOKIE_EXPIRE",
      "CORS_ORIGINS",
      "CLOUDINARY_CLOUD_NAME",
      "CLOUDINARY_API_KEY",
      "CLOUDINARY_API_SECRET",
      "SMTP_HOST",
      "SMTP_PORT",
      "SMTP_USER",
      "SMTP_PASSWORD",
      "FROM_EMAIL",
      "DEFAULT_ADMIN_EMAIL",
      "DEFAULT_ADMIN_PASSWORD",
    ].forEach((key) => {
      if (!process.env[key]) {
        missing.push(key);
      }
    });
  }

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
};
