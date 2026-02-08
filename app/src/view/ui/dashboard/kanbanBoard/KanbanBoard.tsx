"use client";
import {
  faArrowRight,
  faPen,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ReactNode, useEffect, useState } from "react";
import { toast } from "react-toastify";
import EditTaskModal from "../../contents/editTaskModal /EditTaskModal";
import Modal from "../../../components/modal/Modal";
import Loader from "../../../components/loader/Loader";
import { getItemsKanbanBoard } from "@/app/src/utils/Utils";
import dayjs from "dayjs";

type Priority = "LOW" | "MEDIUM" | "HIGH";
type StatusTask = "TODO" | "DOING" | "DONE";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: StatusTask;
  date: string;
}

interface KanbanBoardProps {
  isLoadingContent: boolean;
}
const KanbanBoard: React.FC<KanbanBoardProps> = ({ isLoadingContent }) => {
  const [dataAPI, setDataAPI] = useState<{
    TODO: Task[];
    DOING: Task[];
    DONE: Task[];
  }>({
    TODO: [],
    DOING: [],
    DONE: [],
  });

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [idTask, setIdTask] = useState<number | null>(null);
  const [statusTask, setStatusTask] = useState<StatusTask | null>(null);
  const [dateComponent, setDateComponent] = useState<string | null>(null);
  const [nameTask, setNameTask] = useState<string>("");
  const [descriptionTask, setDescriptionTask] = useState<string>("");
  const [priority, setPriority] = useState<Priority | null>(null);

  const content: ReactNode = (
    <EditTaskModal
      isOpenModal={(value) => setIsOpen(value)}
      returnDataApi={setDataAPI}
      dateComponent={dateComponent}
      descriptionTask={descriptionTask}
      nameTask={nameTask}
      idTask={idTask}
      statusTask={statusTask}
      priority={priority}
    />
  );

  const onClose = () => {
    setIsOpen(false);
  };
  const onOpen = () => {
    setIsOpen(true);
  };

  useEffect(() => {
    if (isLoadingContent) {
      getItemsKanbanBoard(setDataAPI, setIsLoading);
    }
  }, [isLoadingContent]);

  useEffect(() => {
    getItemsKanbanBoard(setDataAPI, setIsLoading);
  }, []);

  const cards = {
    TODO: "A FAZER",
    DOING: "EM PROGRESSO",
    DONE: "CONCLUÍDO",
  };

  const handleChangeStatus = async (id: number, status: string) => {
    if (status !== "TODO" && status !== "DOING" && status !== "DONE") {
      toast.error("Status inválido!");
      return;
    }
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/changeStatusTask/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const data = await res.json();
      if (!res.ok) {
        toast.error(data?.message || "Erro ao atualizar status!");
        return;
      }
      const nextStatus =
        status === "TODO"
          ? "DOING"
          : status === "DOING"
            ? "DONE"
            : "TODO";
      const task = dataAPI[status].filter((task) => task.id === id);
      if (task.length === 0) {
        toast.error("Tarefa não encontrada!");
        return;
      }
      setDataAPI((prev) => {
        const taskToMove = prev[status].find((task) => task.id === id);
        if (!taskToMove) return prev;

        return {
          ...prev,
          [status]: prev[status].filter((task) => task.id !== id),
          [nextStatus]: [
            ...prev[nextStatus],
            { ...taskToMove, status: nextStatus },
          ],
        };
      });
      toast.success(data?.message || "Status atualizado com sucesso!");
    } catch (error) {
      toast.error("Erro ao atualizar status!");
    }
  };

  const handleDeleteTask = async (id: number, status: string) => {
    if (status !== "TODO" && status !== "DOING" && status !== "DONE") {
      toast.error("Status inválido!");
      return;
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/deleteTask/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const data = await res.json();
      if (!res.ok) {
        toast.error(data?.message || "Erro ao excluir tarefa!");
        return;
      }
      setDataAPI((prev) => ({
        ...prev,
        [status]: prev[status].filter((task) => task.id !== id),
      }));
      toast.success(data?.message || "Tarefa excluída com sucesso!");
    } catch (error) {
      toast.error("Erro ao excluir tarefa!");
    }
  };
  return (
    <>
      <Modal isOpen={isOpen} content={content} onClose={onClose} />
      <div className="flex items-center justify-between w-full h-[calc(100vh-11rem)] shadow-lg gap-4">
        {Object.entries(cards).map(([statusCard, title]) => (
          <div
            key={statusCard}
            className={`relative shadow-lg bg-coolGray w-full h-full rounded-sm ${isLoading ? "overflow-hidden" : "overflow-y-auto"}`}
          >
            <Loader isLoading={isLoading} />
            <div className="p-4 flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-darkGray">{title}</h2>

              {dataAPI && dataAPI[statusCard as keyof typeof dataAPI]?.map((task) => (
                <div
                  key={task.id}
                  className={`shadow-md relative bg-[--foreground] p-4 rounded-sm ${
                    task.priority === "HIGH" && task.status !== "DONE"
                      ? "bg-red-500"
                      : task.priority === "MEDIUM" && task.status !== "DONE"
                        ? "bg-yellow-500"
                        : task.priority === "LOW" && task.status !== "DONE"
                          ? "bg-green-500"
                          : "bg-darkGray"
                  }`}
                >
                  <span
                    className={`${task.status === "DONE" ? "line-through" : ""} text-white text-sm font-bold`}
                  >
                    {task.priority === "HIGH"
                      ? "ALTA PRIORIDADE"
                      : task.priority === "MEDIUM"
                        ? "MÉDIA PRIORIDADE"
                        : "BAIXA PRIORIDADE"}
                  </span>
                  <p
                    className={`${task.status === "DONE" ? "line-through" : ""} pb-2 text-white text-xs`}
                  >
                    Concluir até: {dayjs(task.date).format("DD/MM/YYYY")}
                  </p>
                  <h3
                    className={`${task.status === "DONE" ? "line-through" : ""} text-white text-xl font-bold`}
                  >
                    {task.title}
                  </h3>

                  <p
                    className={` ${task.status === "DONE" ? "line-through" : "pb-8"} text-white text-sm`}
                  >
                    {task.description}
                  </p>
                  {task.status !== "DONE" && (
                    <>
                      <div
                        onClick={() => handleDeleteTask(task.id, statusCard)}
                        title="Excluir tarefa"
                        className="shadow-md cursor-pointer p-1 bg-coolGray/50 rounded-sm absolute right-22 bottom-2"
                      >
                        <FontAwesomeIcon
                          icon={faTrash}
                          className="text-darkGray"
                        />
                      </div>
                      <div
                        onClick={() => {
                          setIdTask(task.id);
                          setStatusTask(task.status);
                          setNameTask(task.title);
                          setDateComponent(task.date)
                          setDescriptionTask(task.description);
                          setPriority(task.priority);
                          onOpen();
                        }}
                        title="Editar tarefa"
                        className="shadow-md cursor-pointer p-1 bg-coolGray/50 rounded-sm absolute right-12 bottom-2"
                      >
                        <FontAwesomeIcon
                          icon={faPen}
                          className="text-darkGray"
                        />
                      </div>
                      <div
                        onClick={() => handleChangeStatus(task.id, statusCard)}
                        title="Mover tarefa para a próxima etapa"
                        className="shadow-md cursor-pointer p-1 bg-coolGray/50 rounded-sm absolute right-2 bottom-2"
                      >
                        <FontAwesomeIcon
                          icon={faArrowRight}
                          className="text-darkGray"
                        />
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default KanbanBoard;
