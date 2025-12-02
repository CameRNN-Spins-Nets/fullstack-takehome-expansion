import React from 'react';

interface DisplayProps {
    value: any;
}

export const GenericCell: React.FC<DisplayProps> = ({ value }) => {
    if (!Array.isArray(value)) return (
        <div className="p-2">
            {value}
        </div>
    )
}