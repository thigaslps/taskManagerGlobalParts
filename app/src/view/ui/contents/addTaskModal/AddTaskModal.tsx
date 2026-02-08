"use client";

import { useState } from "react";
import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import Textarea from "../../../components/textArea/TextArea";
import Checkbox from "../../../components/checkbox/Checkbox";
import { toast } from "react-toastify";
import DatePickerComponent from "../../../components/datePicker/DatePicker";
import dayjs from "dayjs";

type Priority = "LOW" | "MEDIUM" | "HIGH";
interface AddTaskModalProps {
  isLoadingContent: (value: boolean) => void;
  isOpenModal: (value: boolean) => void;
}
export default function AddTaskModal({
  isOpenModal,
  isLoadingContent,
}: AddTaskModalProps) {
  const [taskName, setTaskName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("LOW");
  const [statusTask, setStatusTask] = useState("TODO");
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState<string | null>(null);

  const handleAddTask = async () => {
    if (!taskName.trim() || !date) {
      toast.warning("Preencha todos os campos obrigatórios.");
      return;
    }
    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/addTask`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: taskName,
            description: taskDescription,
            priority,
            status: statusTask.toUpperCase(),
            date: dayjs(date).format("YYYY-MM-DD"),
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data?.message || "Erro ao adicionar tarefa");
        return;
      }

      isLoadingContent(true);
      isOpenModal(false);
      setTaskName("");
      setTaskDescription("");
      setPriority("LOW");

      toast.success(data?.message || "Tarefa adicionada com sucesso!");
    } catch (error: any) {
      toast.error(error.message || "Erro inesperado");
    } finally {
      setLoading(false);
      setTimeout(() => {
        isLoadingContent(false);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold text-darkGray">ADICIONAR TAREFA</h2>

      <div className="flex flex-col gap-4">
        <div className="flex gap-4 items-center">
          <div className="w-[30%]">
            <Input
              placeholder="Digite o nome da tarefa"
              value={taskName}
              onChange={setTaskName}
              required={true}
            />
          </div>
          <div>
            {" "}
            <DatePickerComponent
              onChange={(date) => setDate(date)}
              label="Data para conclusão"
              required={true}
            />
          </div>
        </div>

        <Textarea
          placeholder="Digite a descrição da tarefa"
          onChange={setTaskDescription}
        />

        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-2">
            <div className="flex gap-4">
              <span>Urgência:</span>
              <Checkbox
                label="Baixa urgência"
                checked={priority === "LOW"}
                onChange={() => setPriority("LOW")}
              />

              <Checkbox
                label="Média urgência"
                checked={priority === "MEDIUM"}
                onChange={() => setPriority("MEDIUM")}
              />

              <Checkbox
                label="Alta urgência"
                checked={priority === "HIGH"}
                onChange={() => setPriority("HIGH")}
              />
            </div>
            <div className="flex gap-4">
              <span>Status:</span>
              <Checkbox
                label="Status a fazer"
                checked={statusTask === "TODO"}
                onChange={() => setStatusTask("TODO")}
              />

              <Checkbox
                label="Status em progresso"
                checked={statusTask === "DOING"}
                onChange={() => setStatusTask("DOING")}
              />

              <Checkbox
                label="Status concluído"
                checked={statusTask === "DONE"}
                onChange={() => setStatusTask("DONE")}
              />
            </div>
          </div>

          <div className="w-[15%]">
            <Button
              label={loading ? "Salvando..." : "Adicionar"}
              type="submit"
              dark
              onClick={handleAddTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
