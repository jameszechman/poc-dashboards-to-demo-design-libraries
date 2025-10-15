import { Suspense } from "react";
import Dashboard from "./Dashboard";

function App() {
  return (
    <Suspense fallback={null}>
      <Dashboard />
    </Suspense>
  );
}

export default App;
