import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="mb-6 flex justify-center">
          <div className="p-4 rounded-full bg-destructive/10 border border-destructive/30">
            <AlertCircle className="h-12 w-12 text-destructive" />
          </div>
        </div>

        <h1 className="text-5xl font-bold mb-2">404</h1>
        <p className="text-xl font-semibold text-foreground mb-2">
          Page not found
        </p>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col gap-3">
          <Link to="/dashboard">
            <Button className="w-full h-10 text-base font-semibold">
              Back to Dashboard
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="outline" className="w-full h-10 text-base font-semibold">
              Go to Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
