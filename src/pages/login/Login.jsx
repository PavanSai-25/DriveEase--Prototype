import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, KeyRound, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useAuthStore } from "../../store/authStore";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  remember: z.boolean().optional(),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { remember: true } });

  function onSubmit(values) {
    login({ name: values.email.split("@")[0], email: values.email });
    toast.success("Welcome back to DriveEase");
    navigate("/");
  }

  return (
    <div className="section grid min-h-[calc(100vh-64px)] items-center gap-8 py-10 lg:grid-cols-2">
      <section>
        <p className="font-bold text-primary">Secure access</p>
        <h1 className="mt-2 text-4xl font-black">Login to DriveEase</h1>
        <form className="mt-8 max-w-md space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Field label="Email" error={errors.email?.message} icon={<Mail size={18} />}>
            <input className="input pl-11" {...register("email")} placeholder="you@example.com" />
          </Field>
          <Field label="Password" error={errors.password?.message} icon={<KeyRound size={18} />}>
            <input className="input pl-11 pr-12" type={showPassword ? "text" : "password"} {...register("password")} placeholder="Enter password" />
            <button type="button" className="absolute right-3 top-10 text-slate-400" onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </Field>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 font-semibold"><input type="checkbox" className="accent-primary" {...register("remember")} /> Remember me</label>
            <button type="button" className="font-bold text-primary">Forgot password?</button>
          </div>
          <button className="btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? "Signing in..." : "Login"}</button>
          <button type="button" className="btn-ghost w-full">Continue with Google</button>
          <p className="text-sm text-slate-600 dark:text-slate-300">New here? <Link className="font-bold text-primary" to="/register">Create an account</Link></p>
        </form>
      </section>
      <section className="hidden min-h-[520px] rounded-lg bg-[url('https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center shadow-soft lg:block">
        <div className="flex h-full items-end rounded-lg bg-gradient-to-t from-slate-950/75 to-transparent p-8 text-white">
          <div><p className="text-sm font-bold uppercase">Book smarter</p><h2 className="mt-2 text-3xl font-black">A premium fleet for every journey.</h2></div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, error, icon, children }) {
  return (
    <label className="relative block">
      <span className="label">{label}</span>
      <span className="absolute left-4 top-10 text-slate-400">{icon}</span>
      {children}
      {error && <span className="mt-1 block text-sm font-semibold text-rose-600">{error}</span>}
    </label>
  );
}
