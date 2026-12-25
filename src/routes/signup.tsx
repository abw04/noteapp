import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { signupServerFn } from "#/features/auth/services";

export const Route = createFileRoute("/signup")({ component: RouteComponent });

const inputClass = "border border-neutral-300 shadow-2xl shadow-neutral-300 p-2 rounded-lg block w-full"

function RouteComponent() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function signupHandler() {
    await signupServerFn({ data: {name, email, password}})
    navigate({to: "/login"})
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Sign Up</h1>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className={inputClass} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={inputClass} />    
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={inputClass} />    
      <button type="button" onClick={signupHandler} className="border rounded-lg">Sign Up</button>
      <div>
        Already Have an Account?{" "} <Link to="/login"></Link>
      </div>
    </div>
  );
}
