"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPatients } from "@/utils/api";

export interface Patient {
    name: string;
    gender: string;
    age: number;
    profile_picture: string;
    date_of_birth: string;
    phone_number: string;
    emergency_contact: string;
    insurance_type: string;
    diagnosis_history: any[];
    diagnostic_list: any[];
    lab_results: string[];
}

export const usePatients = () => {
    return useQuery<Patient[]>({
        queryKey: ["patients"],
        queryFn: fetchPatients,
    });
};
