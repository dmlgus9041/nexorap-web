import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";

export default function App() {
  const [page, setPage] = useState(window.location.hash === "#signup" ? "signup" : "home");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("accessToken"));

  useEffect(() => {
    const updatePage = () => setPage(window.location.hash === "#signup" ? "signup" : "home");
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  if (page === "signup") return <SignupPage />;

  return (
    <HomePage
      isLoggedIn={isLoggedIn}
      onLogin={() => setIsLoggedIn(true)}
      onLogout={() => setIsLoggedIn(false)}
    />
  );
}
