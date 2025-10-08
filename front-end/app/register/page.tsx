import { RegisterForm } from "@/components/auth/register-form";
import { Card } from "@/components/ui/card";
import "../globals.css";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                CC
              </span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">CityConnect</h1>
          </div>
          <p className="text-muted-foreground text-balance">
            Create your account to access all city services
          </p>
        </div>

        <Card className="p-6">
          <RegisterForm />
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          <p>
            Already have an account?{" "}
            <a href="/" className="text-primary hover:underline">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
