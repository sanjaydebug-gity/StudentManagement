import { useCallback, useEffect, useRef, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import About from "./components/About";
import AiChat from "./components/AiChat";
import Footer from "./components/Footer";
import Help from "./components/Help";
import Navbar from "./components/Navbar";
import Settings from "./components/Settings";
import Sidebar from "./components/Sidebar";
import Students from "./components/Students";
import Crash from "./pages/Crash";
import DashBoard from "./pages/DashBoard";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import { getProfile, logoutStudent } from "./services/StudentApi";

function SessionLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-slate-600 shadow-sm">
        <span className="size-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
        Checking your secure session…
      </div>
    </div>
  );
}

function SessionError({ message, onRetry }) {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-lg flex-col items-center justify-center px-6 text-center">
      <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
        <span className="text-2xl" aria-hidden="true">!</span>
      </div>
      <h1 className="text-xl font-semibold text-slate-900">We couldn’t verify your session</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">{message}</p>
      <button
        className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        onClick={onRetry}
        type="button"
      >
        Try again
      </button>
    </div>
  );
}

function ProtectedRoute({ session, onRetry, children }) {
  const location = useLocation();

  if (session.status === "checking") {
    return <SessionLoading />;
  }

  if (session.status === "error") {
    return <SessionError message={session.error} onRetry={onRetry} />;
  }

  if (!session.user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const requestId = useRef(0);
  const [session, setSession] = useState({
    status: "checking",
    user: null,
    error: "",
  });
  const [logoutError, setLogoutError] = useState("");

  const refreshSession = useCallback(async () => {
    const currentRequest = ++requestId.current;

    try {
      const { student } = await getProfile();
      if (currentRequest !== requestId.current) return;

      setSession({
        status: student ? "authenticated" : "unauthenticated",
        user: student || null,
        error: "",
      });
    } catch (error) {
      if (currentRequest !== requestId.current) return;

      if ([401, 403].includes(error.response?.status)) {
        setSession({ status: "unauthenticated", user: null, error: "" });
        return;
      }

      setSession({
        status: "error",
        user: null,
        error: "Check that the server is running, then try verifying your session again.",
      });
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(refreshSession);
  }, [refreshSession]);

  const retrySessionCheck = () => {
    setSession({ status: "checking", user: null, error: "" });
    refreshSession();
  };

  const handleLogin = (student) => {
    requestId.current += 1;
    setLogoutError("");
    setSession({ status: "authenticated", user: student, error: "" });
  };

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await logoutStudent();
      requestId.current += 1;
      setSession({ status: "unauthenticated", user: null, error: "" });
      navigate("/login", {
        replace: true,
        state: { notice: "You’ve been signed out." },
      });
    } catch (error) {
      setLogoutError(
        error.response?.data?.message || "We couldn’t sign you out. Please try again.",
      );
    }
  };

  const isAuthPage = ["/login", "/register"].includes(location.pathname);
  const showWorkspace = Boolean(session.user) && !isAuthPage;
  const protect = (page) => (
    <ProtectedRoute session={session} onRetry={retrySessionCheck}>
      {page}
    </ProtectedRoute>
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        user={session.user}
        onLogout={handleLogout}
      />
      <div className={`flex flex-1 flex-col ${showWorkspace ? "lg:flex-row" : ""}`}>
        {showWorkspace && <Sidebar />}
        <main className="min-w-0 flex-1">
          {logoutError && (
            <p
              className="mx-4 mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 lg:mx-8"
              role="alert"
            >
              {logoutError}
            </p>
          )}
          <Routes>
            <Route
              path="/login"
              element={
                session.user
                  ? <Navigate to="/" replace />
                  : <Login onLogin={handleLogin} />
              }
            />
            <Route
              path="/register"
              element={
                session.user
                  ? <Navigate to="/" replace />
                  : <Register />
              }
            />
            <Route path="/" element={protect(<DashBoard user={session.user} />)} />
            <Route path="/students" element={protect(<Students />)} />
            <Route path="/about" element={protect(<About />)} />
            <Route path="/settings" element={protect(<Settings />)} />
            <Route path="/help" element={protect(<Help />)} />
            <Route path="/crash" element={protect(<Crash />)} />
            <Route path="/profile" element={protect(<Profile />)} />
            <Route path="/ai" element={protect(<AiChat />)} />
            <Route
              path="*"
              element={<Navigate to={session.user ? "/" : "/login"} replace />}
            />
          </Routes>
        </main>
      </div>
      {showWorkspace && <Footer />}
    </div>
  );
}

export default App;