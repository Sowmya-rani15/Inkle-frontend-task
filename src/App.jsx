import Home from "./pages/Home";
import { Toaster } from "sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] transition-colors">
      <Home />
      <Toaster position="top-right" />
    </div>
  );
}
