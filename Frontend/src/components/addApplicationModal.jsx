import { useApplicationStore } from "../Store/useApplicationStore";

function AddApplicationModal() {
  const { addApplication, formData, setFormData, resetFormData, loading } =
    useApplicationStore();
  return (
    <>
      <dialog id="add_application_modal" className="modal">
        <div>
          <form method="dialog">
            <button
              className="btn btn-sm absolute right-2 top-2"
              onClick={resetFormData}
            >
              X
            </button>
          </form>
          <h3 className="font-bold text-xl mb-8">Add New Product</h3>

          <form onSubmit={addApplication} className="space-y-6">
            <div className="grid gap-6">
              <div>
                <label>
                  <span className="label-text text-base font-medium">
                    Company name
                  </span>
                </label>
                <div className="relative">
                  <div>
                    <input
                      type="text"
                      placeholder="Enter Company name"
                      className="block min-w-0 grow bg-gray-800 py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <label>
                <span>Role</span>
              </label>
              <div className="relative">
                <div>
                  <input
                    type="text"
                    className="block min-w-0 grow bg-gray-800 py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6"
                    placeholder="Enter the role"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div>
              <label>
                <span>status</span>
              </label>
              <div className="relative">
                <div>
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
              </div>
            </div>
            <div>
              <label>
                <span>Date</span>
              </label>
              <div className="relative">
                <div>
                  <input
                    type="date"
                    className="block min-w-0 grow bg-gray-800 py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6"
                    placeholder="Enter the role"
                    value={formData.applied_date}
                    onChange={(e) =>
                      setFormData({ ...formData, applied_date: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div>
              <button type="button" className="btn" onSubmit={resetFormData}>
                Cancel
              </button>
              <button
                type="submit"
                method="dialog"
                disabled={
                  !formData.company ||
                  !formData.role ||
                  !formData.status ||
                  !formData.applied_date
                }
                onClick={()=>console.log(formData)}
              >
                {loading ? <span>Loading...</span> : <p>Add</p>}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}

export default AddApplicationModal;
