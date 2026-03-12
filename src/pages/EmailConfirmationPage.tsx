import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";

const EmailConfirmationPage = () => {
  const { pendingVerification } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full text-center"
      >
        <div className="mx-auto w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
          <Mail className="h-8 w-8 text-foreground" />
        </div>

        <h1 className="text-2xl font-bold mb-2">Check your email</h1>
        <p className="text-muted-foreground mb-2">
          We've sent a confirmation link to
        </p>
        {pendingVerification && (
          <p className="font-medium text-foreground mb-6">{pendingVerification}</p>
        )}
        <p className="text-sm text-muted-foreground mb-8">
          Click the link in the email to verify your account. If you don't see it, check your spam folder.
        </p>

        <div className="space-y-3">
          <Button variant="outline" className="w-full" asChild>
            <Link to="/login">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Sign in
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default EmailConfirmationPage;
