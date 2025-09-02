import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { School, Plus, Eye } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="flex justify-center items-center mb-6">
            <School className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            School Management System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage school information efficiently. Add new schools or browse existing ones in our comprehensive database.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="text-center pb-4">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <Plus className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <CardTitle className="text-2xl font-semibold">Add New School</CardTitle>
              <CardDescription className="text-gray-600">
                Register a new school with complete information and upload images
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-4">
              <Link href="/addSchool">
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 text-lg">
                  Add School
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="text-center pb-4">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <CardTitle className="text-2xl font-semibold">View Schools</CardTitle>
              <CardDescription className="text-gray-600">
                Browse and explore schools in an organized grid layout
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-4">
              <Link href="/showSchools">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 text-lg">
                  View Schools
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}