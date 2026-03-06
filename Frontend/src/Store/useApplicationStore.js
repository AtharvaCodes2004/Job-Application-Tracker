import {create} from "zustand"
import axios from "axios"
import {toast} from "react-toastify"

export const useApplicationStore = create((set, get)=>({

    applications: [],
    loading: false,
    currentApplication: null,
    error:null,

    formData:{
        company:"",
        role:"",
        status: "",
        applied_date: ""
    },

    setFormData: (formData)=>set({formData}),
    resetFormData: ()=>set({formData:{company:"", role:"", status:"", applied_date:""}}),

    fetchApplication:async()=>{
        try{
            set({loading:true})
            const result = await axios.get(`/api/jobApplications`)
            console.log(`API response = ${result.data.data}`)
            set({applications:result.data.data, error:null})
        }catch(error){
            console.log("Error fetching applications",error)
            set({error:error, applications:[]})
        }finally{
            set({loading:false})
        }
    },
    addApplication:async(event)=>{
        event.preventDefault()
        const {formData} = get()
        try{
            await axios.post(`/api/jobApplications`, formData)
            await get().fetchApplication()
            get().resetFormData()
            document.getElementById("add_application_modal").close()
        }catch(error){
            console.log("Error fetching products",error)
            set({error:error, applications:[]})
        }finally{
            set({loading:false})
        }
    },

    updateApplication: async (id) => {
        set({ loading: true });
        try {
            const { formData } = get();
            const result = await axios.put(`/api/jobApplications/${id}`, formData);
            console.log(result);
            set({ currentApplication: result.data.data, error: null });
            toast.success("Application updated");
        } catch (error) {
            console.log(error);
            set({ error });
        } finally {
            set({ loading: false });
        }
    },
    deleteApplication: async(id)=>{
        set({loading: true})
        try{
            await axios.delete(`/api/jobApplications/${id}`)
            set(prev=>({
                applications: prev.applications.filter((application)=>application.id !== id),
                error: null
            }))
            console.log("Application deleted")
            toast.success("Application deleted")
        }catch(error){
            console.log(error)
        }finally{
            set({loading:false})
        }
    }
}))