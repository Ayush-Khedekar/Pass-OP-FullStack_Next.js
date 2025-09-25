"use client";
import React, { useState } from "react";
import { RefreshCw, Copy, Settings } from "lucide-react";
import { toast } from "react-toastify";

interface PasswordGeneratorProps {
  onUsePassword: (password: string) => void;
}

const PasswordGenerator: React.FC<PasswordGeneratorProps> = ({
  onUsePassword,
}) => {
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [options, setOptions] = useState({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
    excludeSimilar: false,
  });
  const [showOptions, setShowOptions] = useState(false);

  const generatePassword = () => {
    let charset = "";
    if (options.includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (options.includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (options.includeNumbers) charset += "0123456789";
    if (options.includeSymbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (options.excludeSimilar) {
      charset = charset.replace(/[il1Lo0O]/g, "");
    }

    let password = "";
    for (let i = 0; i < options.length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    setGeneratedPassword(password);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(generatedPassword);
    toast.success("Password copied to clipboard!");
  };

  const usePassword = () => {
    onUsePassword(generatedPassword);
    toast.success("Password added to form!");
  };

  // return (
  //   <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-6 border border-purple-200">
  //     <div className="flex items-center justify-between mb-4">
  //       <h3 className="text-lg font-semibold text-purple-800 flex items-center gap-2">
  //         <RefreshCw className="w-5 h-5" />
  //         Password Generator
  //       </h3>
  //       <button
  //         onClick={() => setShowOptions(!showOptions)}
  //         className="p-2 text-purple-600 hover:bg-purple-100 rounded-lg transition-colors"
  //       >
  //         <Settings className="w-5 h-5" />
  //       </button>
  //     </div>

  //     {showOptions && (
  //       <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-white rounded-xl border">
  //         <div>
  //           <label className="block text-sm font-medium text-gray-700 mb-2">
  //             Length: {options.length}
  //           </label>
  //           <input
  //             type="range"
  //             min="8"
  //             max="50"
  //             value={options.length}
  //             onChange={(e) =>
  //               setOptions({ ...options, length: parseInt(e.target.value) })
  //             }
  //             className="w-full"
  //           />
  //         </div>
  //         <div className="space-y-2">
  //           {[
  //             { key: "includeUppercase", label: "Uppercase (A-Z)" },
  //             { key: "includeLowercase", label: "Lowercase (a-z)" },
  //             { key: "includeNumbers", label: "Numbers (0-9)" },
  //             { key: "includeSymbols", label: "Symbols (!@#$...)" },
  //             { key: "excludeSimilar", label: "Exclude similar (il1Lo0O)" },
  //           ].map(({ key, label }) => (
  //             <label key={key} className="flex items-center text-sm">
  //               <input
  //                 type="checkbox"
  //                 checked={options[key as keyof typeof options] as boolean}
  //                 onChange={(e) =>
  //                   setOptions({ ...options, [key]: e.target.checked })
  //                 }
  //                 className="mr-2"
  //               />
  //               {label}
  //             </label>
  //           ))}
  //         </div>
  //       </div>
  //     )}

  //     <div className="flex gap-2 mb-4">
  //       <button
  //         onClick={generatePassword}
  //         className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
  //       >
  //         <RefreshCw className="w-4 h-4" />
  //         Generate
  //       </button>
  //     </div>

  //     {generatedPassword && (
  //       <div className="bg-white rounded-lg p-4 border">
  //         <div className="flex items-center justify-between">
  //           <code className="text-lg font-mono break-all">
  //             {generatedPassword}
  //           </code>
  //           <div className="flex gap-2 ml-4">
  //             <button
  //               onClick={copyPassword}
  //               className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
  //               title="Copy password"
  //             >
  //               <Copy className="w-4 h-4" />
  //             </button>
  //             <button
  //               onClick={usePassword}
  //               className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
  //             >
  //               Use
  //             </button>
  //           </div>
  //         </div>
  //       </div>
  //     )}
  //   </div>
  // );
  return (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 mb-8 border border-purple-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-purple-900 flex items-center gap-2">
          <RefreshCw className="w-6 h-6 text-purple-700" />
          Password Generator
        </h3>
        <button
          onClick={() => setShowOptions(!showOptions)}
          className="p-2 text-purple-600 hover:bg-purple-100 rounded-lg transition-colors"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Options Panel */}
      {showOptions && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 p-6 bg-white rounded-xl border shadow">
          {/* Length Slider */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Length: <span className="text-purple-700">{options.length}</span>
            </label>
            <input
              type="range"
              min="8"
              max="50"
              value={options.length}
              onChange={(e) =>
                setOptions({ ...options, length: parseInt(e.target.value) })
              }
              className="w-full accent-purple-600"
            />
          </div>

          {/* Checkboxes */}
          <div className="space-y-3">
            {[
              { key: "includeUppercase", label: "Uppercase (A-Z)" },
              { key: "includeLowercase", label: "Lowercase (a-z)" },
              { key: "includeNumbers", label: "Numbers (0-9)" },
              { key: "includeSymbols", label: "Symbols (!@#$...)" },
              { key: "excludeSimilar", label: "Exclude similar (il1Lo0O)" },
            ].map(({ key, label }) => (
              <label
                key={key}
                className="flex items-center text-sm font-medium text-gray-700 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={options[key as keyof typeof options] as boolean}
                  onChange={(e) =>
                    setOptions({ ...options, [key]: e.target.checked })
                  }
                  className="mr-2 accent-purple-600"
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-6 justify-center">
        <button
          onClick={generatePassword}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl shadow hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-[1.02]"
        >
          <RefreshCw className="w-5 h-5" />
          Generate Password
        </button>
      </div>

      {generatedPassword && (
        <div className="bg-white rounded-xl p-5 border shadow">
          <div className="flex items-center justify-between">
            <code className="text-lg font-mono text-gray-800 break-all">
              {generatedPassword}
            </code>
            <div className="flex gap-2 ml-4">
              <button
                onClick={copyPassword}
                className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                title="Copy password"
              >
                <Copy className="w-5 h-5" />
              </button>
              <button
                onClick={usePassword}
                className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg shadow hover:bg-purple-700 transition"
              >
                Use
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordGenerator;
