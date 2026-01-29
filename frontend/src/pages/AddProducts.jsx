import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import api from "../apis/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddProducts = () => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm();

  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/category");

        const categoriesArray = Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data.data)
            ? response.data.data
            : [];

        const formattedCategories = categoriesArray.map((cat) => ({
          value: cat.id,
          label: cat.name,
        }));

        setCategories(formattedCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const onSubmit = async (data) => {
    const payload = {
      name: data.name,
      description: data.description || "",
      quantity: data.quantity ? Number(data.quantity) : null,
      categories: data.categories.map((c) => c.value),
    };

    try {
      const response = await api.post("/add", payload);

      console.log("++", response.data);
      toast.success("Product added successfully!");

      reset();
      setCategories([]);
      navigate("/");
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Something went wrong!");
      } else {
        toast.error("Network error. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Add New Product
        </h2>

        {/* Product Name */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Name
          </label>
          <input
            type="text"
            {...register("name", { required: "Product name is required" })}
            className={`w-full border ${
              errors.name ? "border-red-500" : "border-gray-300"
            } rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
            placeholder="Enter product name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Description (NOT REQUIRED) */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            rows="4"
            {...register("description")}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Write a short description (optional)"
          />
        </div>

        {/* Quantity (NOT REQUIRED) */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quantity
          </label>
          <input
            type="number"
            {...register("quantity", {
              min: { value: 1, message: "Minimum quantity is 1" },
            })}
            className={`w-full border ${
              errors.quantity ? "border-red-500" : "border-gray-300"
            } rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
            placeholder="Enter quantity (optional)"
          />
          {errors.quantity && (
            <p className="text-red-500 text-sm mt-1">
              {errors.quantity.message}
            </p>
          )}
        </div>

        {/* Categories */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Categories
          </label>
          <Controller
            name="categories"
            control={control}
            rules={{ required: "Select at least one category" }}
            render={({ field }) => (
              <Select
                {...field}
                options={categories}
                isMulti
                placeholder="Select categories"
                classNamePrefix="react-select"
              />
            )}
          />
          {errors.categories && (
            <p className="text-red-500 text-sm mt-1">
              {errors.categories.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProducts;
