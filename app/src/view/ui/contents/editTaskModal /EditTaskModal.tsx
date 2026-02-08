"use client";

import { useEffect, useState } from "react";

import "react-datepicker/dist/react-datepicker.css";
import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import Textarea from "../../../components/textArea/TextArea";
import Checkbox from "../../../components/checkbox/Checkbox";
import { toast } from "react-toastify";
import DatePickerComponent from "../../../components/datePicker/DatePicker";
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

interface DataAPI {
  TODO: Task[];
  DOING: Task[];
  DONE: Task[];
}

interface EditTaskModalProps {
  returnDataApi: (updater: (prev: DataAPI) => DataAPI) => void;
  isOpenModal: (value: boolean) => void;
  descriptionTask: string;
  nameTask: string;
  idTask: number | null;
  dateComponent: string | null;
  priority: Priority | null;
  statusTask: StatusTask | null;
}

export default function EditTaskModal({
  returnDataApi,
  isOpenModal,
  descriptionTask,
  nameTask,
  idTask,
  dateComponent,
  statusTask,
  priority,
}: EditTaskModalProps) {
  const [taskName, setTaskName] = useState(nameTask);
  const [taskDescription, setTaskDescription] = useState(descriptionTask);
  const [date, setDate] = useState<string | null>(dateComponent);
  const [statusTaskState, setStatusTask] = useState<StatusTask | null>(
    statusTask,
  );
  const [priorityState, setPriority] = useState<Priority | null>(priority);
  const [loading, setLoading] = useState(false);

  // 🔹 sincroniza quando abre o modal / muda tarefa
  useEffect(() => {
    setTaskName(nameTask);
    setTaskDescription(descriptionTask);
    setDate(dateComponent);
    setStatusTask(statusTask);
    setPriority(priority);
  }, [nameTask, descriptionTask, dateComponent, statusTask, priority]);

  const handleEditTask = async () => {
    if (!taskName.trim() || !date) {
      toast.warning("Preencha todos os campos obrigatórios.");
      return;
    }

    if (!idTask || !statusTask || !statusTaskState || !priorityState) return;

    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/editTask/${idTask}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: taskName,
            description: taskDescription,
            priority: priorityState,
            status: statusTaskState,
            date: dayjs(date).format("YYYY-MM-DD"),
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data?.message || "Erro ao editar tarefa");
        return;
      }

      returnDataApi((prev) => {
        const taskToEdit = prev[statusTask].find((t) => t.id === idTask);
        if (!taskToEdit) return prev;

        const newPrev: DataAPI = {
          ...prev,
          [statusTask]: prev[statusTask].filter((t) => t.id !== idTask),
        };

        newPrev[statusTaskState] = [
          ...newPrev[statusTaskState],
          {
            ...taskToEdit,
            title: taskName,
            description: taskDescription,
            priority: priorityState,
            status: statusTaskState,
            date,
          },
        ];

        return newPrev;
      });

      isOpenModal(false);
      toast.success(data?.message || "Tarefa editada com sucesso!");
    } catch (error: any) {
      toast.error(error.message || "Erro inesperado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold text-darkGray">EDITAR TAREFA</h2>

      <div className="flex flex-col gap-4">
        <div className="flex gap-4 items-center">
          <div className="w-[30%]">
            <Input
              placeholder="Digite o nome da tarefa"
              value={taskName}
              onChange={setTaskName}
              required
            />
          </div>

          <DatePickerComponent
            onChange={(d) => setDate(d)}
            label="Data para conclusão"
            value={date}
            required
          />
        </div>

        <Textarea
          placeholder="Digite a descrição da tarefa"
          value={taskDescription}
          onChange={setTaskDescription}
        />

        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-2">
            <div className="flex gap-4 items-center">
              <span>Urgência:</span>
              <Checkbox
                label="Baixa"
                checked={priorityState === "LOW"}
                onChange={() => setPriority("LOW")}
              />
              <Checkbox
                label="Média"
                checked={priorityState === "MEDIUM"}
                onChange={() => setPriority("MEDIUM")}
              />
              <Checkbox
                label="Alta"
                checked={priorityState === "HIGH"}
                onChange={() => setPriority("HIGH")}
              />
            </div>

            <div className="flex gap-4 items-center">
              <span>Status:</span>
              <Checkbox
                label="A fazer"
                checked={statusTaskState === "TODO"}
                onChange={() => setStatusTask("TODO")}
              />
              <Checkbox
                label="Em progresso"
                checked={statusTaskState === "DOING"}
                onChange={() => setStatusTask("DOING")}
              />
              <Checkbox
                label="Concluído"
                checked={statusTaskState === "DONE"}
                onChange={() => setStatusTask("DONE")}
              />
            </div>
          </div>

          <div className="w-[15%]">
            <Button
              label={loading ? "Salvando..." : "Salvar"}
              type="button"
              dark
              onClick={handleEditTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
