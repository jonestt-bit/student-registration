import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Heart, HeartOff, CheckCircle, Clock, User, BookOpen } from "lucide-react";
import { Course } from "../context/CourseContext";
import { useCourses } from "../context/CourseContext";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { addToWishlist, removeFromWishlist, registerCourse, isInWishlist, isRegistered } = useCourses();

  const inWishlist = isInWishlist(course.id);
  const registered = isRegistered(course.id);

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(course.id);
    } else {
      addToWishlist(course);
    }
  };

  const handleRegister = () => {
    registerCourse(course);
  };

  const seatColor = course.seats > 15 ? "bg-green-100 text-green-800" : course.seats > 5 ? "bg-yellow-100 text-yellow-800" : "bg-red-100 text-red-800";

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">{course.code}</Badge>
              <Badge className={seatColor}>{course.seats} seats</Badge>
            </div>
            <CardTitle className="text-xl">{course.name}</CardTitle>
            <CardDescription className="mt-1">{course.department}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <User className="h-4 w-4 mr-2" />
            {course.instructor}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2" />
            {course.schedule}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <BookOpen className="h-4 w-4 mr-2" />
            {course.credits} Credits
          </div>
        </div>

        <div className="flex gap-2">
          {registered ? (
            <Button disabled className="flex-1" variant="outline">
              <CheckCircle className="h-4 w-4 mr-2" />
              Registered
            </Button>
          ) : (
            <>
              <Button
                onClick={handleRegister}
                className="flex-1 bg-[#862334] hover:bg-[#6d1c29]"
                disabled={course.seats === 0}
              >
                Register
              </Button>
              <Button
                onClick={handleWishlistToggle}
                variant={inWishlist ? "default" : "outline"}
                size="icon"
              >
                {inWishlist ? (
                  <HeartOff className="h-4 w-4" />
                ) : (
                  <Heart className="h-4 w-4" />
                )}
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
