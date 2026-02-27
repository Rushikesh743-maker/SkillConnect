import { Link } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export const GuestBanner = () => {
  const { isGuest } = useAuth();

  if (!isGuest) return null;

  return (
    <Alert className="border-primary/50 bg-primary/5 mb-6">
      <AlertCircle className="h-4 w-4 text-primary" />
      <AlertDescription className="flex items-center justify-between flex-wrap gap-3">
        <span className="text-sm">
          You're browsing as a guest. Sign up to save your progress and access personalized features!
        </span>
        <Button size="sm" asChild>
          <Link to="/signup">Sign Up Now</Link>
        </Button>
      </AlertDescription>
    </Alert>
  );
};