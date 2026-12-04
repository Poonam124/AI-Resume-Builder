import { Loader2, PlusSquare } from 'lucide-react'
import React from 'react'
import * as Dialog from "@radix-ui/react-dialog";
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { Button, Flex } from "@radix-ui/themes";
import { v4 as uuidv4 } from 'uuid';
import {useUser} from '@clerk/clerk-react';
import Global from "../../service/Global";
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function AddResume() {
    const[openDialog, setOpenDialog] = React.useState(false);
    const[resumeName, setResumeName] = React.useState("");
    const {user}=useUser();
    const [loading, setLoading] = React.useState(false);
    const navigation = useNavigate();

    const onCreateResume = () => {
  setLoading(true);
  const uuid = uuidv4();

  const data = {
    data: {  // ✅ Strapi expects your fields inside "data"
      title: resumeName,
      resumeId: uuid,
      userEmail: user?.primaryEmailAddress?.emailAddress,
      userName: user?.firstName || "Unnamed User"
    }
  };

  Global.CreateResume(data)
    .then((response) => {
      console.log("✅ Resume created successfully:", response.data.data.documentId);
      setLoading(false);
      setOpenDialog(false);
      navigation(`/dashboard/resume/${response.data.data.documentId}/edit`);
    })
    .catch((error) => {
      console.error("❌ Error creating resume:", error.response?.data || error);
      setLoading(false);
    });
};

return (
    <div>
        
         <div>
      <AlertDialog.Root>
        <AlertDialog.Trigger asChild>
          <div
  className="flex flex-col items-center justify-center 
             bg-secondary/40 rounded-2xl border border-dotted border-2
             h-[280px] w-[200px] cursor-pointer 
             hover:bg-secondary/60 hover:shadow-lg transition-all duration-300"
>
  <Plus size={48} className="text-gray-700" />
</div>

        </AlertDialog.Trigger>

        <AlertDialog.Portal>
          {/* Overlay */}
          <AlertDialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Dialog Content */}
          <AlertDialog.Content
            className="fixed top-1/2 left-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg"
          >
            <AlertDialog.Title className="text-lg font-semibold mb-2">
              Create New Resume
            </AlertDialog.Title>

            {/* Input field */}
            <input
              type="text"
              placeholder="Resume Name"
              value={resumeName}
              onChange={(e) => setResumeName(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <AlertDialog.Description className="text-gray-600 mb-4">
              Enter the name for your new resume
            </AlertDialog.Description>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <AlertDialog.Cancel asChild>
                <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300" onClick={() => setOpenDialog(false)}>
                  Cancel
                </button>
              </AlertDialog.Cancel>

              {/* Custom button (NOT inside AlertDialog.Action) */}
              <button
                disabled={!resumeName || loading}
                onClick={onCreateResume}
                className={`px-4 py-2 rounded text-white transition ${
                  resumeName
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                {loading ? <Loader2 className='animate-spin'/> : "Create"}
              </button>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </div>

    </div>
)
}

export default AddResume
