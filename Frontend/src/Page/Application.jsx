import { useNavigate, useParams } from "react-router-dom";
import { useApplicationStore } from "../Store/useApplicationStore";
import { useEffect } from "react";

function Application() {
  const {
    loading,
    error,
    fetchApplication,
    updateApplication,
    deleteApplication,
    formData,
    setFormData,
  } = useApplicationStore();

  const navigate = useNavigate();
  const { id } = useParams();
  const numId = Number(id)
  useEffect(() => {
    fetchApplication(numId);
  }, [fetchApplication, numId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg" />
      </div>
    );
  }
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      await deleteApplication(id);
      navigate("/home");
    }
  };
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <>
    <div className="container">
      <button type="button" onClick={()=>navigate("/")}>Go Back</button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card-body">
          <h2 className="card-title text-2xl mb-6">Edit Application</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateApplication(numId);
              
            }}
            className="space-y-6"
          >
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Company name
                </span>
              </label>
              <input
                type="text"
                placeholder="Enter company name"
                className="input input-bordered w-full"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
              />
            </div>
            <div className="form-control">
                <label className="label">
                    <span className="label-text text-base font-mediumabel">Role</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter role"
                  className="input input-bordered w-full"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                />
            </div>
            <div className="form-control">
                <label className="label">
                    <span className="label-text text-base font-mediumabel">Status</span>
                </label>
                <select
                    name="status"
                    id="app_status"
                    className="block min-w-0 grow bg-gray-800 py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6"
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    value={formData.status}
                  >
                    <option value="status">Status</option>
                    <option value="applied">Applied</option>
                    <option value="interview_scheduled">
                      Interview scheduled
                    </option>
                    <option value="interviewed">Interviewed</option>
                    <option value="rejected">Rejected</option>
                    <option value="offer">Offer recieved</option>
                    <option value="withdrawn">Withdrawn</option>
                  </select>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Applied Date
                </span>
              </label>
              <input
                type="date"
                placeholder="Enter applied date"
                className="input input-bordered w-full"
                value={formData.applied_date}
                onChange={(e) =>
                  setFormData({ ...formData, applied_date: e.target.value })
                }
              />
            </div>
                <h1>Hello world</h1>
            <div className="flex justify-between">
                <button type="button" onClick={handleDelete} className="text-black bg-danger box-border border border-transparent hover:bg-danger-strong focus:ring-4 focus:ring-danger-medium shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none">Delete</button>

                <button
                type="submit"
                className="text-black bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none"
                disabled={loading || !formData.company || !formData.role || !formData.status || !formData.applied_date}
            
                >
                    {loading?(
                        <span className="loading loading-spinner loading-sm" />
                    ):(
                        <p>Save</p>
                    )}
                </button>
            </div>
          </form>
        </div>
      </div>
      </div>
    </>
  );
}
export default Application;
