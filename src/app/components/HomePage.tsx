import { Link } from "react-router";
import { Calendar, CheckCircle, Heart, BookOpen } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Course Registration
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Spring 2026 Registration is Now Open
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/courses">
            <Button size="lg" className="bg-[#862334] hover:bg-[#6d1c29]">
              Browse Courses
            </Button>
          </Link>
          <Link to="/wishlist">
            <Button size="lg" variant="outline">
              View Wishlist
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <Card>
          <CardHeader>
            <div className="w-12 h-12 bg-[#862334]/10 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="h-6 w-6 text-[#862334]" />
            </div>
            <CardTitle>Browse Courses</CardTitle>
            <CardDescription>
              Explore our comprehensive course catalog for Spring 2026
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              View available courses across all departments with detailed information about schedules, instructors, and seat availability.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="w-12 h-12 bg-[#862334]/10 rounded-lg flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-[#862334]" />
            </div>
            <CardTitle>Create Wishlist</CardTitle>
            <CardDescription>
              Add courses you're interested in to your wishlist
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Save courses to your wishlist as you browse. Review and manage your selections before registering.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="w-12 h-12 bg-[#862334]/10 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="h-6 w-6 text-[#862334]" />
            </div>
            <CardTitle>Register All</CardTitle>
            <CardDescription>
              Register for all your wishlist courses at once
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Use the "Register All" feature to quickly enroll in all courses from your wishlist with a single click.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Important Dates */}
      <Card className="bg-gray-100 border-none">
        <CardHeader>
          <div className="flex items-center">
            <Calendar className="h-6 w-6 text-[#862334] mr-2" />
            <CardTitle>Important Dates</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold text-gray-900">Registration Opens</p>
              <p className="text-gray-600">March 10, 2026</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Registration Closes</p>
              <p className="text-gray-600">March 31, 2026</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Classes Begin</p>
              <p className="text-gray-600">April 7, 2026</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Add/Drop Deadline</p>
              <p className="text-gray-600">April 21, 2026</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
