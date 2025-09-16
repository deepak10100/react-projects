import React from 'react'
import Navabar from './components/Navabar'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Todo from './components/Todo';
import Githubs from './components/Githubs';
function App() {
  return (
    <>
     <BrowserRouter>
    <Navabar/>
      <Routes>
        <Route path="/" element={<Todo />} />
        <Route path="/github" element={<Githubs />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App