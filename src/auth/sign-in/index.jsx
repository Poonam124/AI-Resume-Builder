import React from 'react'
import {SignIn} from '@clerk/clerk-react';

function SignInPage() {
return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="w-full max-w-md  p-8">
            <div className="space-y-4">
                <SignIn />
            </div>
        </div>
    </div>
)
}

export default SignInPage
