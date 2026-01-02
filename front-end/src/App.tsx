import { Route, Routes } from "react-router";
import { LandingContainer } from './ui/containers/Landing.container'
import TaskPage from "./pages/task";
import { RegisterPage } from "./pages/register";
import { AdminDashboardPage } from "./pages/admin";
import LoginPage from "./pages/login";
import { ThemeProvider } from "./context/ThemeContext";
import { TaskFormPage } from "./pages/TaskFormPage";
import { ProtectedRoute } from "./ui/components/ProtectedRoute";
import { PublicRoute } from "./ui/components/PublicRoute";
import { NotFoundPage } from "./ui/pages/NotFoundPages";
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/" element={<LandingContainer/>}/>
        <Route path="/dashboard" element={<AdminDashboardPage/>}/>
        <Route path="/task" element={<TaskPage/>}/>
        <Route path="/create" element={<TaskFormPage/>}/>
        <Route path="/edit/:id" element={<TaskFormPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
      </Routes>
    </>
  )
}

export default App
