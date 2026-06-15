import {useContext} from "react";
import {AppContext} from "@/context/App/AppContext.ts";

export const useAppContext = () => {
  return useContext(AppContext);
}
