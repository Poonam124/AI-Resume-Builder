import React from "react";
import PersonelDetail from "./forms/PersonelDetail";
import { ArrowLeft, ArrowRight, Home, LayoutGrid } from "lucide-react";
import Symmery from "./forms/Symmery";
import Experience from "./forms/Experience";
import Education from "./forms/Education";
import Skill from "./forms/Skills";
import { Navigate, useParams } from "react-router-dom";
import * as Popover from "@radix-ui/react-popover";
import { ResumeInfoContext } from '../../../context/ResumeInfoContext';
import { useContext } from "react";
import Global from "./../../../../service/Global"
import toast from "react-hot-toast";

function FormSection() {
  const [activeFormIndex, setActiveFormIndex] = React.useState(1);
  const [enableNext, setEnableNext] = React.useState(false);
  const { resumeId } = useParams();
  const [themeColor, setThemeColor] = React.useState("#ff6666");
  const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext);
   const params=useParams();

  const onSelect=(color)=>{
    setThemeColor(color)
    setResumeInfo({
      ...resumeInfo,
      themeColor:color })

       const data = {
                data:{
                    themeColor:color
                }
            }

      Global.UpdateResumeDetail(params?.resumeId, data).then((res) => {
            console.log("Resume Updated Successfully", res);
                        
          
            toast.success("Theme colour saved successfully!"),console.log("Saved")
                        
            },(errror) => {
            
            toast("Server Error, Please try again")
                
            }); 
  }

  const colors = [
    "#ff6666",
   // --- 1. Primary/Vibrant Colors (10 Colors) ---
    "#FF5733", // Bright Red-Orange
    "#33FF57", // Vibrant Green
    "#3357FF", // Electric Blue
    "#FF33A1", // Hot Pink
    "#A133FF", // Deep Purple
    "#33FFF6", // Cyan/Aqua
    "#FFD700", // Gold
    "#FF8C00", // Dark Orange
    "#00CED1", // Dark Turquoise
    "#FF1493", // Deep Pink

    // --- 2. Earthy/Muted Tones (10 Colors) ---
    "#8B4513", // Saddle Brown
    "#6B8E23", // Olive Drab
    "#B0C4DE", // Light Steel Blue
    "#A0522D", // Sienna
    "#708090", // Slate Gray
    "#D2B48C", // Tan
    "#BC8F8F", // Rosy Brown
    "#4682B4", // Steel Blue
    "#8FBC8F", // Dark Sea Green
    "#CD853F", // Peruvian Gold

    // --- 3. Pastel/Light Colors (10 Colors) ---
    "#ADD8E6", // Light Blue
    "#F08080", // Light Coral
    "#98FB98", // Pale Green
    "#FFFFE0", // Light Yellow
    "#E6E6FA", // Lavender
    "#DDA0DD", // Plum
    "#AFEEEE", // Pale Turquoise
    
    "#FAEBD7", // Antique White
    

    // --- 4. Deep Jewel Tones (10 NEW Colors) ---
    "#4B0082", // Indigo (Deep Blue/Purple)
    "#800000", // Maroon (Deep Red)
    "#006400", // Dark Green
    "#556B2F", // Dark Olive Green
    "#483D8B", // Dark Slate Blue
    "#8A2BE2", // Blue Violet
    "#6A5ACD", // Slate Blue
    "#B22222", // Firebrick (Deep Rusty Red)
    "#008080", // Teal
    "#2F4F4F", // Dark Slate Gray (for deep backgrounds)

    // --- 5. Monochromatic Grayscale (10 NEW Colors) ---
    "#000000", // Black (Pure)
    "#1C1C1C", // Very Dark Gray (for dark mode text)
    "#363636", // Dark Gray
    "#505050", // Medium Dark Gray
    "#696969", // Dim Gray
    "#A9A9A9", // Dark Gray (Lighter)
    
  ];

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex">
          <button
            className="flex gap-2 bg-purple-600 rounded-lg p-2 m-2 text-white border border-gray-200 hover:border-gray-600"
            size="sm"
            onClick={() => setActiveFormIndex(activeFormIndex - 1)}
          >
            <Home />
          </button>

          <Popover.Root>
            <Popover.Trigger asChild>
              <button
                className="rounded-lg flex gap-2 border border-gray-300 p-2"
                variant="outline"
                size="sm"
              >
                <LayoutGrid /> Theme
              </button>
            </Popover.Trigger>

            <Popover.Portal>
              <Popover.Content
                className="bg-white shadow-md p-4 rounded-lg border border-gray-200 w-48"
                sideOffset={5}
              >
                <div className="grid grid-cols-5 gap-2">
                  {colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        console.log("Selected color:", color);
                        onSelect(color);
                      }}
                      className="w-8 h-8 rounded-full border-2 border-gray-300 hover:scale-110 transition-transform"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <Popover.Close
                  className="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
                  aria-label="Close"
                >
                  ✕
                </Popover.Close>
                <Popover.Arrow className="fill-white" />
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </div>

        <div className="flex gap-2">
          {activeFormIndex > 1 && (
            <button
              className="flex gap-2 bg-gray-200 rounded-lg p-2 m-2 border border-gray-200 hover:border-gray-600"
              size="sm"
              onClick={() => setActiveFormIndex(activeFormIndex - 1)}
            >
              <ArrowLeft className="text-black" /> Previous
            </button>
          )}
          <button
            disabled={!enableNext}
            onClick={() => setActiveFormIndex(activeFormIndex + 1)}
            className={`flex gap-2 rounded-lg p-2 m-2 border text-white transition-all duration-200 
    ${
      enableNext
        ? "bg-purple-500 border-gray-200 hover:bg-purple-600 hover:border-purple-900 cursor-pointer"
        : "bg-purple-400 border-gray-300 cursor-not-allowed opacity-60"
    }`}
          >
            Next <ArrowRight className="text-white" />
          </button>
        </div>
      </div>
      {activeFormIndex == 1 ? (
        <PersonelDetail enabledNext={(v) => setEnableNext(v)} />
      ) : activeFormIndex == 2 ? (
        <Symmery enabledNext={(v) => setEnableNext(v)} />
      ) : activeFormIndex == 3 ? (
        <Experience enableNext={(v) => setEnableNext(v)} />
      ) : activeFormIndex == 4 ? (
        <Education enableNext={(v) => setEnableNext(v)} />
      ) : activeFormIndex == 5 ? (
        <Skill />
      ) : activeFormIndex == 6 ? (
        <Navigate to={"/my-resume/" + resumeId + "/view"} />
      ) : null}
    </div>
  );
}

export default FormSection;
