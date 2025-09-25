import axios from "axios";
import { Copy, LogOut } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaRegUser } from "react-icons/fa";
import { toast } from "react-toastify";

interface profileDataType {
  username: string;
  email: string;
  contact: string;
  fullname: string;
}

type copyTextProp = {
  copytext: (text: string) => void;
  onLogout: () => void;
};

const profilepage = ({ copytext, onLogout }: copyTextProp) => {
  const [userData, setUserData] = useState<profileDataType>({
    username: "",
    email: "",
    contact: "",
    fullname: "",
  });

  const [loading, setLoading] = useState(false);

  const getProfile = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/profile", {
        withCredentials: true,
      });
      if (res.data.status) {
        setUserData(res.data.data);
      } else {
        toast.error(res.data.message || "Failed to fetch profile", {
          autoClose: 2000,
          position: "top-right",
        });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Server error", {
        autoClose: 2000,
        position: "top-right",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  // return (
  //   <>
  //     {loading ? (
  //       <div className="flex justify-center items-center h-64">
  //         <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
  //       </div>
  //     ) : (
  //       <div
  //         className="max-w-[400px] mx-auto mt-12 p-8 bg-white/70 backdrop-blur-lg
  //       border border-gray-200 rounded-3xl shadow-lg hover:shadow-2xl
  //       transition-all duration-300 relative overflow-hidden"
  //       >
  //         {/* Background Accent */}
  //         <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 rounded-t-3xl"></div>

  //         {/* Profile Section */}
  //         <div className="flex flex-col items-center relative z-10 mt-10">
  //           <div className="rounded-full bg-white p-3 shadow-lg ring-4 ring-white">
  //             <FaRegUser size={50} className="text-purple-600" />
  //           </div>
  //           <h2 className="text-xl font-bold text-gray-800 mt-4">
  //             {userData.fullname}
  //           </h2>
  //           <p className="text-gray-500 text-sm">{userData.email}</p>
  //           <p className="text-gray-500 text-sm">{userData.contact}</p>
  //         </div>

  //         {/* Divider */}
  //         <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-6"></div>

  //         {/* Password Display */}
  //         <div className="mt-4 text-center">
  //           <h3
  //             className="font-mono text-base text-gray-700 tracking-wider bg-gray-100
  //          py-2 px-4 rounded-lg inline-block shadow-sm"
  //           >
  //             {userData.username}
  //           </h3>
  //           <button
  //             onClick={() => copytext(userData.username)}
  //             className="ml-2 p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
  //             title="Copy password"
  //           >
  //             <Copy className="w-4 h-4" />
  //           </button>
  //         </div>

  //         {/* Footer */}
  //         <div className="mt-8 text-center text-xs text-gray-400">
  //           © 2025 My Portfolio Card
  //         </div>
  //       </div>
  //     )}
  //   </>
  // );
  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
        </div>
      ) : (
        <div
          className="max-w-[400px] mx-auto mt-12 p-8 bg-white/80 backdrop-blur-xl 
          border border-gray-200 rounded-3xl shadow-lg hover:shadow-2xl 
          transition-all duration-500 relative overflow-hidden"
        >
          {/* Background Gradient Accent */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 rounded-t-3xl"></div>

          {/* Profile Section */}
          <div className="flex flex-col items-center relative z-10 mt-10">
            <div className="rounded-full bg-white p-4 shadow-lg ring-4 ring-white">
              <FaRegUser size={60} className="text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mt-4">
              {userData.fullname}
            </h2>
            <div className="grid gap-2 text-center">
              <p className="text-gray-600 text-sm font-bold mt-1">{userData.email}</p>
              <p className="text-gray-600 font-semibold text-sm">{userData.contact}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-6"></div>

          {/* Username Section */}
          <div className="mt-4 flex justify-center items-center">
            <h3
              className="font-mono text-base text-gray-800 tracking-wider bg-gray-100 
              py-2 px-4 rounded-lg shadow-sm"
            >
              {userData.username}
            </h3>
            <button
              onClick={() => copytext(userData.username)}
              className="ml-3 p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-100 rounded-lg transition-colors"
              title="Copy Username"
            >
              <Copy className="w-5 h-5" />
            </button>
          </div>

          {/* Footer Actions */}
          <div className="mt-8 flex justify-between items-center text-xs text-gray-400">
            <span>© 2025 My Portfolio Card</span>
            {onLogout && (
              <button
                onClick={onLogout}
                className="flex items-center gap-1 text-red-500 hover:text-red-600 font-medium transition-colors cursor-pointer"
              >
                <LogOut size={14} /> Logout
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default profilepage;
