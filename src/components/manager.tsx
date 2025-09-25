"use client";
import { useEffect, useState, type ChangeEvent } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { MdDeleteSweep, MdSaveAs } from "react-icons/md";
import { BsDatabaseFillExclamation } from "react-icons/bs";
import { FaCopy, FaEdit } from "react-icons/fa";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import { Search, Filter, SortAsc, Lock, Zap } from "lucide-react";
import "react-toastify/dist/ReactToastify.css";

import PasswordGenerator from "./PasswordGenerator";
import SecurityDashboard from "./SecurityDashboard";
import ImportExport from "./importexport";
import Profilepage from "./profilepage";
import axios from "axios";
import FullPageLoader from "./fullPageLoader";

// ----------------- Types -----------------
type FormDataType = {
  site: string;
  name: string;
  password: string;
  id?: string;
  createdAt?: string;
  lastUsed?: string;
};

interface logoutAcc {
  logout: () => void;
}

// ----------------- Helper Functions -----------------
const getPasswordStrength = (password: string) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (password.length >= 12) score++; // bonus point

  if (score <= 1) return { label: "Weak", color: "bg-red-500" };
  if (score === 2) return { label: "Fair", color: "bg-yellow-500" };
  if (score === 3) return { label: "Good", color: "bg-blue-500" };
  if (score >= 4) return { label: "Strong", color: "bg-green-600" };
  return { label: "Unknown", color: "bg-gray-400" };
};

