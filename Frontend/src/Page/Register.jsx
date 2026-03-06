import { useEffect } from "react";
import { useUserStore } from "../Store/useUserStore";

function Register() {
  const { formData, setFormData, error, register, loading, resetFormData } = useUserStore();

  useEffect(()=>{
    setFormData({
      email: "",
      password: ""
    })
  }, [])
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <div>
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
            }}
            value={formData.email}
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => {
              setFormData({ ...formData, password: e.target.value });
            }}
            value={formData.password}
            disabled={loading}
          />
          <button
            className="size-20 bg-green-600 text-white p-4 m-4"
            onClick={() => {register(formData)
              resetFormData
            }}
            disabled={loading}  
          >
            {loading ? "Registering..." : "Register"}
          </button>
          {error && <h1 className="text-red-500">Something went wrong</h1>}
        </div>
      </div>
    </>
  );
}

export default Register;
