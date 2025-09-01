import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppMain from "./AppMain";
import AppDashboard from "./AppDashboard";
import { AppProvider } from "./AppContext"; // لو هنعمل Context للمزامنة

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<AppMain />} />
          <Route path="/dashboard" element={<AppDashboard />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
