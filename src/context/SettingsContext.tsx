import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { getSetting, setSetting } from "../db/database";
import { AppTheme, highContrastTheme, standardTheme } from "../theme/theme";

const KEY_HIGH_CONTRAST = "high_contrast";
const KEY_DATA_SAVER = "data_saver";
const KEY_CONTINUITY = "continuity";
const KEY_LAST_QUERY = "last_query";

type SettingsContextValue = {
  ready: boolean;
  highContrast: boolean;
  dataSaver: boolean;
  continuity: boolean;
  lastQuery: string;
  theme: AppTheme;
  setHighContrast: (value: boolean) => Promise<void>;
  setDataSaver: (value: boolean) => Promise<void>;
  setContinuity: (value: boolean) => Promise<void>;
  saveLastQuery: (query: string) => Promise<void>;
  clearLastQuery: () => Promise<void>;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [highContrast, setHighContrastState] = useState(false);
  const [dataSaver, setDataSaverState] = useState(false);
  const [continuity, setContinuityState] = useState(true);
  const [lastQuery, setLastQueryState] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      try {
        const [hc, ds, cont, lq] = await Promise.all([
          getSetting(KEY_HIGH_CONTRAST),
          getSetting(KEY_DATA_SAVER),
          getSetting(KEY_CONTINUITY),
          getSetting(KEY_LAST_QUERY),
        ]);

        if (!active) return;
        setHighContrastState(hc === "1");
        setDataSaverState(ds === "1");

        setContinuityState(cont !== "0");
        setLastQueryState(lq ?? "");
      } finally {
        if (active) {
          setReady(true);
        }
      }
    }

    loadSettings();
    return () => {
      active = false;
    };
  }, []);

  const setHighContrast = useCallback(async (value: boolean) => {
    setHighContrastState(value);
    await setSetting(KEY_HIGH_CONTRAST, value ? "1" : "0");
  }, []);

  const setDataSaver = useCallback(async (value: boolean) => {
    setDataSaverState(value);
    await setSetting(KEY_DATA_SAVER, value ? "1" : "0");
  }, []);

  const setContinuity = useCallback(async (value: boolean) => {
    setContinuityState(value);
    await setSetting(KEY_CONTINUITY, value ? "1" : "0");
  }, []);

  const saveLastQuery = useCallback(async (query: string) => {
    const cleaned = query.trim();
    setLastQueryState(cleaned);
    await setSetting(KEY_LAST_QUERY, cleaned);
  }, []);

  const clearLastQuery = useCallback(async () => {
    setLastQueryState("");
    await setSetting(KEY_LAST_QUERY, "");
  }, []);

  const theme = highContrast ? highContrastTheme : standardTheme;

  const value = useMemo<SettingsContextValue>(
    () => ({
      ready,
      highContrast,
      dataSaver,
      continuity,
      lastQuery,
      theme,
      setHighContrast,
      setDataSaver,
      setContinuity,
      saveLastQuery,
      clearLastQuery,
    }),
    [
      ready,
      highContrast,
      dataSaver,
      continuity,
      lastQuery,
      theme,
      setHighContrast,
      setDataSaver,
      setContinuity,
      saveLastQuery,
      clearLastQuery,
    ]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be used inside a SettingsProvider");
  }
  return ctx;
}