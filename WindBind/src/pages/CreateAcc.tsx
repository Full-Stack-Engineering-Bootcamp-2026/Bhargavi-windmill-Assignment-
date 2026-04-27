
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Link } from "react-router-dom"

export default function Singup() {
  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gray-100 dark:bg-[#13171e] px-4">

      {/* Container */}
      <div className="flex w-full max-w-5xl rounded-lg overflow-hidden shadow-lg
        bg-white text-black border 
       dark:bg-[#13171e] dark:text-white ">

        {/* LEFT IMAGE */}
        <div className="hidden md:block w-1/2">
          <img
            src="https://images.pexels.com/photos/3987013/pexels-photo-3987013.jpeg"
            alt="login"
            className="h-full w-full object-cover"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 p-8">

          <h2 className="text-2xl font-semibold mb-6">Create Account</h2>

          {/* Email */}
          <div className="mb-4">
            <Label>Email</Label>
            <Input
              placeholder="windmill@gmail.com"
              className="mt-2 
                bg-white text-black border-gray-300
               dark:bg-[#13171e] dark:border-gray-600 dark:text-white"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="*********"
              className="mt-2 
                bg-white text-black border-gray-300
               dark:bg-[#13171e] dark:border-gray-600 dark:text-white"
            />
          </div>
          <div className="mb-4">
            <Label> confirm Password</Label>
            <Input
              type="password"
              placeholder="*********"
              className="mt-2 
                bg-white text-black border-gray-300
               dark:bg-[#13171e] dark:border-gray-600 dark:text-white"
            />
          </div>



          <Link to="/dashboard">
            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
              Sign-up
            </Button>
          </Link>





        </div>
      </div>
    </div>
  )
}