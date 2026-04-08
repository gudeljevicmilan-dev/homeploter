"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { createSeedData, DEMO_CREDENTIALS } from "@/lib/seed";
import type {
  AppData,
  ConstructionPhase,
  DocumentCategoryType,
  PhaseStatus,
  User,
} from "@/lib/types";

const STORAGE_KEY = "homeploter_v1";

export type Session = {
  userId: string;
} | null;

type Action =
  | { type: "HYDRATE"; payload: AppData }
  | { type: "ADD_PROJECT"; name: string; location?: string }
  | {
      type: "ADD_APARTMENT";
      projectId: string;
      unitNumber: string;
      unitType: string;
      squareMeters: number;
    }
  | {
      type: "ASSIGN_BUYER";
      apartmentId: string;
      buyerId: string | undefined;
    }
  | {
      type: "ADD_DOCUMENT";
      apartmentId: string;
      title: string;
      category: DocumentCategoryType;
      fileName: string;
    }
  | {
      type: "ADD_UPDATE";
      apartmentId: string;
      title: string;
      body: string;
    }
  | { type: "SET_PHASE_STATUS"; phaseId: string; status: PhaseStatus }
  | {
      type: "ADD_MATERIAL_OPTION";
      categoryId: string;
      label: string;
      description?: string;
    }
  | {
      type: "SET_BUYER_SELECTION";
      apartmentId: string;
      categoryId: string;
      optionId: string;
    }
  | { type: "ADD_MATERIAL_CATEGORY"; projectId: string; name: string }
  | { type: "RESET_DEMO" };

function newId(prefix: string): string {
  return `${prefix}-${typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : Date.now()}`;
}

function reducer(state: AppData, action: Action): AppData {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "ADD_PROJECT": {
      const p = {
        id: newId("proj"),
        name: action.name,
        location: action.location,
      };
      return { ...state, projects: [...state.projects, p] };
    }
    case "ADD_APARTMENT": {
      const a = {
        id: newId("apt"),
        projectId: action.projectId,
        unitNumber: action.unitNumber,
        type: action.unitType,
        squareMeters: action.squareMeters,
      };
      return { ...state, apartments: [...state.apartments, a] };
    }
    case "ASSIGN_BUYER": {
      const apartments = state.apartments.map((a) => {
        if (a.id === action.apartmentId) return { ...a, buyerId: action.buyerId };
        if (action.buyerId && a.buyerId === action.buyerId)
          return { ...a, buyerId: undefined };
        return a;
      });
      const users = state.users.map((u) => {
        if (u.role !== "buyer") return u;
        if (u.id === action.buyerId) return { ...u, apartmentId: action.apartmentId };
        if (u.apartmentId === action.apartmentId && u.id !== action.buyerId)
          return { ...u, apartmentId: undefined };
        return u;
      });
      return { ...state, apartments, users };
    }
    case "ADD_DOCUMENT": {
      const d = {
        id: newId("doc"),
        apartmentId: action.apartmentId,
        title: action.title,
        category: action.category,
        uploadedAt: new Date().toISOString(),
        fileName: action.fileName,
      };
      return { ...state, documents: [...state.documents, d] };
    }
    case "ADD_UPDATE": {
      const u = {
        id: newId("upd"),
        apartmentId: action.apartmentId,
        title: action.title,
        body: action.body,
        createdAt: new Date().toISOString(),
      };
      return { ...state, updates: [u, ...state.updates] };
    }
    case "SET_PHASE_STATUS": {
      const phases = state.phases.map((ph) =>
        ph.id === action.phaseId ? { ...ph, status: action.status } : ph
      );
      return { ...state, phases };
    }
    case "ADD_MATERIAL_OPTION": {
      const opt = {
        id: newId("mo"),
        categoryId: action.categoryId,
        label: action.label,
        description: action.description,
      };
      return { ...state, materialOptions: [...state.materialOptions, opt] };
    }
    case "SET_BUYER_SELECTION": {
      const rest = state.buyerSelections.filter(
        (s) =>
          !(
            s.apartmentId === action.apartmentId &&
            s.categoryId === action.categoryId
          )
      );
      return {
        ...state,
        buyerSelections: [
          ...rest,
          {
            apartmentId: action.apartmentId,
            categoryId: action.categoryId,
            optionId: action.optionId,
          },
        ],
      };
    }
    case "ADD_MATERIAL_CATEGORY": {
      const maxOrder = Math.max(
        0,
        ...state.materialCategories
          .filter((c) => c.projectId === action.projectId)
          .map((c) => c.order)
      );
      const cat = {
        id: newId("mc"),
        projectId: action.projectId,
        name: action.name,
        order: maxOrder + 1,
      };
      return { ...state, materialCategories: [...state.materialCategories, cat] };
    }
    case "RESET_DEMO":
      return createSeedData();
    default:
      return state;
  }
}

type AppStateValue = {
  data: AppData;
  dispatch: React.Dispatch<Action>;
  session: Session;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  currentUser: User | null;
};

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [data, dispatch] = useReducer(reducer, createSeedData());

  const [session, setSession] = useState<Session>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppData;
        dispatch({ type: "HYDRATE", payload: parsed });
      }
    } catch {
      /* ignore */
    }
    try {
      const raw = localStorage.getItem("homeploter_session");
      if (raw) setSession(JSON.parse(raw) as Session);
    } catch {
      /* ignore */
    }
  }, []);

  const persistSession = useCallback((s: Session) => {
    setSession(s);
    try {
      if (s) localStorage.setItem("homeploter_session", JSON.stringify(s));
      else localStorage.removeItem("homeploter_session");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data]);

  const login = useCallback((email: string, password: string) => {
    const e = email.trim().toLowerCase();
    const pwOk =
      password === DEMO_CREDENTIALS.developer.password ||
      password === DEMO_CREDENTIALS.buyer.password;
    if (!pwOk) return { ok: false as const, error: "Invalid password (demo: demo)" };

    if (e === DEMO_CREDENTIALS.developer.email.toLowerCase()) {
      const u = data.users.find(
        (x) => x.role === "developer" && x.email.toLowerCase() === e
      );
      if (!u) return { ok: false as const, error: "User not found" };
      persistSession({ userId: u.id });
      return { ok: true as const };
    }

    const buyer = data.users.find(
      (x) => x.role === "buyer" && x.email.toLowerCase() === e
    );
    if (buyer) {
      persistSession({ userId: buyer.id });
      return { ok: true as const };
    }

    return { ok: false as const, error: "Unknown email. Try developer@homeploter.local or ana@example.com" };
  }, [data.users, persistSession]);

  const logout = useCallback(() => persistSession(null), [persistSession]);

  const currentUser = useMemo(() => {
    if (!session) return null;
    return data.users.find((u) => u.id === session.userId) ?? null;
  }, [data.users, session]);

  const value = useMemo(
    () => ({
      data,
      dispatch,
      session,
      login,
      logout,
      currentUser,
    }),
    [data, dispatch, session, login, logout, currentUser]
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}

export function usePhasesForProject(projectId: string): ConstructionPhase[] {
  const { data } = useAppState();
  return useMemo(
    () =>
      data.phases
        .filter((p) => p.projectId === projectId)
        .sort((a, b) => a.order - b.order),
    [data.phases, projectId]
  );
}
