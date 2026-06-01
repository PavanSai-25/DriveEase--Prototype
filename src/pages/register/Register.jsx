import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useAuthStore } from "../../store/authStore";

const schema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email"),
  mobile: z.string().regex(/^[0-9]{10}$/, "Enter a 10 digit mobile number"),
  password: z.string().min(8, "Use at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

export default function Register() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  const password = watch("password") || "";
  const strength = Math.min(100, password.length * 12 + (/[A-Z]/.test(password) ? 15 : 0) + (/\d/.test(password) ? 15 : 0));

  function onSubmit(values) {
    login({ name: values.name, email: values.email, mobile: values.mobile });
    toast.success("Account created");
    navigate("/");
  }

  return (
    <div className="section grid min-h-[calc(100vh-64px)] items-center gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="hidden min-h-[600px] rounded-lg bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center shadow-soft lg:block" />
      <section>
        <p className="font-bold text-primary">Start driving</p>
        <h1 className="mt-2 text-4xl font-black">Create your account</h1>
        <form className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Full Name" name="name" register={register} error={errors.name?.message} />
          <Input label="Email" name="email" register={register} error={errors.email?.message} />
          <Input label="Mobile Number" name="mobile" register={register} error={errors.mobile?.message} />
          <Input label="Password" name="password" type="password" register={register} error={errors.password?.message} />
          <div className="sm:col-span-2">
            <Input label="Confirm Password" name="confirmPassword" type="password" register={register} error={errors.confirmPassword?.message} />
            <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-800"><div className="h-full rounded-full bg-accent" style={{ width: `${strength}%` }} /></div>
            <p className="mt-2 text-xs font-bold text-slate-500">Password strength: {strength < 45 ? "Weak" : strength < 80 ? "Good" : "Strong"}</p>
          </div>
          <button className="btn-primary sm:col-span-2">Register</button>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:col-span-2">Already have an account? <Link className="font-bold text-primary" to="/login">Login</Link></p>
        </form>
      </section>
    </div>
  );
}

function Input({ label, name, register, error, type = "text" }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input className="input" type={type} {...register(name)} />
      {error && <span className="mt-1 block text-sm font-semibold text-rose-600">{error}</span>}
    </label>
  );
}
