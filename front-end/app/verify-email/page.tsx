import { VerifyEmailForm } from "@/components/auth/verify-email";

export default function VerifyPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md p-6 border rounded-lg shadow-sm bg-card">
        <VerifyEmailForm />
      </div>
    </div>
  );
}
