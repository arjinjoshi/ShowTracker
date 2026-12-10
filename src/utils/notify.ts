import { toast, Zoom, type ToastOptions } from "react-toastify";

// Theme is set on <ToastContainer>, so individual toasts follow light/dark mode.
const options: ToastOptions = {
  position: "top-center",
  autoClose: 2000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: true,
  transition: Zoom,
};

export const notify = {
  success: (message: string) => toast.success(message, options),
  removed: (message: string) => toast.error(message, options),
};
