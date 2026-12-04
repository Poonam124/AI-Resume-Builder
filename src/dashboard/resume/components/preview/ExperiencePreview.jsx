import React from 'react'

function ExperiencePreview({resumeInfo}) {
  return (
    <div className='my-6'>
    <h2 className='text-center font-bold text-sm mb-2'
        style={{
            color:resumeInfo?.themeColor||"#ff6666"
        }}
    >Professional Experience</h2>
    <hr style={{
        borderColor:resumeInfo?.themeColor||"#ff6666"
    }} />

    {resumeInfo?.experience?.map((experience, index)=>(
        <div key={index} className='my-5'>
            <h2 className='text-sm font-bold' style={{
                color:resumeInfo?.themeColor||"#ff6666"
            }}>{experience?.title}</h2>
            <h2 className='text-fs flex justify-between'>{experience?.companyName}, {experience?.city}, {experience?.state}
                <span className='text-xs'>{experience?.startDate} - {experience?.currentWork ? 'Present' : experience?.endDate}</span>
            </h2>
            <div className="text-xs" dangerouslySetInnerHTML={{__html:experience?.workSummary}}/>
        </div>
    ))}
</div>
  )
}

export default ExperiencePreview
