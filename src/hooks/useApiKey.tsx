/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { nanoid } from "nanoid";

import * as db from "../lib/db";
import type { ApiKey, CreateApiKeyInput } from "../types/apiKey";

type ApiKeyContextType = {
  apiKeys: ApiKey[];
  loading: boolean;
  refetch: () => Promise<void>;
};

const ApiKeyContext = createContext<ApiKeyContextType | null>(null);

export const ApiKeyProvider = ({ children }: { children: ReactNode }) => {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchApiKeys = async () => {
    setLoading(true);
    const keys = await db.getAllApiKey();
    setApiKeys(keys);
    setLoading(false);
  };

  useEffect(() => {
    fetchApiKeys();
  }, []);

  const refetch = async () => {
    await fetchApiKeys();
  };

  return (
    <ApiKeyContext.Provider value={{ apiKeys, loading, refetch }}>
      {children}
    </ApiKeyContext.Provider>
  );
};

export const useApiKey = () => {
  const context = useContext(ApiKeyContext);
  if (!context) {
    throw new Error("useApiKey must be used within ApiKeyProvider");
  }
  return context;
};

export const useCreateApiKey = () => {
  const [loading, setLoading] = useState(false);
  const { refetch } = useApiKey();

  const createApiKey = async (input: CreateApiKeyInput) => {
    setLoading(true);

    const now = new Date().toISOString();

    const apiKey: ApiKey = {
      id: nanoid(10),
      name: input.name,
      key: "zom_" + nanoid(60),
      createdAt: now,
      lastUsedAt: null,
    };

    await db.createApiKey(apiKey);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setLoading(false);

    await refetch();

    return apiKey;
  };

  return { createApiKey, loading };
};

export const useDeleteApiKey = () => {
  const [loading, setLoading] = useState(false);
  const { refetch } = useApiKey();

  const deleteApiKey = async (id: string) => {
    setLoading(true);

    await db.deleteApiKey(id);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setLoading(false);

    await refetch();
  };

  return { deleteApiKey, loading };
};
