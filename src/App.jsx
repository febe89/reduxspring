import { BrowserRouter, Route, Routes } from 'react-router-dom'
import List from './List'
import UpdateEmployee from './UpdateEmployee'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<List />}></Route>
        <Route path='/update/:id' element={<UpdateEmployee />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
