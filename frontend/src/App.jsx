import React from "react";
import AddProducts from "./pages/AddProducts";
import AllProducts from "./pages/AllProducts";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AllProducts />,
    },
    {
      path: "/add",
      element: <AddProducts />,
    },
  ]);
  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000} // 3 seconds
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
