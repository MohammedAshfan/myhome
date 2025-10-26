import React, { useState, useEffect } from 'react';

// --- MOCK DATA FOR COMPONENTS ---

const propertyData = [
    { id: 1, title: "Luxury 3BHK Villa", location: "Gachibowli, Hyderabad", price: "₹ 3.5 Cr", imageUrl: "https://placehold.co/300x200/14b8a6/ffffff?text=Modern+Villa", icon: 'home' },
    { id: 2, title: "Premium Sky Apartment", location: "Jubilee Hills, Hyderabad", price: "₹ 58,000 / month", imageUrl: "https://placehold.co/300x200/06b6d4/ffffff?text=Premium+Apartment", icon: 'building' },
    { id: 3, title: "Coastal View Duplex", location: "Kokapet, Hyderabad", price: "₹ 2.1 Cr", imageUrl: "https://placehold.co/300x200/5eead4/000000?text=Coastal+House", icon: 'tent' },
    { id: 4, title: "Commercial Office Space", location: "Kondapur, Hyderabad", price: "₹ 98,000 / month", imageUrl: "https://placehold.co/300x200/2dd4bf/000000?text=Commercial+Space", icon: 'briefcase' },
    { id: 5, title: "Compact Studio Flat", location: "Hitech City, Hyderabad", price: "₹ 18,000 / month", imageUrl: "https://placehold.co/300x200/94a3b8/ffffff?text=Compact+Studio", icon: 'compass' },
];

// New mock properties associated with agents
const agentPropertiesData = [
    { id: 101, title: "Lakeview Condo", location: "Hitech City", price: "₹ 85 L", imageUrl: "https://placehold.co/100x70/10b981/ffffff?text=C1" },
    { id: 102, title: "Spacious Duplex", location: "Gachibowli", price: "₹ 1.8 Cr", imageUrl: "https://placehold.co/100x70/06b6d4/ffffff?text=D2" },
    { id: 103, title: "Commercial Plot", location: "Kondapur", price: "₹ 5 Cr", imageUrl: "https://placehold.co/100x70/f59e0b/ffffff?text=P3" },
    { id: 104, title: "Studio Apartment", location: "Jubilee Hills", price: "₹ 60 L", imageUrl: "https://placehold.co/100x70/6366f1/ffffff?text=A4" },
    { id: 105, title: "Luxury Penthouse", location: "Banjara Hills", price: "₹ 7 Cr", imageUrl: "https://placehold.co/100x70/ef4444/ffffff?text=PH" },
    { id: 106, title: "Townhouse", location: "Kukatpally", price: "₹ 90 L", imageUrl: "https://placehold.co/100x70/3b82f6/ffffff?text=T6" },
];

const agencyData = [
    { id: 1, name: "Prestige Realty", properties: 120, logoText: "PR", bgColor: "bg-red-500", responseTime: "2 hours", openProperties: [agentPropertiesData[0], agentPropertiesData[1], agentPropertiesData[4], agentPropertiesData[3]] },
    { id: 2, name: "Blue Sky Homes", properties: 85, logoText: "BSH", bgColor: "bg-blue-600", responseTime: "30 mins", openProperties: [agentPropertiesData[2], agentPropertiesData[3], agentPropertiesData[5], agentPropertiesData[0], agentPropertiesData[4]] },
    { id: 3, name: "Capital Estates", properties: 210, logoText: "CE", bgColor: "bg-purple-600", responseTime: "1 hour", openProperties: [agentPropertiesData[0], agentPropertiesData[5], agentPropertiesData[3], agentPropertiesData[2], agentPropertiesData[1]] },
    { id: 4, name: "Global Property", properties: 55, logoText: "GP", bgColor: "bg-orange-500", responseTime: "5 hours", openProperties: [agentPropertiesData[1], agentPropertiesData[4], agentPropertiesData[5]] },
    { id: 5, name: "The Property Hub", properties: 150, logoText: "TPH", bgColor: "bg-green-500", responseTime: "45 mins", openProperties: [agentPropertiesData[0], agentPropertiesData[3]] },
];


// --- REUSABLE COMPONENTS ---

