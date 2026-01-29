import React from "react";
import { FaTrash } from "react-icons/fa";
import api from "../apis/api";
import { toast } from "react-toastify";

const DeletePopup = ({ id, onClose, refresh }) => {
  const handleDelete = async () => {
    try {
      await api.delete(`/delete/${id}`);
      toast.success("Product deleted");
      refresh();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete product");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose}></div>

      <div className="relative bg-white w-full max-w-sm rounded-lg p-5 shadow-lg">
        <div className="flex items-center gap-2 mb-3 text-red-600">
          <FaTrash />
          <h3 className="text-base font-semibold">Delete Product</h3>
        </div>

        <p className="text-sm text-gray-600 mb-5">
          Are you sure you want to delete this product?
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-sm rounded border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="px-3 py-1.5 text-sm rounded bg-red-600 text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeletePopup;
