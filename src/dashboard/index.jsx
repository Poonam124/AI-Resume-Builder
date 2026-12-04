import React from "react";
import AddResume from "../components/AddResume";
import { useUser } from "@clerk/clerk-react";
import { useEffect } from "react";
import GlobalApi from "../../service/Global";
import ResumeCardItems from "./../components/ResumeCardItems";



function Dashboard() {
  const { user } = useUser();
  const [resumeList, setResumeList] = React.useState([]);

  useEffect(() => {
    user && GetResumesList();
  }, [user]);

  const GetResumesList = () => {
    GlobalApi.GetUserResumes(user?.primaryEmailAddress?.emailAddress).then(
      (resp) => {
        setResumeList(resp.data.data);
        console.log("User Resumes:", resp.data.data);
      }
    );
  };
  return (
    <>
      <div className="max-w-4xl p-6 ml-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-800">My Resume</h1>
          <p className="text-xl text-gray-600">
            Start Creating AI resumes for your next Job role
          </p>
        </div>
       <div
  className="flex flex-wrap justify-start gap-12 mt-10 px-10"
>
  <AddResume />
  {resumeList.map((resume, index) => (
    <ResumeCardItems resume={resume} key={index} refreshData={GetResumesList} />
  ))}
</div>







      </div>
    </>
  );
}

export default Dashboard;
