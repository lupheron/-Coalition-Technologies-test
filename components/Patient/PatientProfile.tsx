import Image from "next/image";
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import FemaleOutlinedIcon from '@mui/icons-material/FemaleOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';

interface PatientProfileProps {
    patient: any;
}

export default function PatientProfile({ patient }: PatientProfileProps) {
    if (!patient) return null;

    const dob = new Date(patient.date_of_birth).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <div className="bg-white rounded-[16px] shadow-sm p-6 flex flex-col items-center">
            <div className="mb-6">
                <Image
                    src={patient.profile_picture}
                    alt={patient.name}
                    width={200}
                    height={200}
                    unoptimized
                    className="rounded-full w-[200px] h-[200px] object-cover"
                />
            </div>
            <h2 className="text-2xl font-bold text-[#072635] mb-8">{patient.name}</h2>

            <div className="w-full space-y-6">
                <InfoItem
                    icon={<CalendarTodayOutlinedIcon />}
                    label="Date Of Birth"
                    value={dob}
                />
                <InfoItem
                    icon={<FemaleOutlinedIcon />}
                    label="Gender"
                    value={patient.gender}
                />
                <InfoItem
                    icon={<PhoneOutlinedIcon />}
                    label="Contact Info."
                    value={patient.phone_number}
                />
                <InfoItem
                    icon={<PhoneOutlinedIcon />}
                    label="Emergency Contacts"
                    value={patient.emergency_contact}
                />
                <InfoItem
                    icon={<VerifiedUserOutlinedIcon />}
                    label="Insurance Provider"
                    value={patient.insurance_type}
                />
            </div>

            <button className="mt-10 bg-[#01F0D0] text-[#072635] font-bold py-3 px-8 rounded-[41px] hover:bg-[#01d4b8] transition-colors">
                Show All Information
            </button>
        </div>
    );
}

function InfoItem({ icon, label, value }: any) {
    return (
        <div className="flex items-center gap-4">
            <div className="w-[42px] h-[42px] bg-[#F6F7F8] rounded-full flex items-center justify-center flex-shrink-0 text-[#072635]">
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-[#072635]">{label}</p>
                <p className="text-sm font-bold text-[#072635]">{value}</p>
            </div>
        </div>
    )
}

