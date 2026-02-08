// utils/kanbanAPI.ts
import { toast } from "react-toastify";
import { Dispatch, SetStateAction } from "react";

export const getItemsKanbanBoard = async (
  setDataAPI: Dispatch<SetStateAction<any>>,
  setIsLoading: Dispatch<SetStateAction<boolean>>
) => {
  setIsLoading(true);
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/kanbanBoard`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.message || "Erro ao carregar dados!");
    }
    setDataAPI(data.response);
  } catch (error) {
    toast.error("Erro ao carregar dados! " + error);
  } finally {
    setIsLoading(false);
  }
};
