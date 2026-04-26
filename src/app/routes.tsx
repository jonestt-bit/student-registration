import { createBrowserRouter } from "react-router";
import { HomePage } from "./components/HomePage";
import { CoursesPage } from "./components/CoursesPage";
import { WishlistPage } from "./components/WishlistPage";
import { RootLayout } from "./components/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "courses", Component: CoursesPage },
      { path: "wishlist", Component: WishlistPage },
    ],
  },
]);
