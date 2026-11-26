process.loadEnvFile(".env.local");

const config = {
  dialect: "postgresql",
  out: "./lib/models",
  introspect: { casing: "preserve" },
  dbCredentials: { url: process.env.DATABASE_URL },
};

export default config;
