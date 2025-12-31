import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "../../infrastructure/types";
import { getAllNewDevs } from "./mock";

interface NewDevsContextType {
  devs: User[];
  loading: boolean;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  totalCount: number;
}

const NewDevsContext = createContext<NewDevsContextType | undefined>(undefined);

export const NewDevsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [devs, setDevs] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAllNewDevs();
        setDevs(data);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const filteredDevs = useMemo(() => {
    return devs.filter((dev) =>
      dev.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [devs, searchTerm]);

  return (
    <NewDevsContext.Provider
      value={{
        devs: filteredDevs,
        loading,
        searchTerm,
        setSearchTerm,
        totalCount: filteredDevs.length,
      }}
    >
      {children}
    </NewDevsContext.Provider>
  );
};

export const useNewDevs = () => {
  const context = useContext(NewDevsContext);

  if (!context) {
    throw new Error("useNewDevs must be used within NewDevsProvider");
  }

  return context;
};
