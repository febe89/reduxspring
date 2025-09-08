import axios from 'axios'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { createEmployee, getEmployees } from './listSlice'

const UpdateEmployee = () => {
  const { id } = useParams()
  const [employee, setEmployee] = useState({
    firstName: '',
    lastName: '',
    emailId: ''
  })
  const dispatch = useDispatch()

  useEffect(() => {
    const loadData = async () => {
      const res = await axios.get(`http://localhost:8080/employees/${id}`)
      setEmployee({
        firstName: res.data.firstName,
        lastName: res.data.lastName,
        emailId: res.data.emailId
      })
    }
    loadData()
  }, [])

  const { firstName, lastName, emailId } = employee

  const handleChange = (e) => {
    e.preventDefault()
    setEmployee({ ...employee, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(createEmployee(employee))
    axios.post('http://localhost:8080/employees', employee)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type='text' name='firstName' placeholder='firstName' value={firstName} onChange={handleChange} />
      <input type='text' name='lastName' placeholder='lastName' value={lastName} onChange={handleChange} />
      <input type='text' name='emailId' placeholder='email' value={emailId} onChange={handleChange} />
      <button>Submit</button>
    </form>
  )
}

export default UpdateEmployee
