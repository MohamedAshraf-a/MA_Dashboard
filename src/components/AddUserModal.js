// components/AddUserModal.js
import { motion } from "framer-motion";
import AddUserForm from "./AddUserForm";

export default function AddUserModal({ show, onClose, onAdd, dark }) {
  if (!show) return null;
  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={`relative rounded-xl shadow-lg max-w-md w-full p-6 ${dark ? "bg-gray-800 text-gray-200" : "bg-white text-gray-800"}`}
      >
        <h3 className="text-lg font-semibold mb-3">Add User</h3>
        <AddUserForm onAdd={onAdd} onCancel={onClose} />
      </motion.div>
    </motion.div>
  );
}
