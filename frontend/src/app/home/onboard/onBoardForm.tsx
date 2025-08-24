"use client";
import React from "react";

import { Label } from "../../../components/ui/label";
import { Input } from "../../../components/ui/input";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { BackgroundBeams } from "../../../components/ui/background-beams";
import Loader from "@/components/Loader";
import GenericForm from "./genericForm";
import { handleClientScriptLoad } from "next/script";
import { studentFormSchema, teacherFormSchema, parentFormSchema, schoolFormSchema } from "./formSchemas";

const OnboardForm = ({ activeTab }) => {
  const router = useRouter();
  const formSchema = activeTab === "Student" ? studentFormSchema : activeTab === "Teacher" ? teacherFormSchema : activeTab === "Parent" ? parentFormSchema : schoolFormSchema;

  console.log(activeTab , formSchema , "activeTab");
 const handleSubmit = (data) => {
   console.log(data, "data");
 }
  return (
    <>
      <GenericForm formSchema={formSchema} handlesubmit={handleSubmit} />
    </>
  );
};



export default OnboardForm;
