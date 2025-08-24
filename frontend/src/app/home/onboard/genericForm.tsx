import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface FormField {
  type: string;
  label: string;
  name: string;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
}

interface FormSchema {
  fields: FormField[];
  layout: string[][];
}

const GenericForm = (
    {
        formSchema,
        handlesubmit,
    }
) => {
  

  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submittedData, setSubmittedData] = useState<any>(null);

  const onSubmit = (data: any) => {
    console.log(data);
    handlesubmit(data);
  };

  const renderField = (fieldName: string) => {
    const field = formSchema.fields.find(f => f.name === fieldName);
    if (!field) return null;

    switch (field.type) {
      case 'text':
        return (
          <div key={field.name} className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={field.name}>
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <input
              {...register(field.name, { required: field.required })}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors[field.name] ? 'border-red-500' : ''}`}
              id={field.name}
              type="text"
            />
            {errors[field.name] && (
              <p className="text-red-500 text-xs italic">This field is required</p>
            )}
          </div>
        );
      case 'select-single':
        return (
          <div key={field.name} className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={field.name}>
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <select
              {...register(field.name, { required: field.required })}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors[field.name] ? 'border-red-500' : ''}`}
              id={field.name}
            >
              <option value="">Select an option</option>
              {field.options?.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors[field.name] && (
              <p className="text-red-500 text-xs italic">This field is required</p>
            )}
          </div>
        );

        case 'date':
        return (
          <div key={field.name} className="mb-4">
            <label className="block mb-1 font-medium" htmlFor={field.name}>
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <input
            className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors[field.name] ? 'border-red-500' : ''}`}
             
              type="date"
              min={field.min}
              max={field.max}
            />
            {errors[field.name] && (
              <p className="text-red-500 text-sm mt-1">Please select a valid date</p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
        {formSchema.layout.map((row, rowIndex) => (
          <div key={rowIndex} className="md:flex md:items-center md:space-x-4 mb-4">
            {row.map(fieldName => (
              <div key={fieldName} className="md:flex-1">
                {renderField(fieldName)}
              </div>
            ))}
          </div>
        ))}
        
        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Submit
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="mt-6 p-4 bg-gray-100 rounded">
          <h2 className="text-xl font-semibold mb-2">Submitted Data:</h2>
          <pre className="bg-white p-4 rounded">{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default GenericForm;