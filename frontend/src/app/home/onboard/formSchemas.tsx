export const studentFormSchema = {
  fields: [
    {
      type: "text",
      label: "Name",
      name: "name",
      required: true,
    },
    {
      type: "text",
      label: "Email",
      name: "email",
      required: true,
    },
    {
      type: "text",
      label: "Phone",
      name: "phone",
      required: true,
    },
    {
      type: "select-single",
      label: "school",
      name: "address",
      required: true,
    },
    {
      type: "date",
      label: "dob",
      name: "city",
      required: true,
      options: [
        { value: "1", label: "Mumbai" },
        { value: "2", label: "Pune" },
        { value: "3", label: "Bangalore" },
        { value: "4", label: "Chennai" },
        { value: "5", label: "Hyderabad" },
        { value: "6", label: "Ahmedabad" },
        { value: "7", label: "Surat" },
        { value: "8", label: "Jaipur" },
        { value: "9", label: "Nagpur" },
        { value: "10", label: "Punjab" },
      ],
    },
    {
      type: "rollnumber",
      label: "string",
      name: "city",
      required: true,
      options: [
        { value: "1", label: "Mumbai" },
        { value: "2", label: "Pune" },
        { value: "3", label: "Bangalore" },
        { value: "4", label: "Chennai" },
        { value: "5", label: "Hyderabad" },
        { value: "6", label: "Ahmedabad" },
        { value: "7", label: "Surat" },
        { value: "8", label: "Jaipur" },
        { value: "9", label: "Nagpur" },
        { value: "10", label: "Punjab" },
      ],
    }
  ],
  layout: [
    ["name", "phone", "address"],
    ["email", "city"]
  ]
};

export const teacherFormSchema = {
  fields: [
    {
      type: "text",
      label: "username",
      name: "username",
      required: true,
    },
    {
      type: "text",
      label: "Email",
      name: "Email",
      required: true,
    },
    {
      type: "text",
      label: "Phone",
      name: "Phone",
      required: true,
    },
    {
      type: "text",
      label: "subject Name",
      name: "subject Name",
      required: true,
    },
    {
      type: "text",
      label: "subject code",
      name: "subject code",
      required: true,
    }
  ],
  layout: [
    ["username", "Email", "Phone"],
    ["subject Name", "subject code"]
  ]
};

export const parentFormSchema = {
  fields: [
    {
      type: "text",
      label: "username",
      name: "username",
      required: true,
    },
    {
      type: "text",
      label: "email",
      name: "email",
      required: true,
    },
    {
      type: "text",
      label: "password",
      name: "password",
      required: true,
    },
    {
      type: "text",
      label: "phone",
      name: "phone",
      required: true,
    },
    {
      type: "select-single",
      label: "relation",
      name: "relation",
      required: true,
      options: [
        { value: "1", label: "Mother" },
        { value: "2", label: "Father" },  
      ],
    },
    {
      type: "text",
      label: "student_id",
      name: "student_id",
      required: true,
    }
  ],
  layout: [
    ["username", "password", "email", "phone"],
    ["relation", "student_id"]
  ]
}; 

export const schoolFormSchema = {
    layout : [
        ["username", "password", "email", "phone"],
        ["school Name" , "school Address", "school email"]
    ],
    fields : [
        {
            type : "text",
            label : "Username",
            name : "username",
            required : true,
        },
        {
            type : "text",
            label : "Password",
            name : "password",
            required : true,
        },
        {
            type : "text",
            label : "Email",
            name : "email",
            required : true,
        },
        {
            type : "text",
            label : "Phone",
            name : "phone",
            required : true,
        },
        {
            type : "text",
            label : "School Name",
            name : "school Name",
            required : true,
        },
        {
            type : "text",
            label : "School Address",
            name : "school Address",
            required : true,
        },
        {
            type : "text",
            label : "School Email",
            name : "school email",
            required : true,
        }
    ]
}