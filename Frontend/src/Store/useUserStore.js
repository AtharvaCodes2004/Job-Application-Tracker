import { create } from "zustand";
import axios from "axios";
import { toast } from "react-toastify";

export const useUserStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  formData: {
    email: "",
    password: "",
  },
  setFormData: (formData) => set({ formData }),
  resetFormData: () => set({ formData: { email: "", password: "" } }),


  register: async (formData) => {
    set({ loading: true });
    if (!formData.email || !formData.password) {
      console.log("Please fill all the details");
      toast.warning("Please fill all the details")
      return set({ error: "Please fill all the details" , user:null});
    }
    try {
      const res = await axios.post("/api/auth/register", formData);
      set({ user: res.data.data, error: null });
      toast.success("User registered successfully, please try logging in!")
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      set({ user: null, error: errorMessage });
      console.log(error)
      toast.info(errorMessage)
    } finally {
      set({ loading: false });
    }
  },


  login: async (formData) => {
    set({ loading: true });
    if (!formData.email || !formData.password) {
      console.log("Please fill all the details");
      toast.warning("Please fill all the details")
      set({ error: "Please fill all the details" , user:null, loading: false });
      return false;
    }
    try {
      const res = await axios.post("/api/auth/login", formData);
      set({ user: res.data.data, error: null });
      toast.success("Welcome!")
      return true;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      set({ user: null, error: errorMessage });
      toast.error(errorMessage)
      return false;
    } finally {
      set({ loading: false });
    }
  },


  logout: async () => {
    await axios.post("/api/auth/logout");
    set({ user: null });
  },
}));
