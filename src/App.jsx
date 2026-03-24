import { HomePage } from './page/Home/HomePage';
import { LoginPage } from './page/Login/LoginPage';
import {  BrowserRouter, Routes, Route, } from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
