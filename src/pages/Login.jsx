import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/admin";

  const fakeLogin = () => {
    // burada gerçek login akışını yap; sonra:
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h1 className="text-lg font-semibold mb-4">Giriş</h1>
        <button
          onClick={fakeLogin}
          className="w-full py-2 rounded bg-orange-600 text-white"
        >
          Giriş Yap (örnek)
        </button>
      </div>
    </div>
  );
}
