import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTodo } from "../features/userSlice";

function TodoList({ searchTerm }) {
  const todos = useSelector((state) => state.user.value || []);

  const dispatch = useDispatch();

  // 🔍 Filter tasks based on search term
  const filteredTodos = todos.filter((todo) =>
    todo.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <table className="table table-bordered table-hover mt-4">
      <thead className="table-dark">
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Description</th>
          <th className="text-center">Action</th>
        </tr>
      </thead>
      <tbody>
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo, index) => (
            <tr key={todo.id}>
              <td>{index + 1}</td>
              <td>{todo.name}</td>
              <td>{todo.des}</td>
              <td className="text-center">
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch(deleteTodo(todo.id))}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center">
              No tasks found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default TodoList;
