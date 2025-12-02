import React from 'react';

export function LoadingSpinner() {
    return (
        <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 opacity-0 peer-hover:opacity-100 pointer-events-none peer-hover:pointer-events-auto transition-opacity duration-200">
            <div className="flex items-center bg-white border shadow-lg p-2 w-80 rounded text-sm whitespace-nowrap">
                <div className="h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                <span className="ml-2 text-gray-600">Loading...</span>
            </div>
        </div>
    )
}