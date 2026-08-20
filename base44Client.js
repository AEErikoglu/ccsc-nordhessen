const defaultEntityApi = {
  list: async () => [],
  filter: async () => [],
  get: async () => null,
  create: async (payload = {}) => ({ ...payload }),
  update: async (id, payload = {}) => ({ id, ...payload }),
  delete: async () => ({ success: true }),
};

const fallbackDb = {
  auth: {
    isAuthenticated: async () => false,
    me: async () => null,
    logout: () => undefined,
    redirectToLogin: () => undefined,
  },
  entities: new Proxy(
    {},
    {
      get: () => defaultEntityApi,
    }
  ),
  integrations: {
    Core: {
      SendEmail: async () => ({ success: true }),
      UploadFile: async () => ({ file_url: "" }),
    },
  },
};

export const db = globalThis.__B44_DB__ || fallbackDb;

if (!globalThis.__B44_DB__) {
  globalThis.__B44_DB__ = db;
}

export const base44 = db;
export default db;
