import { HardHat } from 'lucide-react';

export default function ApplicationLogo(props) {
    return (
        <div {...props} className={`flex items-center justify-center ${props.className || ''}`}>
            <HardHat className="w-full h-full text-blue-900" />
        </div>
    );
}
