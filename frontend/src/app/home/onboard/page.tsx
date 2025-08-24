"use client";
import React , { useState } from "react";
import OnboardForm from "./onBoardForm";

const page = () => {

  const user = localStorage.getItem("user");
  const userrole = JSON.parse(user).role;

  const tabs = [
    {
      label : "Onboard Students",
      value : "Student",
      visible : userrole === "" || userrole === "admin" || userrole === "super_admin",
    },{
      label : "Onboard Schools",
      value : "School",
      visible : userrole === "app_admin" || userrole === "admin" || userrole === "super_admin",
    },{
      label : "Onboard Teachers",
      value : "Teacher",
      visible : userrole === "app_admin" || userrole === "admin" || userrole === "super_admin",
    },{
      label : "Onboard Parents",
      value : "Parent",
      visible : userrole === "app_admin" || userrole === "admin" || userrole === "super_admin",
    }
  ]

  const [activeTab, setActiveTab] = useState(tabs[0]);
  return (
    <>
      <div>Onboard Page</div>
      <div className="p-4">
        <ul className="flex flex-wrap text-sm font-medium text-center text-gray-500 dark:text-gray-400">
         {
           tabs.map((tab, idx) => (
             <li className="me-2" key={idx}>
               <a
                 href="#"
                 className={`inline-block px-4 py-3 text-white  rounded-lg ${activeTab === tab.value ? "bg-blue-700" : "bg-blue-300"}`}
                 aria-current="page"
                 onClick={() => setActiveTab(tab.value)}
               >
                 {tab.label}
               </a>
             </li>
           ))
         }
        </ul>
      </div>

      <OnboardForm activeTab={activeTab} />
    </>
  );
};

export default page;
