import { useEffect } from "react";
import { useApplicationStore } from "../Store/useApplicationStore";
import AddApplicationModal from "../components/addApplicationModal";
import EditApplModal from "../components/editAppModal";

function HomePage() {
  const { applications, fetchApplication, loading} =
    useApplicationStore();

  useEffect(() => {
    fetchApplication();
  }, [fetchApplication]);
  return (
    <>
      <main>
        <div>
          <button
            className="rounded-md border-none border-black p-3 mt-5 text-white bg-gradient-to-t from-cyan-500 to-blue-500 font-mono mb-5 mx-3"
            onClick={() => {
              document.getElementById("add_application_modal").showModal();
              console.log("Clicked");
            }}
          >
            Create application
          </button>
        </div>
        <div>
          <AddApplicationModal />
          {loading ? (
            <div className="justify-center items-center h-64">
              <div className="loading loading-spinner loading-lg"></div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
              {applications?.map((app) => (
                <EditApplModal key={app.id} app={app} className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs"/>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default HomePage;
