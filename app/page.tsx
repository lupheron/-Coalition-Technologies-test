"use client";

import { useState, useEffect } from "react";
import { usePatients } from "@/hooks/usePatients";
import Header from "@/components/Layout/Header";
import PatientList from "@/components/Patient/PatientList";
import DiagnosisHistory from "@/components/Patient/DiagnosisHistory";
import DiagnosticList from "@/components/Patient/DiagnosticList";
import PatientProfile from "@/components/Patient/PatientProfile";
import LabResults from "@/components/Patient/LabResults";

export default function Home() {
  const { data: patients, isLoading, error } = usePatients();

  const [selectedPatientName, setSelectedPatientName] = useState<string>("Jessica Taylor");

  const selectedPatient = patients?.find((p: any) => p.name === selectedPatientName) || patients?.[0];

  useEffect(() => {
    if (patients && !selectedPatient && patients.length > 0) {
      setSelectedPatientName(patients[0].name);
    }
  }, [patients, selectedPatient]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F6F7F8] flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#01F0D0]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F6F7F8] flex items-center justify-center text-red-500">
        Error loading data: {error.message}
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-[#F6F7F8] pb-8 font-[sans-serif]">
      <Header />

      <main className="max-w-[1600px] mx-auto px-4 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <PatientList
            patients={patients || []}
            currentPatient={selectedPatientName}
            onSelectPatient={setSelectedPatientName}
          />

          <div className="flex-1 flex flex-col gap-8 min-w-0">
            {selectedPatient && (
              <>
                <DiagnosisHistory history={selectedPatient.diagnosis_history} />
                <DiagnosticList list={selectedPatient.diagnostic_list} />
              </>
            )}
          </div>

          <div className="w-full lg:w-1/4 flex flex-col gap-8">
            {selectedPatient && (
              <>
                <PatientProfile patient={selectedPatient} />
                <LabResults results={selectedPatient.lab_results} />
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
