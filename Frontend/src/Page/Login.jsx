import { useNavigate } from "react-router-dom";
import { useUserStore } from "../Store/useUserStore";
import { useEffect } from "react";

function Login() {
  const { formData, setFormData, error, login, loading } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    setFormData({
      email: "",
      password: "",
    });
  }, []);
  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await login(formData);
    if (success) {
      navigate("/home");
    }
  };
  return (
    <>
      <div className="grid grid-cols-3 gap-5">
        <div className="card w-96 bg-base-100 card-xs shadow-sm gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
            }}
            value={formData.email}
            disabled={loading}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body rounded-md"
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => {
              setFormData({ ...formData, password: e.target.value });
            }}
            value={formData.password}
            disabled={loading}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body rounded-md"
          />
          <button
            className="text-white font-thin bg-red-500 p-3 rounded-md cursor-pointer border-transparent hover:bg-red-700 text-sm flex items-center"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
          {error && <h1 className="text-red-500">Something went wrong</h1>}
        </div>
      </div>
    </>
  );
}

export default Login;
