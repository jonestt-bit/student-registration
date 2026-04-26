import { useCourses } from "../context/CourseContext";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Trash2, CheckCircle2, Heart, User, Clock, BookOpen } from "lucide-react";
import { Link } from "react-router";

export function WishlistPage() {
  const { wishlist, registered, removeFromWishlist, registerCourse, registerAll } = useCourses();

  const totalCredits = wishlist.reduce((sum, course) => sum + course.credits, 0);
  const registeredCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Wishlist</h1>
        <p className="text-gray-600">Review and register for your selected courses</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Wishlist Courses</CardDescription>
            <CardTitle className="text-3xl">{wishlist.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">{totalCredits} total credits</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Registered Courses</CardDescription>
            <CardTitle className="text-3xl">{registered.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">{registeredCredits} total credits</p>
          </CardContent>
        </Card>

        <Card className="bg-[#862334] text-white">
          <CardHeader className="pb-3">
            <CardDescription className="text-gray-200">Total Credits</CardDescription>
            <CardTitle className="text-3xl">{totalCredits + registeredCredits}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-200">Combined enrollment</p>
          </CardContent>
        </Card>
      </div>

      {/* Wishlist Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 flex items-center">
            <Heart className="h-6 w-6 mr-2 text-[#862334]" />
            Wishlist ({wishlist.length})
          </h2>
          {wishlist.length > 0 && (
            <Button
              onClick={registerAll}
              size="lg"
              className="bg-[#862334] hover:bg-[#6d1c29]"
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Register All
            </Button>
          )}
        </div>

        {wishlist.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Heart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">Your wishlist is empty</p>
              <Link to="/courses">
                <Button variant="outline">Browse Courses</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {wishlist.map((course) => (
              <Card key={course.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{course.code}</Badge>
                        <Badge className="bg-green-100 text-green-800">
                          {course.seats} seats available
                        </Badge>
                      </div>
                      <h3 className="text-xl font-semibold mb-1">{course.name}</h3>
                      <p className="text-gray-600 mb-3">{course.department}</p>
                      
                      <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-2" />
                          {course.instructor}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          {course.schedule}
                        </div>
                        <div className="flex items-center">
                          <BookOpen className="h-4 w-4 mr-2" />
                          {course.credits} Credits
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button
                        onClick={() => registerCourse(course)}
                        className="bg-[#862334] hover:bg-[#6d1c29]"
                      >
                        Register
                      </Button>
                      <Button
                        onClick={() => removeFromWishlist(course.id)}
                        variant="outline"
                        size="icon"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Registered Courses Section */}
      {registered.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <CheckCircle2 className="h-6 w-6 mr-2 text-green-600" />
            Registered Courses ({registered.length})
          </h2>

          <div className="space-y-4">
            {registered.map((course) => (
              <Card key={course.id} className="border-green-200 bg-green-50/50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{course.code}</Badge>
                        <Badge className="bg-green-600 text-white">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Registered
                        </Badge>
                      </div>
                      <h3 className="text-xl font-semibold mb-1">{course.name}</h3>
                      <p className="text-gray-600 mb-3">{course.department}</p>
                      
                      <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-2" />
                          {course.instructor}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          {course.schedule}
                        </div>
                        <div className="flex items-center">
                          <BookOpen className="h-4 w-4 mr-2" />
                          {course.credits} Credits
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
