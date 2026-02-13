import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddTask from "./pages/AddTask";
import ManageTasks from "./pages/ManageTasks";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Router>
        <header>
          <h1>🔥 FutureTasks</h1>
          <nav>
            <Link to="/">Add Task</Link>
            <Link to="/manage">Manage Tasks</Link>
          </nav>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<AddTask />} />
            <Route path="/manage" element={<ManageTasks />} />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;