// Helper function to render a placeholder icon (for single-file React environment)
const Icon = ({ name, className = "w-5 h-5" }) => {
    let path;
    switch (name) {
        case 'map-pin-2':
            // Simple map pin path
            path = "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z";
            break;
        case 'check':
            path = "M5 13l4 4L19 7";
            break;
        case 'rocket':
            path = "M12 19l9 2-9-18-9 18 9-2zm0 0v-8";
            break;
        case 'user':
            path = "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z";
            break;
        case 'briefcase':
            path = "M21 13h-6a2 2 0 00-2 2v6h6a2 2 0 002-2v-4a2 2 0 00-2-2zM9 13H3a2 2 0 00-2 2v6h6a2 2 0 002-2v-4a2 2 0 00-2-2z";
            break;
        case 'search':
            path = "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z";
            break;
        default: // Default to a generic search/arrow icon
            path = "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4";
            break;
    }

    return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={path} />
        </svg>
    );
};

const PropertyCard = ({ property }) => (
    <div className="flex-shrink-0 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer border border-gray-100 dark:border-gray-700">
        <div>
            <img 
                src={property.imageUrl} 
                alt={property.title} 
                className="w-full h-40 object-cover" 
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/300x200/99f6e4/000000?text=Image+Missing'; }}
            />
        </div>
        <div className="p-4">
            <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100 truncate">{property.title}</h4>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1 mb-3">
                <Icon name="map-pin" className="w-4 h-4 mr-1 text-teal-500" />
                <span>{property.location}</span>
            </div>
            <div className="flex justify-between items-center mt-3">
                <span className="text-xl font-extrabold text-teal-600 dark:text-teal-400">{property.price}</span>
                <button className="px-3 py-1 text-sm bg-teal-50 text-teal-600 rounded-full font-semibold hover:bg-teal-100 dark:bg-teal-900/30 dark:text-teal-400 transition">
                    Details
                </button>
            </div>
        </div>
    </div>
);

const AgencyCard = ({ agency, onProfileView }) => (
    <div className="flex-shrink-0 w-48 bg-white dark:bg-gray-800 rounded-xl p-5 text-center shadow-lg transition duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer border border-gray-100 dark:border-gray-700">
        <div className="flex justify-center mb-3">
            <div className={`w-16 h-16 ${agency.bgColor} text-white rounded-full flex items-center justify-center text-xl font-extrabold shadow-md`}>
                {agency.logoText}
            </div>
        </div>
        <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-1 truncate">{agency.name}</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400">{agency.properties} Properties</p>
        <button 
            onClick={() => onProfileView(agency)} 
            className="mt-4 w-full py-2 text-xs font-bold text-teal-600 border border-teal-600 rounded-full hover:bg-teal-600 hover:text-white transition dark:text-teal-400 dark:border-teal-400 dark:hover:bg-teal-400 dark:hover:text-gray-800"
        >
            View Profile
        </button>
    </div>
);

// Location Selector Component
const LocationSelector = ({ city, isLoading, onCityChange }) => (
    <div className="flex items-center">
        <Icon name="map-pin-2" className="w-7 h-7 text-white mr-3" />
        <div>
            {isLoading ? (
                <p className="text-md font-light text-white opacity-80 animate-pulse">Detecting Location...</p>
            ) : (
                <p className="text-sm font-light text-white opacity-80">Your Current Location:</p>
            )}
            <h2 className="text-3xl font-bold mt-0.5 leading-tight flex items-center">
                {city}
                <button 
                    onClick={onCityChange} 
                    className="ml-3 text-sm font-semibold px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 transition text-white border border-white/40"
                    disabled={isLoading}
                >
                    Change City
                </button>
            </h2>
        </div>
    </div>
);

// --- MODAL COMPONENTS (Unchanged, included for single-file mandate) ---

