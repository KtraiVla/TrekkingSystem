import { createContext, useContext, type Dispatch, type SetStateAction } from "react";
import type { State } from "./model";

export const Store = createContext<{ state: State; setState: Dispatch<SetStateAction<State>>; notify: (s: string) => void }>({ state: null!, setState: () => {}, notify: () => {} });
export const useStore = () => useContext(Store);
