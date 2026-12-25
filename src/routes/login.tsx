import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { loginServerFn } from "#/features/auth/services";

export const Route = createFileRoute("/login")({ component: RouteComponent });

const inputClass = "border border-neutral-300 shadow-2xl shadow-neutral-300 p-2 rounded-lg block w-full"

function RouteComponent() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function signupHandler() {
    await loginServerFn({ data: {email, password}})
    navigate({to: "/dashboard"})
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Login</h1>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={inputClass} />    
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={inputClass} />    
      <button type="button" onClick={signupHandler} className="border rounded-lg">Login</button>
      <div>
        Dont Have an Account?{" "} <Link to="/signup"></Link>
      </div>
    </div>
  );
}
