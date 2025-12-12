"use client";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
import AirIcon from '@mui/icons-material/Air'; // Respiratory

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

interface DiagnosisHistoryProps {
    history: any[];
}

export default function DiagnosisHistory({ history }: DiagnosisHistoryProps) {
    if (!history || history.length === 0) return null;

    const recentHistory = history.slice(0, 6).reverse();

    const labels = recentHistory.map(h => `${h.month.slice(0, 3)}, ${h.year}`);
    const systolicData = recentHistory.map(h => h.blood_pressure.systolic.value);
    const diastolicData = recentHistory.map(h => h.blood_pressure.diastolic.value);

    const data = {
        labels,
        datasets: [
            {
                label: 'Systolic',
                data: systolicData,
                borderColor: '#C26EB4', // Pink
                backgroundColor: '#C26EB4',
                pointBackgroundColor: '#C26EB4',
                pointBorderColor: '#fff',
                pointBorderWidth: 1,
                pointRadius: 6,
                tension: 0.4,
            },
            {
                label: 'Diastolic',
                data: diastolicData,
                borderColor: '#7E6CAB', // Purple
                backgroundColor: '#7E6CAB',
                pointBackgroundColor: '#7E6CAB',
                pointBorderColor: '#fff',
                pointBorderWidth: 1,
                pointRadius: 6,
                tension: 0.4,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: false,
            },
        },
        scales: {
            y: {
                min: 60,
                max: 180,
                grid: {
                    color: '#E0E0E0',
                },
            },
            x: {
                grid: {
                    display: false,
                },
            },
        },
    };

    const latest = history[0];

    return (
        <div className="bg-white rounded-[16px] shadow-sm p-6 mb-8">
            <h3 className="text-2xl font-bold text-[#072635] mb-6">Diagnosis History</h3>

            <div className="bg-[#F4F0FE] rounded-[16px] p-4 flex flex-col lg:flex-row gap-6 mb-6">
                <div className="flex-1 min-h-[250px]">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-lg font-bold text-[#072635]">Blood Pressure</h4>
                        <div className="flex items-center gap-2 text-sm text-[#072635]">
                            Last 6 months
                            <ExpandMoreIcon />
                        </div>
                    </div>
                    <div className="h-[250px]">
                        <Line options={options} data={data} />
                    </div>
                </div>
                <div className="lg:w-[200px] flex flex-col gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-3 rounded-full bg-[#E66FD2]"></div>
                            <span className="font-bold text-[#072635]">Systolic</span>
                        </div>
                        <p className="text-[22px] font-bold text-[#072635]">{latest.blood_pressure.systolic.value}</p>
                        <p className="text-sm text-[#072635] flex items-center gap-1">
                            {latest.blood_pressure.systolic.levels === "Higher than Average" && <ArrowDropUpIcon />}
                            {latest.blood_pressure.systolic.levels === "Lower than Average" && <ArrowDropDownIcon />}
                            <span className="text-[#072635]">{latest.blood_pressure.systolic.levels}</span>
                        </p>
                    </div>
                    <div className="border-b border-[#CBC8D4] w-full my-2"></div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-3 rounded-full bg-[#8C6FE6]"></div>
                            <span className="font-bold text-[#072635]">Diastolic</span>
                        </div>
                        <p className="text-[22px] font-bold text-[#072635]">{latest.blood_pressure.diastolic.value}</p>
                        <p className="text-sm text-[#072635] flex items-center gap-1">
                            {latest.blood_pressure.diastolic.levels === "Higher than Average" && <ArrowDropUpIcon />}
                            {latest.blood_pressure.diastolic.levels === "Lower than Average" && <ArrowDropDownIcon />}
                            <span className="text-[#072635]">{latest.blood_pressure.diastolic.levels}</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <VitalsCard
                    Icon={AirIcon}
                    bgColor="#E0F3FA"
                    label="Respiratory Rate"
                    value={`${latest.respiratory_rate.value} bpm`}
                    status={latest.respiratory_rate.levels}
                />
                <VitalsCard
                    Icon={DeviceThermostatIcon}
                    bgColor="#FFE6E9"
                    label="Temperature"
                    value={`${latest.temperature.value}°F`}
                    status={latest.temperature.levels}
                />
                <VitalsCard
                    Icon={MonitorHeartIcon}
                    bgColor="#FFE6F1"
                    label="Heart Rate"
                    value={`${latest.heart_rate.value} bpm`}
                    status={latest.heart_rate.levels}
                />
            </div>
        </div>
    );
}

function VitalsCard({ Icon, bgColor, label, value, status }: any) {
    return (
        <div className={`p-4 rounded-[12px]`} style={{ backgroundColor: bgColor }}>
            <div className="bg-white w-[96px] h-[96px] rounded-full flex items-center justify-center mb-4">
                <Icon sx={{ fontSize: 40, color: '#072635' }} />
            </div>
            <p className="text-base font-medium text-[#072635] mb-1">{label}</p>
            <p className="text-[30px] font-bold text-[#072635] mb-2">{value}</p>
            <p className="text-sm text-[#072635] flex items-center gap-1">
                {status === "Lower than Average" && <ArrowDropDownIcon />}
                {status === "Higher than Average" && <ArrowDropUpIcon />}
                {status}
            </p>
        </div>
    )
}
