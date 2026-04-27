import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      
      
      <div className="hidden md:block md:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b"
          alt="auth"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center px-8">
        <div className="w-full max-w-md space-y-6">

          <h1 className="text-2xl font-bold">Forgot Password</h1>

          <p className="text-sm text-muted-foreground">
            Enter your email and we will send you a reset link
          </p>

          <Input
            type="email"
            placeholder="Enter your email"
            className="h-11"
          />

          <Button className="w-full">
            Send Reset Link
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            Remember your password?{" "}
            <Link
              to="/login"
              className="text-purple-600 hover:underline font-medium"
            >
              Login
            </Link>
          </p>

        </div>
      </div>

    </div>
  );
}