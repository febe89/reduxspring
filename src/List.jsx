import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getEmployees, deleteEmployeeById } from "./listSlice";
import AddEmployee from "./AddEmployee";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const List = () => {
  const list = useSelector((state) => state.employees.employees);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getEmployees());
  }, [dispatch]);

  const deleteEmployee = (id) => {
    dispatch(deleteEmployeeById(id));
    axios.delete(`http://localhost:8080/employees/${id}`);
  };

  const editEmployee = (id) => {
    navigate(`update/${id}`);
  };

  return (

    <div className="min-h-screen  bg-gray-100 p-8">
      {/* Add Employee Form */}
      <h2 className="text-2xl  font-bold mb-6 text-gray-800">Employee </h2>
      <div className="flex">
      <div className="mb-6">
        <AddEmployee />
      </div>

      {/* Employees List */}
      <div className="grid grid-cols-1 flex-1 p-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((el) => (
          <div
            key={el.id}
            className="bg-white shadow-md rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-lg font-semibold text-gray-900">
                {el.firstName} {el.lastName}
              </p>
              <p className="text-sm text-gray-600">{el.emailId}</p>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => editEmployee(el.id)}
                className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Edit
              </button>
              <button
                onClick={() => deleteEmployee(el.id)}
                className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        </div>
        </div>
    </div>
  );
};

export default List;
