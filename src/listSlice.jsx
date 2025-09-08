import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { v4 as uuid } from 'uuid'

const initialState = {
  employees: [{ id: '', firstName: '', lastName: '', emailId: '' }]
}

export const getEmployees = createAsyncThunk('employees/getEmployees', async () => {
  const res = await fetch('http://localhost:8080/employees')
  const data = await res.json()
  return data.map((em) => ({
    id: em.id,
    firstName: em.firstName,
    lastName: em.lastName,
    emailId: em.emailId
  }))
})
const listSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    createEmployee: (state, action) => {
      state.employees.push(action.payload)
    },
    deleteEmployeeById: (state, action) => {
      state.employees = state.employees.filter((em) => em.id !== action.payload)
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getEmployees.fulfilled, (state, action) => {
      state.employees = action.payload
    })
  }
})
export const { createEmployee, deleteEmployeeById } = listSlice.actions
export default listSlice.reducer
