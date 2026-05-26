import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuthStore } from "../context/store";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(formData);
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-nature-bg p-4"
      style={{
        backgroundImage:
          "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 50%, #BBF7D0 100%)",
      }}
    >
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center gap-6">
        <div className="hidden flex-1 rounded-lg border border-nature-border bg-white/95 p-10 lg:block">
          <p className="text-sm text-nature-text-secondary font-semibold">
            Student Activity Management
          </p>
          <h2 className="mt-3 text-4xl font-heading font-800 tracking-tight text-nature-text">
            A modern workspace for student growth.
          </h2>
        </div>
        <div className="w-full max-w-md rounded-md border border-nature-border bg-white p-8 shadow-md">
          <div className="text-center mb-8">
            <h1 className="mb-2 text-4xl font-heading font-800 text-nature-primary">
              StuAct
            </h1>
            <p className="text-nature-text-secondary">
              Sign in to your dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-nature-text-secondary">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@stuact.com"
                className="input"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-nature-text-secondary">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="input"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full"
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[var(--text-secondary)]">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                Register
              </Link>
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-sm text-[var(--text-secondary)]">
            <p className="font-semibold mb-2">Demo Credentials:</p>
            <p>Email: admin@stuact.com</p>
            <p>Password: 123456</p>
          </div>
        </div>
      </div>
    </div>
  );
}
