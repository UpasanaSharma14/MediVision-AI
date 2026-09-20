import { createContext, useState, useContext } from 'react';

const ActiveScanContext = createContext();

export function ActiveScanProvider({ children }) {
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientDate, setPatientDate] = useState(new Date().toISOString().split('T')[0]);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const resetScan = () => {
    setResult(null);
    setPreview(null);
    setSelectedFile(null);
    setPatientName("");
    setPatientAge("");
    setIsConfirmed(false);
  };

  return (
    <ActiveScanContext.Provider value={{
      result, setResult,
      preview, setPreview,
      selectedFile, setSelectedFile,
      patientName, setPatientName,
      patientAge, setPatientAge,
      patientDate, setPatientDate,
      isConfirmed, setIsConfirmed,
      resetScan
    }}>
      {children}
    </ActiveScanContext.Provider>
  );
}

export const useActiveScan = () => useContext(ActiveScanContext);
