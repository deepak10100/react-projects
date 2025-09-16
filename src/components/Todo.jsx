import React, { useState } from "react";
import { IoSave } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { createTodo } from "../features/userSlice";
import TodoList from "./TodoList";

function Todo() {
  const [inputText, setInputText] = useState({ name: "", des: "" });
  const [searchTerm, setSearchTerm] = useState(""); // 🔹 search ke liye state
  const dispatch = useDispatch();

  let onchangehandle = (e) => {
    let { name, value } = e.target;
    setInputText((prev) => ({ ...prev, [name]: value }));
  };

  let onsubmithandle = (e) => {
    e.preventDefault();
    dispatch(createTodo({ name: inputText.name, des: inputText.des }));
    setInputText({ name: "", des: "" });
  };

  return (
    <div className="container my-5">
        
      <h1 className="text-center mb-4">Todo</h1>
 <div className="row justify-content-center my-4">
        <div className="col-12 col-sm-6">
          <input
            type="text"
            placeholder="Search task by name..."
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      {/* Form */}
      <form onSubmit={onsubmithandle} className="row g-3 justify-content-center">
        <div className="col-12 col-sm-4">
          <input
            name="name"
            type="text"
            value={inputText.name}
            onChange={onchangehandle}
            className="form-control"
            placeholder="Enter the name"
            required
          />
        </div>
        <div className="col-12 col-sm-4">
          <input
            name="des"
            type="text"
            value={inputText.des}
            onChange={onchangehandle}
            className="form-control"
            placeholder="Enter the description"
            required
          />
        </div>
        <div className="col-12 col-sm-2 text-center">
          <button type="submit" className="btn btn-primary w-100">
            <IoSave />
          </button>
        </div>
      </form>

      {/* 🔍 Search Box */}
     

      {/* Table Component with Search Term */}
      <TodoList searchTerm={searchTerm} />
    </div>
  );
}

export default Todo;
