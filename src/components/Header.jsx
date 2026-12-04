import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { UserButton } from '@clerk/clerk-react'
import { Menu, X, FileText, Home, LayoutDashboard, Sparkles } from 'lucide-react'
import logo from '../assets/logo.png';

function Header() {
    const { user, isSignedIn } = useUser()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition">
                        <img 
                            src={logo} 
                            alt="Logo" 
                            width={150} 
                            height={70}
                            className="object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {isSignedIn && (
                            <>
                                <Link 
                                    to="/" 
                                    className="text-gray-600 hover:text-gray-900 transition flex items-center space-x-2"
                                >
                                    <Home className="w-4 h-4" />
                                    <span>Home</span>
                                </Link>
                                <Link 
                                    to="/dashboard" 
                                    className="text-gray-600 hover:text-gray-900 transition flex items-center space-x-2"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>Dashboard</span>
                                </Link>
                            </>
                        )}
                    </nav>

                    {/* Desktop CTA & User Button */}
                    <div className="hidden md:flex items-center gap-4">
                        {isSignedIn ? (
                            <>
                                <Link to="/dashboard">
                                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all flex items-center space-x-2">
                                        <Sparkles className="w-4 h-4" />
                                        <span>Create Resume</span>
                                    </button>
                                </Link>
                                <UserButton 
                                    appearance={{
                                        elements: {
                                            avatarBox: "w-10 h-10"
                                        }
                                    }}
                                />
                            </>
                        ) : (
                            <Link to="/auth/sign-in">
                                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all">
                                    Get Started
                                </button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-100 py-4 space-y-4">
                        {isSignedIn && (
                            <>
                                <Link 
                                    to="/" 
                                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <Home className="w-4 h-4" />
                                    <span>Home</span>
                                </Link>
                                <Link 
                                    to="/dashboard" 
                                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>Dashboard</span>
                                </Link>
                            </>
                        )}
                        
                        <div className="flex items-center justify-between pt-2">
                            {isSignedIn ? (
                                <>
                                    <Link to="/dashboard" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                                        <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2">
                                            <Sparkles className="w-4 h-4" />
                                            <span>Create Resume</span>
                                        </button>
                                    </Link>
                                    <div className="ml-4">
                                        <UserButton 
                                            appearance={{
                                                elements: {
                                                    avatarBox: "w-10 h-10"
                                                }
                                            }}
                                        />
                                    </div>
                                </>
                            ) : (
                                <Link to="/auth/sign-in" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                                    <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg transition-all">
                                        Get Started
                                    </button>
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header