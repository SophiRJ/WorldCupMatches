import { Routes, Route } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { BottomNav } from "./components/BottomNav";
import { HomePage } from "./pages/HomePage";
import { MatchDetailPage } from "./pages/MatchDetailPage";
import { DashboardPage } from "./pages/DashboardPage";
import { RankingPage } from "./pages/RankingPage";
import { ComparePage } from "./pages/ComparePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.app}>
      <NavBar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/match/:id" element={<MatchDetailPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/ranking" element={<RankingPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}
