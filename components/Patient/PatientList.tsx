import Image from "next/image";
import SearchIcon from '@mui/icons-material/Search';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

interface Patient {
    name: string;
    gender: string;
    age: number;
    profile_picture: string;
}

interface PatientListProps {
    patients: Patient[];
    currentPatient: string;
    onSelectPatient: (name: string) => void;
}

export default function PatientList({ patients, currentPatient, onSelectPatient }: PatientListProps) {
    return (
        <aside className="w-full lg:w-1/4 bg-white rounded-[16px] shadow-sm flex flex-col h-[calc(100vh-120px)] overflow-hidden">
            <div className="p-5 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#072635]">Patients</h2>
                <SearchIcon />
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {patients.map((patient, index) => {
                    const isActive = patient.name === currentPatient;
                    return (
                        <div
                            key={index}
                            onClick={() => onSelectPatient(patient.name)}
                            className={`flex items-center justify-between p-4 cursor-pointer hover:bg-[#D8FCF7] ${isActive ? "bg-[#D8FCF7]" : ""}`}
                        >
                            <div className="flex items-center gap-3">
                                <Image
                                    src={patient.profile_picture}
                                    alt={patient.name}
                                    width={48}
                                    height={48}
                                    unoptimized
                                    className="rounded-full object-cover w-12 h-12"
                                />
                                <div>
                                    <p className="text-sm font-bold text-[#072635]">{patient.name}</p>
                                    <p className="text-sm text-[#707070]">{patient.gender}, {patient.age}</p>
                                </div>
                            </div>
                            <MoreHorizIcon />
                        </div>
                    );
                })}
            </div>
        </aside>
    );
}

