import { useQuery, useConvexAuth } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState, useEffect, useMemo } from "react";
import { CustomerHome } from "./components/CustomerHome";
import { AdminDashboard } from "./components/AdminDashboard";
import { MenuPage } from "./components/MenuPage";
import { CateringPage } from "./components/CateringPage";
import { OrderHistory } from "./components/OrderHistory";
import Logo from "./assets/hameed-logo2.png";

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(to bottom right, #fffaf1, #f1e5d3, #fffaf1)",
      }}
    >
      <Content />
      <Toaster richColors position="top-center" />
    </div>
  );
}

function Content() {
  const { isLoading: authLoading, isAuthenticated } = useConvexAuth();
  const loggedInUser = useQuery(api.auth.loggedInUser);

  const [currentPage, setCurrentPage] = useState<
    "home" | "menu" | "catering" | "orders" | "admin"
  >("home");

  const isAdmin = useMemo(() => {
    return loggedInUser?.email === "Abdoush2008@gmail.com";
  }, [loggedInUser]);

  // توجيه الأدمن تلقائياً إلى لوحة التحكم
  const visiblePage = !isAdmin && currentPage === "admin" ? "home" : currentPage;

  useEffect(() => {
    if (authLoading || loggedInUser === undefined) return;

    if (isAuthenticated && isAdmin && currentPage !== "admin") {
      setCurrentPage("admin");
    } else if ((!isAuthenticated || !isAdmin) && currentPage === "admin") {
      setCurrentPage("home");
    }
  }, [authLoading, isAuthenticated, loggedInUser, isAdmin, currentPage]);

  // انتظار حتى يتم تحميل بيانات المستخدم بشكل كامل
  if (authLoading || loggedInUser === undefined) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div
          className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin"
          style={{
            borderColor: "#cf9f4c",
            borderTopColor: "transparent",
          }}
        ></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* الهيدر */}
      <header
        className="relative text-amber-950 shadow-2xl overflow-hidden"
        style={{
          background: "linear-gradient(to right, #fffaf1, #f1e5d3, #fffaf1)",
        }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{
            background: "linear-gradient(to right, transparent, #cf9f4c, transparent)",
          }}
        ></div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, rgba(156,105,46,0.08), transparent)",
          }}
        ></div>

        <div className="container mx-auto px-4 py-6 relative z-10">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="ornamental-border w-14 h-14 rounded-full flex items-center justify-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shadow-2xl"
                  style={{
                    background: "linear-gradient(to bottom right, #e4c789, #d3ab64)",
                  }}
                >
                  <img src={Logo} alt="Logo" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-wide gradient-text">
                  Hameed Catering
                </h1>
                <p className="text-sm italic" style={{ color: "#8b592d" }}>
                  Food and Services
                </p>
              </div>
            </div>

            {isAuthenticated && (
              <div className="flex items-center space-x-4">
                {!isAdmin && (
                  <nav className="hidden md:flex space-x-6">
                    <button
                      onClick={() => setCurrentPage("home")}
                      className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                        visiblePage === "home" ? "shadow-lg" : "hover:bg-opacity-50"
                      }`}
                      style={
                        visiblePage === "home"
                          ? {
                              background: "linear-gradient(to right, #cf9f4c, #8b592d)",
                              color: "#563b27",
                              boxShadow: "0 10px 15px -3px rgba(156,105,46,0.18)",
                            }
                          : { color: "#664524", backgroundColor: "rgba(98,66,39,0.08)" }
                      }
                    >
                      Home
                    </button>
                    <button
                      onClick={() => setCurrentPage("orders")}
                      className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                        visiblePage === "orders" ? "shadow-lg" : "hover:bg-opacity-50"
                      }`}
                      style={
                        visiblePage === "orders"
                          ? {
                              background: "linear-gradient(to right, #cf9f4c, #8b592d)",
                              color: "#563b27",
                              boxShadow: "0 10px 15px -3px rgba(156,105,46,0.18)",
                            }
                          : { color: "#664524", backgroundColor: "rgba(98,66,39,0.08)" }
                      }
                    >
                      Orders
                    </button>
                  </nav>
                )}
                <SignOutButton />
              </div>
            )}
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-0.5"
          style={{
            background: "linear-gradient(to right, transparent, #cf9f4c, transparent)",
          }}
        ></div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!isAuthenticated ? (
          <LoginPage />
        ) : (
          isAdmin ? (
            <AdminDashboard />
          ) : (
            <>
              {visiblePage === "home" && <CustomerHome onNavigate={setCurrentPage} />}
              {visiblePage === "menu" && <MenuPage onBack={() => setCurrentPage("home")} />}
              {visiblePage === "catering" && <CateringPage onBack={() => setCurrentPage("home")} />}
              {visiblePage === "orders" && <OrderHistory onBack={() => setCurrentPage("home")} />}
            </>
          )
        )}
      </main>
    </div>
  );
}

function LoginPage() {
  return (
    <div className="max-w-md mx-auto">
      <div
        className="rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm"
        style={{
          backgroundColor: "#fffaf1",
          border: "1px solid rgba(156,105,46,0.18)",
        }}
      >
        <div
          className="relative p-8 text-center"
          style={{
            background: "linear-gradient(to right, #fffaf1, #f1e5d3, #fffaf1)",
          }}
        >
          <div className="relative z-10">
            <img src={Logo} alt="Hameed Catering logo" />
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 h-0.5"
            style={{
              background: "linear-gradient(to right, transparent, #cf9f4c, transparent)",
            }}
          ></div>
        </div>

        <div className="p-8">
          <SignInForm />
        </div>

        <div
          className="h-2"
          style={{
            background: "linear-gradient(to right, rgba(156,105,46,0.24), #8b592d, rgba(156,105,46,0.24))",
          }}
        ></div>
      </div>
    </div>
  );
}
