import React from 'react'
import { useContext } from 'react';
import { ResumeInfoContext } from '../../../../context/ResumeInfoContext';
import { useParams, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { LoaderCircle } from 'lucide-react';
import Global from './../../../../../service/Global';
import { Toaster,toast } from "react-hot-toast";



function PersonelDetail({enabledNext}) {
    const params = useParams();
    const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext);
    const [formData, setFormData] = React.useState()
    const[loading, setLoading] = React.useState(false);
    const handleChange = (e) => {
        enabledNext(false);
        const{name, value} = e.target;
        setFormData({...formData, [name]: value});
        setResumeInfo({...resumeInfo, [name]: value});
    
    } 
  


    useEffect(() => {
        console.log(params);
    }, []);
     
    const onSave = (e) => {
        e.preventDefault();
        console.log("working");
        console.log("Form Data to be saved:", params?.resumeId);
        setLoading(true);
        
        const data = {
            data:formData
        }

      Global.UpdateResumeDetail(params?.resumeId, data).then((res) => {
            console.log("Resume Updated Successfully", res);
                    enabledNext(true);
                    setLoading(false);
                    toast.success("Resume details saved successfully!"),console.log("Saved")
                    
        },(errror) => {
            setLoading(false);
        });  
    }

  return (
    
    <div className='p-5 shadow-md rounded-lg border-t-purple-500 border-t-4'>
      <h2 className='font-bold text-lg mb-4'>Personal Details</h2>
      <p>Get Started with basic information</p>

     
      <Toaster position="top-right" />
      <form onSubmit={onSave}>
        <div className='grid grid-cols-2 gap-3 mt-5'>
        <div>
            <label className='font-medium'>Full Name</label>
            <input type="text" className='w-full border border-gray-300 
            rounded-lg p-2 mt-1' defaultValue={resumeInfo?.firstName} name="firstName" required
            onChange={handleChange} />
        </div>
        <div>
            <label className='font-medium'>Last Name</label>
            <input type="text" className='w-full border border-gray-300 
            rounded-lg p-2 mt-1' defaultValue={resumeInfo?.lastName} name="lastName" required
            onChange={handleChange} />
        </div>
         <div className='col-span-2'>
            <label className='font-medium'>Job title</label>
            <input type="text" className='w-full border border-gray-300 
            rounded-lg p-2 mt-1' defaultValue={resumeInfo?.jobTitle} name="jobTitle" required
            onChange={handleChange} />
        </div>
        <div className='col-span-2'>
            <label className='font-medium'>Address</label>
            <input type="text" className='w-full border border-gray-300 
            rounded-lg p-2 mt-1' defaultValue={resumeInfo?.address} name="address" required
            onChange={handleChange} />
        </div>
        <div >
            <label className='font-medium'>Phone</label>
            <input type="text" className='w-full border border-gray-300 
            rounded-lg p-2 mt-1' defaultValue={resumeInfo?.phone} name="phone" required
            onChange={handleChange} />
        </div>
        <div>
            <label className='font-medium'>Email</label>
            <input type="text" className='w-full border border-gray-300 
            rounded-lg p-2 mt-1' name="email" required defaultValue={resumeInfo?.email}
            onChange={handleChange} />
        </div>

        <div className='col-span-2'>   
            <button type="submit" className='bg-purple-500 text-white rounded-lg flex justify-right 
            px-4 py-2 mt-4 hover:bg-purple-900'
                 disabled={loading}> {loading?<LoaderCircle className='animate-spin'/>:'Save'}
            </button>
        </div>
        
        </div>
      </form>
    </div>
  )
}

export default PersonelDetail
