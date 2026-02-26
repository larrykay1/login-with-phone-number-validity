import { useState } from 'react'
import Home from './pages/home/Home'
import './App.css';
import Main from "./pages/home/main/Main"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Detail from './pages/home/detail/Detail';



function App() {
  

  return (


    // console.log(Main);

    <div>
      <BrowserRouter>


        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/main" element={<Main />} />
          <Route path="/main/:id" element={<Detail />} />
        </Routes>
      </BrowserRouter>


    </div>

  )
}

export default App
