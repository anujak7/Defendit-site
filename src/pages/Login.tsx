import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Login = () => (
  <div className="min-h-screen bg-black text-white">
    <Navbar />
    <main className="container mx-auto flex min-h-[70vh] items-center justify-center px-6 pt-24">
      <section className="w-full max-w-xl rounded-3xl border border-neutral-800 bg-neutral-950 p-8 text-center sm:p-12">
        <h1 className="text-3xl font-bold">Software account access</h1>
        <p className="mt-4 leading-relaxed text-neutral-400">Account activation and sign-in are not available through this public website yet. Contact Defendit to discuss SaaS access, product scope and subscription terms.</p>
        <Link to="/pricing" className="mt-8 inline-flex rounded-full bg-white px-7 py-4 font-semibold text-black transition hover:bg-neutral-200">Ask about SaaS access</Link>
      </section>
    </main>
    <Footer />
  </div>
);

export default Login;
