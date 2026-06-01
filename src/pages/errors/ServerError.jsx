import { Link } from "react-router-dom";

export default function ServerError() {
  return <div className="section grid min-h-[60vh] place-items-center py-16 text-center"><div><p className="text-7xl font-black text-rose-500">500</p><h1 className="mt-4 text-3xl font-black">Something went wrong</h1><Link className="btn-primary mt-6" to="/">Go Home</Link></div></div>;
}
