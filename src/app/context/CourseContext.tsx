import { createContext, useContext, useState, ReactNode } from "react";

export interface Course {
  id: string;
  code: string;
  name: string;
  instructor: string;
  credits: number;
  schedule: string;
  seats: number;
  department: string;
}

interface CourseContextType {
  wishlist: Course[];
  registered: Course[];
  addToWishlist: (course: Course) => void;
  removeFromWishlist: (courseId: string) => void;
  registerCourse: (course: Course) => void;
  registerAll: () => void;
  isInWishlist: (courseId: string) => boolean;
  isRegistered: (courseId: string) => boolean;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export function CourseProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Course[]>([]);
  const [registered, setRegistered] = useState<Course[]>([]);

  const addToWishlist = (course: Course) => {
    setWishlist((prev) => {
      if (prev.find((c) => c.id === course.id)) return prev;
      return [...prev, course];
    });
  };

  const removeFromWishlist = (courseId: string) => {
    setWishlist((prev) => prev.filter((c) => c.id !== courseId));
  };

  const registerCourse = (course: Course) => {
    setRegistered((prev) => {
      if (prev.find((c) => c.id === course.id)) return prev;
      return [...prev, course];
    });
    removeFromWishlist(course.id);
  };

  const registerAll = () => {
    setRegistered((prev) => {
      const newCourses = wishlist.filter(
        (course) => !prev.find((c) => c.id === course.id)
      );
      return [...prev, ...newCourses];
    });
    setWishlist([]);
  };

  const isInWishlist = (courseId: string) => {
    return wishlist.some((c) => c.id === courseId);
  };

  const isRegistered = (courseId: string) => {
    return registered.some((c) => c.id === courseId);
  };

  return (
    <CourseContext.Provider
      value={{
        wishlist,
        registered,
        addToWishlist,
        removeFromWishlist,
        registerCourse,
        registerAll,
        isInWishlist,
        isRegistered,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error("useCourses must be used within a CourseProvider");
  }
  return context;
}
