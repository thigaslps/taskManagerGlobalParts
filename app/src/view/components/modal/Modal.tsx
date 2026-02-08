import { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
interface modalProps {
  isOpen: boolean;
  props?: {
    idTask?: number;
    statusTask?: string;
  };
  content: ReactNode;
  onClose: () => void;
}
const Modal: React.FC<modalProps> = ({ isOpen, props, content, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          className="fixed inset-0 z-9 flex items-center justify-center bg-darkGray bg-opacity-50"
        >
          <div className="m-4 shadow-lg bg-coolGray rounded-sm w-[80%] max-h-[70%] overflow-y-auto overflow-x-hidden">
            <div className="flex justify-end border-b border-[--darkGray] p-4">
              <FontAwesomeIcon
                icon={faX}
                onClick={onClose}
                className="text-darkGray cursor-pointer"
              />
            </div>
            <div className="py-4 px-8">{content}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
