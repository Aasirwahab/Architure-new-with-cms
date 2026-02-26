import React from 'react';

export interface LogoProps extends React.SVGProps<SVGSVGElement> {
    className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = '', ...props }) => {
    return (
        <svg
            width="32"
            height="32"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            {...props}
        >
            <path d="M6 8H18V14H6V8Z" fill="currentColor" />
            <path d="M22 8H34V14H22V8Z" fill="currentColor" fillOpacity="0.4" />
            <path d="M14 16H18V32H14V16Z" fill="currentColor" />
            <path d="M22 16H26V26H22V16Z" fill="currentColor" fillOpacity="0.4" />
            <path d="M22 28H26V32H22V28Z" fill="currentColor" />
        </svg>
    );
};

export default Logo;