const Manager = ({ logout }: logoutAcc) => {
  const [form, setForm] = useState<FormDataType>({
    site: "",
    name: "",
    password: "",
  });
  const [profile, setProfile] = useState<boolean>(false);
  const [showPass, setShowPass] = useState(false);
  const [passwordsArray, setPasswordsArray] = useState<FormDataType[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<
    "site" | "name" | "strength" | "created"
  >("site");
  const [filterBy, setFilterBy] = useState<
    "all" | "weak" | "strong" | "duplicates"
  >("all");
  const [showPasswords, setShowPasswords] = useState<{
    [key: string]: boolean;
  }>({});
  const [loading, setLoading] = useState(false);

  const getTableData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/getPass", { withCredentials: true });
      if (res.data.status) {
        setLoading(false);
        setPasswordsArray(res.data.data);
      } else {
        setLoading(false);
        toast.error(res.data.message || "Failed to fetch passwords", {
          autoClose: 2000,
        });
      }
    } catch (err: any) {
      setLoading(false);
      toast.error(err.response?.data?.message || "Server error", {
        autoClose: 2000,
      });
    }
  };

  useEffect(() => {
    getTableData();
  }, []);

  const ShowPassword = () => setShowPass((prev) => !prev);

  const handleForm = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const savePassword = async () => {
    setLoading(true);
    if (form.site && form.name && form.password) {
      try {
        if (form.id) {
          const res = await axios.patch(
            "/api/updatePass",
            {
              id: form.id,
              description: form.site,
              username: form.name,
              password: form.password,
            },
            { withCredentials: true }
          );

          if (res.data.status) {
            setLoading(false);
            toast.success(res.data.message || "Password updated!", {
              autoClose: 2000,
              position: "top-right"
            });
          } else {
            setLoading(false);
            toast.error(res.data.message || "Failed to update password", {
              autoClose: 2000,
              position: "top-right"
            });
          }
        } else {
          // Create new
          const res = await axios.post(
            "/api/insertPass",
            {
              description: form.site,
              username: form.name,
              password: form.password,
            },
            { withCredentials: true }
          );

          if (res.data.status) {
            setLoading(false);
            toast.success(res.data.message || "Password saved!", {
              autoClose: 2000,
              position: "top-right"
            });
          } else {
            setLoading(false);
            toast.error(res.data.message || "Failed to save password", {
              autoClose: 2000,
              position: "top-right"
            });
          }
        }

        setForm({ id: "", site: "", name: "", password: "" });
        await getTableData(); // refresh table
      } catch (err: any) {
        setLoading(false);
        toast.error(err.response?.data?.message || "Server error", {
          autoClose: 2000,
          position: "top-right"
        });
      }
    } else {
      setLoading(false);
      toast.error("Please fill all fields!", { autoClose: 2000, position: "top-right" });
    }
  };

  const editForm = (id: string) => {
    const itemToEdit = passwordsArray.find((item) => item.id === id);
    if (itemToEdit) {
      setForm({
        id: itemToEdit.id,
        site: itemToEdit.site,
        name: itemToEdit.name,
        password: itemToEdit.password,
      });
    }
  };

  const deletePassword = async (id: string) => {
    if (confirm("Do you really want to delete this?")) {
      setLoading(true);
      try {
        const res = await axios.delete("/api/deletPass", {
          data: { id },
          withCredentials: true,
        });

        if (res.data.status) {
          setLoading(false);
          toast.success(res.data.message || "Password deleted!", {
            autoClose: 2000,
            position: "top-right"
          });
          await getTableData(); // refresh table
        } else {
          setLoading(false);
          toast.error(res.data.message || "Failed to delete password", {
            autoClose: 2000,
            position: "top-right"
          });
        }
      } catch (err: any) {
        setLoading(false);
        toast.error(err.response?.data?.message || "Server error", {
          autoClose: 2000,
          position: "top-right"
        });
      }
    }
  };

  const copyText = (text: string) => {
    toast.success("Copied to Clipboard!", {
      position: "top-right",
      autoClose: 2000,
    });
    navigator.clipboard.writeText(text);
  };

  const handleGeneratedPassword = (password: string) => {
    setForm((prev) => ({ ...prev, password }));
  };

  const handleImport = (importedPasswords: FormDataType[]) => {
    const mergedPasswords = [...passwordsArray, ...importedPasswords];
    setPasswordsArray(mergedPasswords);
    localStorage.setItem("passwords", JSON.stringify(mergedPasswords));
  };

  const togglePasswordVisibility = (id: string) => {
    setShowPasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredAndSortedPasswords = passwordsArray
    .filter((password) => {
      const matchesSearch =
        password.site.toLowerCase().includes(searchTerm.toLowerCase()) ||
        password.name.toLowerCase().includes(searchTerm.toLowerCase());

      if (filterBy === "all") return matchesSearch;
      if (filterBy === "weak")
        return (
          matchesSearch &&
          getPasswordStrength(password.password).label === "Weak"
        );
      if (filterBy === "strong")
        return (
          matchesSearch &&
          getPasswordStrength(password.password).label === "Strong"
        );
      if (filterBy === "duplicates") {
        const duplicateCount = passwordsArray.filter(
          (p) => p.password === password.password
        ).length;
        return matchesSearch && duplicateCount > 1;
      }
      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "site") return a.site.localeCompare(b.site);
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "strength") {
        const aStrength = getPasswordStrength(a.password).label;
        const bStrength = getPasswordStrength(b.password).label;
        return aStrength.localeCompare(bStrength);
      }
      return 0;
    });

  // ----------------- UI -----------------
  const strength = getPasswordStrength(form.password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="light"
        transition={Bounce}
        aria-label={undefined}
      />

      <FullPageLoader loading={loading} />

      <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-10 lg:px-20 py-4 shadow-2xs bg-white">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-md">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Pass~Op
          </h1>
        </div>

        <div className="flex flex-wrap gap-6 justify-center md:justify-end w-full md:w-auto">
          <button
            onClick={() => {
              setProfile(false);
            }}
            className="px-6 py-3 rounded-lg hover:text-white font-semibold hover:bg-black bg-white text-black transition-all duration-300 shadow-lg"
          >
            Manager
          </button>
          <button
            onClick={() => {
              setProfile(true);
            }}
            className="px-6 py-2 rounded-lg hover:text-white font-semibold hover:bg-black bg-white text-black transition-all duration-300 shadow-lg"
          >
            Profile
          </button>
          <button
            onClick={logout}
            className="px-6 py-2 rounded-lg hover:text-white font-semibold hover:bg-black bg-white text-black transition-all duration-300 shadow-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[100rem] p-6 flex flex-col">
        {profile ? (
          <div className="max-w-4xl w-full mx-auto my-10 p-8 rounded-2xl shadow-lg border border-gray-200 bg-gradient-to-r from-blue-50 via-white to-blue-50">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              👤 User Profile
            </h2>

            <Profilepage copytext={copyText} onLogout={logout} />

            <div className="mt-8 flex justify-center"></div>
          </div>
        ) : (
          <>
            <SecurityDashboard passwords={passwordsArray} />

            <div className="flex flex-col lg:flex-row w-full gap-6 mt-6">
              {/* Left Side - Tools */}
              <div className="grid gap-6 w-full lg:w-1/2">
                <PasswordGenerator onUsePassword={handleGeneratedPassword} />

                <ImportExport
                  passwords={passwordsArray}
                  onImport={handleImport}
                />
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200 w-full lg:w-1/2">
                <div className="flex items-center gap-2 mb-6">
                  <Zap className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-800">
                    {form.id ? "Edit Password" : "Add New Password"}
                  </h3>
                </div>

                <input
                  type="text"
                  name="site"
                  value={form.site}
                  onChange={handleForm}
                  placeholder="Enter Description or website (e.g., google.com)"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />

                <div className="flex flex-col lg:flex-row lg:gap-4 gap-4 mt-4">
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleForm}
                    placeholder="Enter username/email"
                    className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />

                  <div className="relative w-full lg:flex-1">
                    <input
                      type={showPass ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={handleForm}
                      placeholder="Enter password"
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 pr-12 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />

                    <button
                      type="button"
                      className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700 transition-colors"
                      onClick={ShowPassword}
                    >
                      {showPass ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>

                    {form.password && (
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-2 rounded-full ${strength.color} transition-all duration-500`}
                            style={{
                              width: `${
                                getPasswordStrength(form.password).label ===
                                "Weak"
                                  ? 25
                                  : getPasswordStrength(form.password).label ===
                                    "Fair"
                                  ? 50
                                  : getPasswordStrength(form.password).label ===
                                    "Good"
                                  ? 75
                                  : 100
                              }%`,
                            }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-gray-600 min-w-[60px]">
                          {strength.label}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all duration-300 flex justify-center items-center gap-2 transform hover:scale-[1.03] active:scale-[0.98]"
                  onClick={savePassword}
                >
                  <MdSaveAs size={20} />
                  {form.id ? "Edit Password" : "Add Password"}
                </button>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 mt-10 border border-gray-200">
              <h2 className="font-bold text-2xl mb-6 text-gray-800 flex items-center gap-2">
                <Lock className="w-6 h-6" />
                Your Passwords ({filteredAndSortedPasswords.length})
              </h2>
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search passwords..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={filterBy}
                      onChange={(e) => setFilterBy(e.target.value as any)}
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Passwords</option>
                      <option value="weak">Weak Only</option>
                      <option value="strong">Strong Only</option>
                      <option value="duplicates">Duplicates Only</option>
                    </select>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="site">Sort by Site</option>
                      <option value="name">Sort by Name</option>
                      <option value="strength">Sort by Strength</option>
                      <option value="created">Sort by Date</option>
                    </select>
                  </div>
                </div>
              </div>

              {filteredAndSortedPasswords.length === 0 ? (
                <div className="text-center py-12">
                  <BsDatabaseFillExclamation
                    size={48}
                    className="mx-auto text-gray-400 mb-4 animate-bounce"
                  />
                  <p className="text-lg text-gray-500 font-medium">
                    {passwordsArray.length === 0
                      ? "No passwords stored yet"
                      : "No passwords match your search"}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    {passwordsArray.length === 0
                      ? "Add your first password above to get started"
                      : "Try adjusting your search or filter"}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                        <th className="px-6 py-4 text-left font-semibold rounded-tl-lg">
                          Site
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Username
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Password
                        </th>
                        <th className="px-6 py-4 text-center font-semibold">
                          Strength
                        </th>
                        <th className="px-6 py-4 text-center font-semibold rounded-tr-lg">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredAndSortedPasswords.map((info, index) => {
                        const st = getPasswordStrength(info.password);
                        const duplicateCount = passwordsArray.filter(
                          (p) => p.password === info.password
                        ).length;
                        const isPasswordVisible = showPasswords[info.id!];

                        return (
                          <tr
                            key={info.id || index}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-6 py-4 font-medium text-gray-800">
                              <a
                                href={`https://${info.site}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {info.site}
                              </a>
                            </td>
                            <td className="px-6 py-4 text-gray-600">
                              {info.name}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-gray-700">
                                  {isPasswordVisible
                                    ? info.password
                                    : "•".repeat(info.password.length)}
                                </span>
                                <button
                                  onClick={() =>
                                    togglePasswordVisibility(info.id!)
                                  }
                                  className="p-1 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                                  title={
                                    isPasswordVisible
                                      ? "Hide password"
                                      : "Show password"
                                  }
                                >
                                  {isPasswordVisible ? (
                                    <FiEyeOff size={14} />
                                  ) : (
                                    <FiEye size={14} />
                                  )}
                                </button>
                                <button
                                  onClick={() => copyText(info.password)}
                                  className="p-1 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                                  title="Copy password"
                                >
                                  <FaCopy size={14} />
                                </button>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <div className="flex flex-col items-center gap-1">
                                <span
                                  className={`px-3 py-1 text-xs font-semibold rounded-full text-white ${st.color}`}
                                >
                                  {st.label}
                                </span>
                                {duplicateCount > 1 && (
                                  <span className="text-red-600 text-xs font-bold flex items-center gap-1">
                                    ⚠ Reused {duplicateCount}x
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={() => editForm(info.id!)}
                                  className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                                  title="Edit password"
                                >
                                  <FaEdit size={14} />
                                </button>
                                <button
                                  onClick={() => deletePassword(info.id!)}
                                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                  title="Delete password"
                                >
                                  <MdDeleteSweep size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Manager;
