import { motion } from "motion/react";
import { Plus, Shield, Activity, Clock } from "lucide-react";
import { LoginForm } from "@/modules/auth/components/LoginForm";

const features = [
  { icon: Shield, text: "HIPAA Compliant" },
  { icon: Activity, text: "Real-time Monitoring" },
  { icon: Clock, text: "24/7 Availability" },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left Panel - Branding */}
      <div className="relative hidden w-1/2 overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/70 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/20" />
          <div className="absolute -bottom-10 -right-10 h-60 w-60 rounded-full bg-white/15" />
          <div className="absolute left-1/2 top-1/3 h-40 w-40 rounded-full bg-white/10" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Plus className="h-7 w-7 text-white" strokeWidth={3} />
            </div>
            <span className="text-2xl font-bold text-white">MedHub</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative z-10 space-y-6"
        >
          <div>
            <h1 className="text-4xl font-bold leading-tight text-white">
              Your Digital
              <br />
              Healthcare Hub
            </h1>
            <p className="mt-4 max-w-md text-lg text-white/80">
              Streamline patient management, track analytics, and deliver
              exceptional care — all from one powerful platform.
            </p>
          </div>

          <div className="flex gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-2 text-sm text-white/80"
              >
                <feature.icon className="h-4 w-4 text-white/60" />
                {feature.text}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="relative z-10 text-sm text-white/50"
        >
          &copy; 2026 MedHub Healthcare Platform
        </motion.p>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex w-full flex-col items-center justify-center px-6 lg:w-1/2">
        <div className="mb-8 flex items-center gap-3 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Plus className="h-6 w-6 text-primary-foreground" strokeWidth={3} />
          </div>
          <span className="text-xl font-bold">MedHub</span>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
