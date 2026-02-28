import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, Lock, Sparkles } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in real app this would call an API
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Brand */}
        <div className="hidden lg:flex flex-col justify-center space-y-6 px-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "var(--gold)" }}>
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">InviteHub</h1>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              Digital Invitation<br />Management System
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Create, manage, and publish beautiful digital invitations with ease. 
              Streamline your event planning with our comprehensive platform designed 
              for modern event organizers.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="space-y-1">
              <div className="text-3xl font-bold" style={{ color: "var(--gold)" }}>500+</div>
              <div className="text-sm text-gray-600">Templates</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold" style={{ color: "var(--gold)" }}>10K+</div>
              <div className="text-sm text-gray-600">Events</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold" style={{ color: "var(--gold)" }}>99.9%</div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--gold)" }}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">InviteHub</h1>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Welcome back</h3>
              <p className="text-gray-600">Sign in to your account to continue</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm text-gray-700">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0 transition-all"
                    style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0 transition-all"
                    style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300" style={{ accentColor: "var(--gold)" }} />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-sm hover:underline" style={{ color: "var(--gold)" }}>
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-white font-medium hover:opacity-90 transition-all shadow-lg"
                style={{ background: "var(--gold)" }}
              >
                Sign in
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <button type="button" className="hover:underline" style={{ color: "var(--gold)" }}>
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
