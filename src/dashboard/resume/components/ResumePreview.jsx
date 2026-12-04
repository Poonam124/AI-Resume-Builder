import React from 'react'
import PersonelDetailPreview from './preview/PersonelDetailPreview';
import { ResumeInfoContext } from '../../../context/ResumeInfoContext';
import { useContext } from 'react';
import SummaryPreview from './preview/SummaryPreview';
import ExperiencePreview from './preview/ExperiencePreview';
import EducationalPreview from './preview/EducationalPreview';
import SkillPreview from './preview/SkillPreview';

function ResumePreview() {
    const {resumeInfo,setResumeInfo} = React.useContext(ResumeInfoContext);

  return (
    <div className='shadow-lg h-full p-14 border-t-[20px]' style={{
        borderColor: resumeInfo?.themeColor || "#ff6666"}}>
        
    
      <PersonelDetailPreview resumeInfo={resumeInfo} />
      <SummaryPreview resumeInfo={resumeInfo}/>
      <ExperiencePreview resumeInfo={resumeInfo}/>
        <EducationalPreview resumeInfo={resumeInfo}/>
        <SkillPreview resumeInfo={resumeInfo}/>
    </div>
  )
}

export default ResumePreview
