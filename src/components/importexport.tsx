"use client";
import React, { useRef } from "react";
import { Download, Upload, FileText } from "lucide-react";
import { toast } from "react-toastify";

interface FormDataType {
  site: string;
  name: string;
  password: string;
  id?: string;
  createdAt?: string;
  lastUsed?: string;
}

interface ImportExportProps {
  passwords: FormDataType[];
  onImport: (passwords: FormDataType[]) => void;
}

const ImportExport: React.FC<ImportExportProps> = ({ passwords, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const exportPasswords = () => {
    const dataStr = JSON.stringify(passwords, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `passwords-backup-${
      new Date().toISOString().split("T")[0]
    }.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Passwords exported successfully!");
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string);
        if (Array.isArray(importedData)) {
          onImport(importedData);
          toast.success(
            `Imported ${importedData.length} passwords successfully!`
          );
        } else {
          toast.error("Invalid file format");
        }
      } catch (error) {
        toast.error("Error reading file");
      }
    };
    reader.readAsText(file); // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const exportToCSV = () => {
    const csvContent = [
      ["Site", "Username", "Password", "Created At"],
      ...passwords.map((p) => [
        p.site,
        p.name,
        p.password,
        p.createdAt || "Unknown",
      ]),
    ]
      .map((row) => row.map((field) => "${field}").join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `passwords-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Passwords exported to CSV!");
  };

  //   return (
  //     <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-6 border border-green-200">
  //
  //       <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center gap-2">
  //
  //         <FileText className="w-5 h-5" />
  //                 Backup & Restore
  //       </h3>
  //
  //       <div className="flex flex-wrap gap-3">
  //
  //         <button
  //           onClick={exportPasswords}
  //           className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
  //         >
  //
  //           <Download className="w-4 h-4" />
  //                     Export JSON
  //         </button>
  //
  //         <button
  //           onClick={exportToCSV}
  //           className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
  //         >
  //
  //           <Download className="w-4 h-4" />
  //                     Export CSV
  //         </button>
  //         {/*         <label className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer transition-colors">
  //           <Upload className="w-4 h-4" />
  //           Import JSON
  //           <input
  //             ref={fileInputRef}
  //             type="file"
  //             accept=".json"
  //             onChange={handleImport}
  //             className="hidden"
  //           />
  //         </label> */}
  //
  //       </div>
  //
  //       <div className="mt-4 p-3 bg-white rounded-lg border border-green-200">
  //
  //         <p className="text-sm text-gray-600">
  //                     <strong>Tip:</strong> Regular backups help protect your
  //           passwords. Store backups securely and never share them.
  //         </p>
  //
  //       </div>
  //
  //     </div>
  //   );
  return (
    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 mb-8 border border-green-200 shadow-sm">
      {/* Header */}
      <h3 className="text-xl font-bold text-green-900 mb-6 flex items-center gap-2">
        <FileText className="w-6 h-6 text-green-700" />
        Backup & Restore
      </h3>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={exportPasswords}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl shadow hover:from-green-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-[1.02]"
        >
          <Download className="w-5 h-5" />
          Export JSON
        </button>

        <button
          onClick={exportToCSV}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl shadow hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 transform hover:scale-[1.02]"
        >
          <Download className="w-5 h-5" />
          Export CSV
        </button>
      </div>

      {/* Tip Section */}
      <div className="mt-6 p-4 bg-white rounded-xl border border-green-200 shadow-sm">
        <p className="text-sm text-gray-700 leading-relaxed">
          <strong className="text-green-700">💡 Tip:</strong> Regular backups
          help protect your passwords. Store backups securely and never share
          them.
        </p>
      </div>
    </div>
  );
};

export default ImportExport;
