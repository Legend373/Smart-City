import { LoginForm } from "../components/auth/login-form";
import { Card } from "../components/ui/card";

export default function HomePage() {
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
            Your digital gateway to city services, transport, utilities, and
            community events
          </p>
        </div>

        <Card className="p-6">
          <LoginForm />
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          <p>
            New to CityConnect?{" "}
            <a href="/register" className="text-primary hover:underline">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