const AuthModal = ({ isOpen, onClose, role, mode }) => {
    if (!isOpen) return null;

    const isAgent = role === 'agent';
    const isSignup = mode === 'signup';
    const primaryColor = isAgent ? 'cyan' : 'teal';

    // Text and content based on mode (Sign In or Sign Up) and role
    const { title, description, buttonText, promoTitle, actionLinkText, alternativeActionText } = (() => {
        if (isSignup) {
            return {
                title: isAgent ? 'Launch Your Agent Journey' : 'Launch Your Home Journey',
                description: isAgent ? 'Register to list properties and manage client interactions.' : 'Provide your details to access your personalized property dashboard.',
                buttonText: 'Create Account',
                promoTitle: isAgent ? 'Revolutionize Your Listings' : 'Find Your Perfect Property',
                actionLinkText: 'Sign In',
                alternativeActionText: 'Already have an account?',
            };
        } else { // Sign In mode
            return {
                title: isAgent ? 'Welcome Back, Agent' : 'Welcome Back',
                description: isAgent ? 'Manage your listings and connect with clients.' : 'Sign in to access your dashboard and saved properties.',
                buttonText: 'Sign In',
                promoTitle: isAgent ? 'Manage Your Portfolio' : 'Ready to Continue Your Search?',
                actionLinkText: 'Sign Up',
                alternativeActionText: 'Don\'t have an account?',
            };
        }
    })();

    const promoContent = isAgent ? (
        <ul className="space-y-3 text-sm">
            <li className="flex items-start">
                <Icon name="check" className="w-5 h-5 text-teal-300 flex-shrink-0 mr-2 mt-0.5" /> 
                Streamline operations and manage leads with our intuitive dashboard.
            </li>
            <li className="flex items-start">
                <Icon name="check" className="w-5 h-5 text-teal-300 flex-shrink-0 mr-2 mt-0.5" /> 
                Boost productivity with integrated client communication tools.
            </li>
            <li className="flex items-start">
                <Icon name="check" className="w-5 h-5 text-teal-300 flex-shrink-0 mr-2 mt-0.5" /> 
                Access exclusive market analytics and reports.
            </li>
        </ul>
    ) : (
        <ul className="space-y-3 text-sm">
            <li className="flex items-start">
                <Icon name="check" className="w-5 h-5 text-teal-300 flex-shrink-0 mr-2 mt-0.5" /> 
                Save your favorite properties and compare them side-by-side.
            </li>
            <li className="flex items-start">
                <Icon name="check" className="w-5 h-5 text-teal-300 flex-shrink-0 mr-2 mt-0.5" /> 
                Get personalized recommendations based on your search history.
            </li>
            <li className="flex items-start">
                <Icon name="check" className="w-5 h-5 text-teal-300 flex-shrink-0 mr-2 mt-0.5" /> 
                Instantly connect with verified agents for viewings.
            </li>
        </ul>
    );
    
    // Determine the form submission handler
    const handleSubmit = (e) => {
        e.preventDefault(); 
        const action = isSignup ? 'Signup' : 'Login';
        console.log(`${role} ${action} attempted`); 
        alert(`${action} functionality pending.`); 
        onClose();
    };

    const handleActionLink = () => {
        onClose(); 
        // Note: In a real app, this would toggle the 'mode' state, 
        // but since state is managed in App, we mock the transition.
        isSignup ? alert('TODO: Open Sign In Screen') : alert('TODO: Open Sign Up Screen');
    };

    const formFields = isSignup ? (
        <>
            <div className="mb-4">
                <input type="text" placeholder="Full Name" className={`w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-${primaryColor}-500 focus:border-${primaryColor}-500 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100`} required />
            </div>
            <div className="mb-4">
                <input type="email" placeholder="Email Address" className={`w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-${primaryColor}-500 focus:border-${primaryColor}-500 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100`} required />
            </div>
            <div className="mb-4">
                <input type="password" placeholder="Password (min 8 characters)" className={`w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-${primaryColor}-500 focus:border-${primaryColor}-500 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100`} required />
            </div>
            <div className="flex items-center mb-6">
                <input type="checkbox" id="terms" className={`form-checkbox h-4 w-4 text-${primaryColor}-600 rounded border-gray-300 focus:ring-${primaryColor}-500`} required />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-600 dark:text-gray-400">
                    I agree to the <a href="#" className={`text-${primaryColor}-600 font-medium hover:underline`}>terms & privacy policy</a>
                </label>
            </div>
        </>
    ) : (
        <>
            <div className="mb-4">
                <input type="email" placeholder="Email Address" className={`w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-${primaryColor}-500 focus:border-${primaryColor}-500 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100`} required />
            </div>
            <div className="mb-4">
                <input type="password" placeholder="Password" className={`w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-${primaryColor}-500 focus:border-${primaryColor}-500 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100`} required />
            </div>
            <p className="text-right text-sm mb-6">
                <a href="#" className={`text-${primaryColor}-600 font-medium hover:underline`}>Forgot Password?</a>
            </p>
        </>
    );


    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop" 
            onClick={onClose}
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
        >
            <div 
                className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex transition-all duration-300 transform scale-100 opacity-100"
                onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
            >
                {/* Left Panel: Form */}
                <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
                    <div className="flex justify-between items-start mb-6">
                         <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isAgent ? 'bg-cyan-500' : 'bg-teal-500'} text-white mr-3 flex-shrink-0`}>
                            <Icon name="rocket" className="w-4 h-4" />
                        </div>
                        {/* THE "X" CLOSE BUTTON */}
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400 transition ml-auto">
                            <Icon name="x" className="w-6 h-6" />
                        </button>
                    </div>

                    <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">{title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{description}</p>
                    
                    {/* Social Sign Up/Sign In */}
                    <div className="flex space-x-3 mb-6">
                        <button className="flex-1 py-2 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition flex items-center justify-center text-sm font-medium">
                            {/* Simple Google Icon Placeholder */}
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.82 14.82c-.11-.01-.22-.01-.33-.02a5.9 5.9 0 0 1-5.1-5.83c0-3.23 2.62-5.85 5.85-5.85 1.54 0 2.92.59 3.98 1.55l-1.35 1.35c-.75-.72-1.74-1.16-2.63-1.16-2.17 0-3.95 1.78-3.95 3.95s1.78 3.95 3.95 3.95c1.1 0 2.08-.45 2.83-1.22l1.3 1.3c-1.16 1.15-2.75 1.83-4.48 1.83z" fill="#4285F4"/></svg>
                            Google
                        </button>
                        <button className="flex-1 py-2 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition flex items-center justify-center text-sm font-medium">
                            {/* Simple Apple Icon Placeholder (Use a generic icon for simplicity) */}
                            <Icon name="apple" className="w-5 h-5 mr-2 text-gray-700 dark:text-gray-200" />
                            Apple
                        </button>
                    </div>

                    <div className="text-center text-gray-400 dark:text-gray-500 text-xs mb-6">
                        OR
                    </div>

                    <form onSubmit={handleSubmit}>
                        {formFields}
                        <button 
                            type="submit" 
                            className={`w-full py-3 rounded-xl font-bold text-white bg-${primaryColor}-500 hover:bg-${primaryColor}-600 transition duration-200 shadow-md shadow-${primaryColor}-500/50`}
                        >
                            {buttonText}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                        {alternativeActionText} <a href="#" className={`text-${primaryColor}-600 font-semibold hover:text-${primaryColor}-700`} onClick={handleActionLink}>{actionLinkText}</a>
                    </p>
                </div>

                {/* Right Panel: Promotional Content */}
                <div className="hidden md:block md:w-1/2 p-8 rounded-tr-xl rounded-br-xl text-white" 
                    style={{ background: isAgent ? 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)' : 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                >
                    <div className="flex flex-col h-full justify-between">
                        <h4 className="text-3xl font-extrabold mb-4">{promoTitle}</h4>
                        <p className="text-lg font-light mb-6">
                            Streamline your operations and boost productivity with our intuitive platform.
                        </p>
                        
                        {promoContent}

                        <div className="mt-8 pt-4 border-t border-white/30 flex items-center justify-between">
                            <p className="text-xs opacity-80">&copy; 2025 Your Home Hub</p>
                            <div className="flex space-x-3">
                                {/* Simple Icon Placeholders */}
                                <Icon name="globe" className="w-5 h-5 opacity-80 hover:opacity-100 cursor-pointer" />
                                <Icon name="settings" className="w-5 h-5 opacity-80 hover:opacity-100 cursor-pointer" />
                                <Icon name="message" className="w-5 h-5 opacity-80 hover:opacity-100 cursor-pointer" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AgentProfileModal = ({ isOpen, onClose, agent, openCustomerLogin }) => {
    if (!isOpen || !agent) return null;

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop" 
            onClick={onClose}
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
        >
            <div 
                className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] p-6 transition-all duration-300 transform scale-100 opacity-100 flex flex-col md:flex-row"
                onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
            >
                {/* Agent Info and Stats (Left/Top Section) */}
                <div className="flex-1 md:w-2/5 p-4 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center">
                            <div className={`w-16 h-16 ${agent.bgColor} text-white rounded-full flex items-center justify-center text-2xl font-extrabold shadow-md mr-4`}>
                                {agent.logoText}
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-100">{agent.name}</h3>
                                <p className="text-sm text-teal-600 dark:text-teal-400 font-medium mt-1">Certified Real Estate Agency</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400 transition">
                            <Icon name="x" className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="p-4 bg-teal-50 dark:bg-teal-900/30 rounded-xl shadow-inner">
                            <p className="text-4xl font-extrabold text-teal-600 dark:text-teal-400">{agent.properties}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Properties Listed</p>
                        </div>
                        <div className="p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-xl shadow-inner">
                            <p className="text-4xl font-extrabold text-cyan-600 dark:text-cyan-400">{agent.responseTime.split(' ')[0]}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Quick Response ({agent.responseTime})</p>
                        </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 mb-6 text-sm">
                        {agent.name} is dedicated to finding the perfect match for every client. With **{agent.properties}** active listings, their team is ready to assist you in your next real estate endeavor.
                    </p>

                    {/* Connect Button (Opens Customer Login) */}
                    <button 
                        onClick={openCustomerLogin}
                        className="w-full py-3 rounded-xl font-bold text-white bg-teal-500 hover:bg-teal-600 transition duration-200 shadow-lg"
                    >
                        <Icon name="link" className="w-5 h-5 inline-block mr-2" /> Connect with {agent.logoText}
                    </button>
                </div>

                {/* Agent Properties List (Right/Bottom Section) */}
                <div className="flex-1 md:w-3/5 p-4 overflow-hidden flex flex-col">
                    <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">Open Properties ({agent.openProperties.length})</h4>
                    
                    {/* Scrollable Property List */}
                    <div className="space-y-4 overflow-y-auto pr-2 scroll-container">
                        {agent.openProperties.map((property, index) => (
                            <div key={index} className="flex items-center bg-gray-50 dark:bg-gray-700 p-3 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer">
                                <img 
                                    src={property.imageUrl} 
                                    alt={property.title} 
                                    className="w-20 h-14 object-cover rounded-lg mr-4 flex-shrink-0"
                                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x70/ccc/000?text=P'; }}
                                />
                                <div className="flex-grow min-w-0">
                                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">{property.title}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{property.location}</p>
                                </div>
                                <span className="text-md font-bold text-teal-600 dark:text-teal-400 ml-4 flex-shrink-0">
                                    {property.price}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- MAIN APPLICATION COMPONENT ---

const App = () => {
    // Location State
    const [currentCity, setCurrentCity] = useState('Fetching Location...');
    const [isLocationLoading, setIsLocationLoading] = useState(true);

    // State for Search Tabs
    const [activeTab, setActiveTab] = useState('buy');

    // State for Auth Modals (Unified)
    const [authModalState, setAuthModalState] = useState({
        isOpen: false,
        mode: 'signin', // 'signin' or 'signup'
        role: 'customer' // 'customer' or 'agent'
    });
    
    // State for Agent Profile Modal
    const [isProfileModalOpen, setProfileModalOpen] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState(null);

    // State for Nav Dropdowns
    const [isSignInDropdownOpen, setSignInDropdownOpen] = useState(false);
    const [isJoinNowDropdownOpen, setJoinNowDropdownOpen] = useState(false); 

    // --- EFFECTS ---
    
    // Mock Geolocation Hook
    useEffect(() => {
        // This simulates checking device location and falling back to a default
        const mockGeolocation = () => {
            setIsLocationLoading(true);
            
            // In a real app, this is where you'd call navigator.geolocation.getCurrentPosition
            // and use a Geocoding service to turn coords into a city name.
            
            setTimeout(() => {
                // Defaulting to the requested city (Hyderabad) after a delay
                setCurrentCity('Hyderabad, India');
                setIsLocationLoading(false);
            }, 1500); // Simulate network/permission latency
        };
        mockGeolocation();
    }, []);


    // --- HANDLERS ---

    const handleLocationChange = () => {
        // In a real application, you would open a sophisticated modal/picker here.
        // For demonstration, we use prompt().
        const newCity = window.prompt("Enter a new city (e.g., 'Bengaluru' or 'Mumbai'):");
        if (newCity) {
            const sanitizedCity = newCity.trim().charAt(0).toUpperCase() + newCity.trim().slice(1).toLowerCase();
            
            setIsLocationLoading(true);
            // Simulate API call to fetch data for new city
            setTimeout(() => {
                if (sanitizedCity.includes('Hyderabad')) {
                    setCurrentCity('Hyderabad, India');
                } else if (sanitizedCity.length > 0) {
                    // Mocking a successful change for any other city
                    setCurrentCity(`${sanitizedCity}, India (Filtered)`);
                }
                setIsLocationLoading(false);
            }, 500);
            
        }
    };
    
    // Dynamic Tailwind class generation for tabs
    const getTabClasses = (tabName) => {
        const baseClasses = "tab-button flex-1 py-2 text-sm rounded-lg transition duration-200";
        if (activeTab === tabName) {
            return `${baseClasses} font-semibold bg-white shadow text-teal-600 dark:bg-gray-800 dark:text-teal-400`;
        }
        return `${baseClasses} font-medium text-gray-500 hover:text-teal-600 dark:text-gray-400 dark:hover:text-teal-400`;
    };

    // Handler to open the Agent Profile
    const openAgentProfile = (agent) => {
        setSelectedAgent(agent);
        setProfileModalOpen(true);
    };

    // Handler for the "Connect" button inside the profile modal
    const handleConnectClick = () => {
        setProfileModalOpen(false); // Close profile modal
        setAuthModalState({ isOpen: true, mode: 'signin', role: 'customer' }); // Open customer sign in modal
    };
    
    // Handler for Sign In role selection in dropdown
    const handleRoleSignIn = (role) => {
        setSignInDropdownOpen(false); // Close dropdown
        setAuthModalState({ isOpen: true, mode: 'signin', role });
    };

    // Handler for Join Now role selection in dropdown (New)
    const handleRoleSignup = (role) => {
        setJoinNowDropdownOpen(false); // Close dropdown
        setAuthModalState({ isOpen: true, mode: 'signup', role });
    };
    
    const handleCloseAuthModal = () => {
        setAuthModalState({ ...authModalState, isOpen: false });
    };


    return (
        <div id="app" className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            
            {/* Header Section */}
            <div className="header-bg p-6 pb-20 shadow-xl" style={{ 
                background: 'linear-gradient(135deg, #14B8A6 0%, #06B6D4 100%)', 
                borderBottomLeftRadius: '40px', 
                borderBottomRightRadius: '40px' 
            }}>
                <div className="max-w-7xl mx-auto">
                    {/* Nav Bar */}
                    <header className="flex justify-between items-center text-white mb-8">
                        <h1 className="text-2xl font-extrabold tracking-tight">Your Home Hub</h1>
                        
                        {/* Sign In and Join Now Buttons - Updated with Dropdowns */}
                        <div className="relative flex space-x-2 items-center">
                            
                            {/* Sign In Dropdown Trigger Button */}
                            <button 
                                onClick={() => { setSignInDropdownOpen(!isSignInDropdownOpen); setJoinNowDropdownOpen(false); }} // Close other dropdown
                                className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-semibold rounded-full bg-white text-teal-600 hover:bg-gray-100 transition duration-200 shadow-md flex items-center"
                            >
                                Sign In
                                <svg className={`w-4 h-4 ml-1 transition-transform ${isSignInDropdownOpen ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </button>

                            {/* Join Now Dropdown Trigger Button (New) */}
                            <div className="relative hidden sm:block">
                                <button 
                                    onClick={() => { setJoinNowDropdownOpen(!isJoinNowDropdownOpen); setSignInDropdownOpen(false); }} // Close other dropdown
                                    className="px-4 py-2 text-sm font-semibold rounded-full bg-teal-500/30 border border-white hover:bg-teal-500/50 transition duration-200 shadow-md flex items-center"
                                >
                                    Join Now
                                    <svg className={`w-4 h-4 ml-1 transition-transform ${isJoinNowDropdownOpen ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </button>

                                {/* Join Now Dropdown Menu */}
                                {isJoinNowDropdownOpen && (
                                    <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden z-20 transition-all duration-200 transform origin-top-right border border-gray-100 dark:border-gray-700">
                                        <button 
                                            onClick={() => handleRoleSignup('customer')}
                                            className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-teal-50 dark:hover:bg-gray-700 flex items-center transition"
                                        >
                                            <Icon name="user" className="w-4 h-4 mr-2 text-teal-500" /> As Customer
                                        </button>
                                        <button 
                                            onClick={() => handleRoleSignup('agent')}
                                            className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-teal-50 dark:hover:bg-gray-700 flex items-center transition"
                                        >
                                            <Icon name="briefcase" className="w-4 h-4 mr-2 text-cyan-500" /> As Agent
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Sign In Dropdown Menu */}
                            {isSignInDropdownOpen && (
                                <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden z-20 transition-all duration-200 transform origin-top-right border border-gray-100 dark:border-gray-700">
                                    <button 
                                        onClick={() => handleRoleSignIn('customer')}
                                        className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-teal-50 dark:hover:bg-gray-700 flex items-center transition"
                                    >
                                        <Icon name="user" className="w-4 h-4 mr-2 text-teal-500" /> As Customer
                                    </button>
                                    <button 
                                        onClick={() => handleRoleSignIn('agent')}
                                        className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-teal-50 dark:hover:bg-gray-700 flex items-center transition"
                                    >
                                        <Icon name="briefcase" className="w-4 h-4 mr-2 text-cyan-500" /> As Agent
                                    </button>
                                </div>
                            )}

                            {/* Dropdown Outside Click Handler - Simple approach */}
                            {(isSignInDropdownOpen || isJoinNowDropdownOpen) && (
                                <div 
                                    className="fixed inset-0 z-10" 
                                    onClick={() => { setSignInDropdownOpen(false); setJoinNowDropdownOpen(false); }}
                                ></div>
                            )}
                        </div>
                    </header>

                    {/* Location Selector Component */}
                    <LocationSelector 
                        city={currentCity}
                        isLoading={isLocationLoading}
                        onCityChange={handleLocationChange}
                    />
                </div>
            </div>

            {/* Main Content Area - Overlaps Header Background */}
            <main className="relative z-10 max-w-7xl mx-auto px-4 -mt-16">

                {/* Search Bar Component */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 md:p-6 mb-10 border border-gray-100 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">What are you looking for?</h3>
                    
                    {/* Tabs (Buy/Rent/Agent) */}
                    <div id="searchTabs" className="flex p-1 bg-gray-100 dark:bg-gray-700 rounded-lg mb-6">
                        <button data-tab="buy" className={getTabClasses('buy')} onClick={() => setActiveTab('buy')}>BUY</button>
                        <button data-tab="rent" className={getTabClasses('rent')} onClick={() => setActiveTab('rent')}>RENT</button>
                        <button data-tab="agent" className={getTabClasses('agent')} onClick={() => setActiveTab('agent')}>AGENT</button>
                    </div>

                    {/* Search Inputs (Placeholder based on activeTab state) */}
                    <div className="space-y-4">
                        <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg p-3 bg-white dark:bg-gray-700">
                            <Icon name="map-pin" className="w-5 h-5 text-gray-400 dark:text-gray-500 mr-3" />
                            <input 
                                type="text" 
                                placeholder={activeTab === 'agent' ? "Search Agent Name or Agency" : "Enter Locality (e.g., Gachibowli)"} 
                                className="flex-1 bg-transparent focus:outline-none text-gray-700 dark:text-gray-200 placeholder-gray-400" 
                            />
                        </div>
                        {activeTab !== 'agent' && (
                            <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg p-3 bg-white dark:bg-gray-700">
                                <Icon name="home" className="w-5 h-5 text-gray-400 dark:text-gray-500 mr-3" />
                                <select className="flex-1 bg-transparent focus:outline-none text-gray-700 dark:text-gray-200 appearance-none cursor-pointer">
                                    <option value="">Property Type (e.g., Apartment, Villa)</option>
                                    <option value="apartment">Apartment</option>
                                    <option value="villa">Villa</option>
                                    <option value="plot">Land/Plot</option>
                                    <option value="commercial">Commercial</option>
                                </select>
                            </div>
                        )}
                    </div>

                    {/* Search Button */}
                    <button className="w-full mt-6 py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-teal-500 to-cyan-600 shadow-lg shadow-teal-500/50 hover:from-teal-600 hover:to-cyan-700 transition duration-200" disabled={isLocationLoading}>
                        <Icon name="search" className="w-5 h-5 inline-block mr-2" /> Find My {activeTab === 'agent' ? 'Agent' : 'Property'}
                    </button>

                </div>

                {/* Section: Top Pick Properties (Slider) - Conceptually filtered by currentCity */}
                <section className="mb-12">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">🔥 Top Pick Properties in {currentCity.split(',')[0]}</h2>
                        <button 
                            onClick={() => setAuthModalState({ isOpen: true, mode: 'signin', role: 'customer' })} 
                            className="text-sm font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 transition"
                        >
                            View All
                        </button>
                    </div>

                    <div className="flex overflow-x-auto space-x-4 scroll-container pb-4">
                        {propertyData.map(property => (
                            <PropertyCard key={property.id} property={property} />
                        ))}
                    </div>
                </section>

                {/* Section: Featured Agencies (Slider) - Conceptually filtered by currentCity */}
                <section className="mb-12">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">🤝 Featured Agencies in {currentCity.split(',')[0]}</h2>
                        <button 
                            onClick={() => setAuthModalState({ isOpen: true, mode: 'signin', role: 'agent' })} 
                            className="text-sm font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 transition"
                        >
                            See All
                        </button>
                    </div>

                    <div className="flex overflow-x-auto space-x-4 scroll-container pb-4">
                        {agencyData.map(agency => (
                            <AgencyCard 
                                key={agency.id} 
                                agency={agency} 
                                onProfileView={openAgentProfile} // Pass the handler
                            />
                        ))}
                    </div>
                </section>

                {/* Call to Action Banner */}
                <section className="mb-12">
                    <div className="bg-gradient-to-r from-teal-500 to-cyan-600 p-8 rounded-2xl shadow-xl">
                        <div className="flex flex-col md:flex-row items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-2">Are you an Agent or Owner?</h2>
                                <p className="text-teal-50 text-lg">List your property with us and connect with verified buyers.</p>
                            </div>
                            <button 
                                onClick={() => setAuthModalState({ isOpen: true, mode: 'signup', role: 'agent' })} // Opens Agent Sign Up
                                className="mt-4 md:mt-0 px-6 py-3 bg-white text-teal-600 font-bold rounded-xl shadow-lg hover:bg-gray-100 transition duration-200 whitespace-nowrap"
                            >
                                Register Now
                            </button>
                        </div>
                    </div>
                </section>


            </main>
            
            {/* Footer */}
            <footer className="text-center text-gray-400 text-sm p-4 mt-8 dark:bg-gray-900">
                &copy; 2025 Your Home Hub. All rights reserved.
            </footer>

            {/* Modals */}
            {/* Unified Auth Modal for Sign In and Sign Up */}
            <AuthModal 
                isOpen={authModalState.isOpen} 
                onClose={handleCloseAuthModal} 
                role={authModalState.role}
                mode={authModalState.mode}
            />

            {/* Agent Profile Modal */}
            <AgentProfileModal
                isOpen={isProfileModalOpen}
                onClose={() => setProfileModalOpen(false)}
                agent={selectedAgent}
                openCustomerLogin={handleConnectClick}
            />
        </div>
    );
};

export default App;
