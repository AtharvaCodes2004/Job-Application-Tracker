import { useApplicationStore } from "../Store/useApplicationStore";
import {Link} from "react-router-dom"

function EditApplModal({app}) {
  const { deleteApplication } = useApplicationStore();
  return (
    <>
      <div className="grid grid-rows-3 ml-3">
        <div className="card-body">
            <p>{app.company}</p>
        </div>
        <div className="card-body">
            <p>{app.role}</p>
        </div>
        <div className="card-body">
            <p>{app.status}</p>
        </div>
        <div className="card-body">
            <p>{app.applied_date}</p>
        </div>
        <div className="card-body">
            <p>{app.id}</p>
        </div>
      <div className="flex justify-center items-center">
        <button className="w-2 h-2">
        <Link to={`/jobApplications/${app.id}`} className="w-3 h-4 border-black-2">Edit</Link>
        </button>
        <button type="button" className="w-3 h-4 mb-4 border-black-2" onClick={(e)=>{deleteApplication(app.id)
          e.preventDefault()
        }}>Delete</button>
      </div>
      </div>
    </>
  );
}

export default EditApplModal;
