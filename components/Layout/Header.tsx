import Image from "next/image";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';

export default function Header() {
    return (
        <header className="bg-white rounded-[70px] m-4 px-8 py-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
                <Image src="/TestLogo.png" alt="Tech.Care Logo" width={211} height={48} className="h-12 w-auto" />
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-800">
                <a href="#" className="flex items-center gap-2 px-4 py-3 hover:bg-[#01F0D0] hover:text-white rounded-[41px]">
                    <HomeOutlinedIcon />
                    Overview
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-3 bg-[#01F0D0] rounded-[41px]">
                    <GroupOutlinedIcon />
                    Patients
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-3 hover:bg-[#01F0D0] hover:text-white rounded-[41px]">
                    <CalendarTodayOutlinedIcon />
                    Schedule
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-3 hover:bg-[#01F0D0] hover:text-white rounded-[41px]">
                    <ChatBubbleOutlineOutlinedIcon />
                    Message
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-3 hover:bg-[#01F0D0] hover:text-white rounded-[41px]">
                    <CreditCardOutlinedIcon />
                    Transactions
                </a>
            </nav>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 border-r pr-4">
                    <Image src="/doctor.png" alt="Dr. Jose Simmons" width={44} height={44} className="rounded-full" />
                    <div className="hidden lg:block">
                        <p className="text-sm font-bold text-gray-900">Dr. Jose Simmons</p>
                        <p className="text-xs text-gray-500">General Practitioner</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <SettingsOutlinedIcon />
                    <MoreVertIcon />
                </div>
            </div>
        </header>
    );
}
