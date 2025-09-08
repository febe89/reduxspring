import axios from 'axios'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createEmployee } from './listSlice'
const AddEmployee = () => {
  const [employee, setEmployee] = useState({
    firstName: '',
    lastName: '',
    emailId: ''
  })
  const dispatch = useDispatch()
  const { firstName, lastName, emailId } = employee
  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value })
    e.preventDefault()
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(createEmployee(employee))
    axios.post('http://localhost:8080/employees', employee)
  }
  
  return (
<form
  onSubmit={handleSubmit}
  className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md "
>
  <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Employee</h2>

  <div className="mb-4">
    <input
      type="text"
      name="firstName"
      placeholder="First Name"
      value={firstName}
      onChange={handleChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div className="mb-4">
    <input
      type="text"
      name="lastName"
      placeholder="Last Name"
      value={lastName}
      onChange={handleChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div className="mb-6">
    <input
      type="text"
      name="emailId"
      placeholder="Email"
      value={emailId}
      onChange={handleChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <button
    type="submit"
    className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
  >
    Submit
  </button>
</form>
  )
}

export default AddEmployee
