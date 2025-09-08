import { configureStore } from "@reduxjs/toolkit";
import listSlice from './listSlice'
const store= configureStore({
  reducer: {
    employees:listSlice
  }
  
})
export default store