"use client";

import { ReactNode, useEffect, useState } from "react";
import Button from "../src/view/components/button/Button";
import Modal from "../src/view/components/modal/Modal";
import KanbanBoard from "../src/view/ui/dashboard/kanbanBoard/KanbanBoard";
import AddTaskModal from "../src/view/ui/contents/addTaskModal/AddTaskModal";

export default function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoadingContent, setIsLoadingContent] = useState(false);
  const content: ReactNode = (
    <AddTaskModal isOpenModal={(value) => setIsOpen(value)} isLoadingContent={(value) => setIsLoadingContent(value)} />
  );

  const onClose = () => {
    setIsOpen(false);
  };
  const onOpen = () => {
    setIsOpen(true);
  };
  return (
    <>
      <Modal isOpen={isOpen} content={content} onClose={onClose} />
      <div className="flex flex-col gap-4 h-full w-full">
        <div className="relative flex justify-between bg-coolGray p-4 rounded-sm">
          <div className="absolute top-[-10px] left-1">
            <img src="/logo.png" alt="logo" className="w-[150px] h-[100px]" />
          </div>
          <div></div>
          <h1 className="text-3xl font-bold text-darkGray">
            GERENCIADOR DE TAREFAS
          </h1>
        </div>
        <div className="w-[15%] z-2">
          <Button onClick={onOpen} label="Nova Tarefa +" type="button" />
        </div>
        <div className="flex h-full w-full items-center justify-center gap-4">
          <KanbanBoard isLoadingContent={isLoadingContent} />
        </div>
      </div>
    </>
  );
}
