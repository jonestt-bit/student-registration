import { Outlet, Link, useLocation } from "react-router";
import { BookOpen, Heart, Home } from "lucide-react";
import { CourseProvider } from "../context/CourseContext";

export function RootLayout() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <CourseProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-[#862334] text-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 mr-3" />
                <div>
                  <h1 className="text-xl font-semibold">INSIDE AUGSBURG</h1>
                  <p className="text-sm text-gray-200">Augnet Services</p>
                </div>
              </div>
              <nav className="flex space-x-4">
                <Link
                  to="/"
                  className={`flex items-center px-3 py-2 rounded-md transition-colors ${
                    isActive("/")
                      ? "bg-white/20"
                      : "hover:bg-white/10"
                  }`}
                >
                  <Home className="h-5 w-5 mr-2" />
                  Home
                </Link>
                <Link
                  to="/courses"
                  className={`flex items-center px-3 py-2 rounded-md transition-colors ${
                    isActive("/courses")
                      ? "bg-white/20"
                      : "hover:bg-white/10"
                  }`}
                >
                  <BookOpen className="h-5 w-5 mr-2" />
                  Courses
                </Link>
                <Link
                  to="/wishlist"
                  className={`flex items-center px-3 py-2 rounded-md transition-colors ${
                    isActive("/wishlist")
                      ? "bg-white/20"
                      : "hover:bg-white/10"
                  }`}
                >
                  <Heart className="h-5 w-5 mr-2" />
                  Wishlist
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main>
          <Outlet />
        </main>
      </div>
    </CourseProvider>
  );
}