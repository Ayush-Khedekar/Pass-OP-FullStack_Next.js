import React from "react";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  Eye,
  Calendar,
} from "lucide-react";

interface FormDataType {
  site: string;
  name: string;
  password: string;
  id?: string;
  createdAt?: string;
  lastUsed?: string;
}

interface SecurityDashboardProps {
  passwords: FormDataType[];
}

const SecurityDashboard: React.FC<SecurityDashboardProps> = ({ passwords }) => {
  const getPasswordStrength = (password: string) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (password.length >= 12) score++;
    return score;
  };

  const weakPasswords = passwords.filter(
    (p) => getPasswordStrength(p.password) <= 2
  );
  const duplicatePasswords = passwords.filter(
    (p, i, arr) => arr.findIndex((other) => other.password === p.password) !== i
  );
  const strongPasswords = passwords.filter(
    (p) => getPasswordStrength(p.password) >= 4
  );

  const oldPasswords = passwords.filter((p) => {
    if (!p.createdAt) return false;
    const created = new Date(p.createdAt);
    const monthsOld =
      (Date.now() - created.getTime()) / (1000 * 60 * 60 * 24 * 30);
    return monthsOld > 6;
  });

  const securityScore = Math.round(
    (strongPasswords.length / Math.max(passwords.length, 1)) * 40 +
      ((passwords.length - weakPasswords.length) /
        Math.max(passwords.length, 1)) *
        30 +
      ((passwords.length - duplicatePasswords.length) /
        Math.max(passwords.length, 1)) *
        30
  );

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  // return (
  //     <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6 border border-blue-200">
  //         <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center gap-2">
  //             <Shield className="w-5 h-5" />
  //             Security Dashboard
  //         </h3>

  //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
  //             <div className="bg-white rounded-xl p-4 text-center">
  //                 <div className={`text - 2xl font-bold mb-1 px-3 py-1 rounded-full ${getScoreColor(securityScore)}`}>
  //                     {securityScore}%
  //                 </div>
  //                 <p className="text-sm text-gray-600">Security Score</p>
  //             </div>

  //             <div className="bg-white rounded-xl p-4 text-center">
  //                 <div className="text-2xl font-bold text-green-600 mb-1 flex items-center justify-center gap-1">
  //                     <CheckCircle className="w-6 h-6" />
  //                     {strongPasswords.length}
  //                 </div>
  //                 <p className="text-sm text-gray-600">Strong Passwords</p>
  //             </div>

  //             <div className="bg-white rounded-xl p-4 text-center">
  //                 <div className="text-2xl font-bold text-red-600 mb-1 flex items-center justify-center gap-1">
  //                     <AlertTriangle className="w-6 h-6" />
  //                     {weakPasswords.length}
  //                 </div>
  //                 <p className="text-sm text-gray-600">Weak Passwords</p>
  //             </div>

  //             <div className="bg-white rounded-xl p-4 text-center">
  //                 <div className="text-2xl font-bold text-orange-600 mb-1 flex items-center justify-center gap-1">
  //                     <Eye className="w-6 h-6" />
  //                     {duplicatePasswords.length}
  //                 </div>
  //                 <p className="text-sm text-gray-600">Reused Passwords</p>
  //             </div>
  //         </div>

  //         {
  //             (weakPasswords.length > 0 || duplicatePasswords.length > 0 || oldPasswords.length > 0) && (
  //                 <div className="bg-white rounded-xl p-4">
  //                     <h4 className="font-semibold text-gray-800 mb-3">Security Recommendations</h4>
  //                     <div className="space-y-2">
  //                         {weakPasswords.length > 0 && (
  //                             <div className="flex items-center gap-2 text-red-600">
  //                                 <AlertTriangle className="w-4 h-4" />
  //                                 <span className="text-sm">Update {weakPasswords.length} weak password(s)</span>
  //                             </div>
  //                         )}
  //                         {duplicatePasswords.length > 0 && (
  //                             <div className="flex items-center gap-2 text-orange-600">
  //                                 <Eye className="w-4 h-4" />
  //                                 <span className="text-sm">Change {duplicatePasswords.length} reused password(s)</span>
  //                             </div>
  //                         )}
  //                         {oldPasswords.length > 0 && (
  //                             <div className="flex items-center gap-2 text-yellow-600">
  //                                 <Calendar className="w-4 h-4" />
  //                                 <span className="text-sm">Consider updating {oldPasswords.length} old password(s)</span>
  //                             </div>
  //                         )}
  //                     </div>
  //                 </div>
  //             )
  //         }
  //     </div >
  // );
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8 border border-blue-200 shadow-sm">
      {/* Header */}
      <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
        <Shield className="w-6 h-6 text-blue-700" />
        Security Dashboard
      </h3>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Security Score */}
        <div className="bg-white rounded-xl p-6 text-center shadow hover:shadow-md transition">
          <div
            className={`text-3xl font-extrabold mb-2 px-4 py-2 rounded-lg inline-block ${getScoreColor(
              securityScore
            )}`}
          >
            {securityScore}%
          </div>
          <p className="text-sm text-gray-600">Security Score</p>
        </div>

        {/* Strong Passwords */}
        <div className="bg-white rounded-xl p-6 text-center shadow hover:shadow-md transition">
          <div className="text-2xl font-bold text-green-600 mb-2 flex items-center justify-center gap-2">
            <CheckCircle className="w-6 h-6" />
            {strongPasswords.length}
          </div>
          <p className="text-sm text-gray-600">Strong Passwords</p>
        </div>

        {/* Weak Passwords */}
        <div className="bg-white rounded-xl p-6 text-center shadow hover:shadow-md transition">
          <div className="text-2xl font-bold text-red-600 mb-2 flex items-center justify-center gap-2">
            <AlertTriangle className="w-6 h-6" />
            {weakPasswords.length}
          </div>
          <p className="text-sm text-gray-600">Weak Passwords</p>
        </div>

        {/* Reused Passwords */}
        <div className="bg-white rounded-xl p-6 text-center shadow hover:shadow-md transition">
          <div className="text-2xl font-bold text-orange-600 mb-2 flex items-center justify-center gap-2">
            <Eye className="w-6 h-6" />
            {duplicatePasswords.length}
          </div>
          <p className="text-sm text-gray-600">Reused Passwords</p>
        </div>
      </div>

      {/* Recommendations */}
      {(weakPasswords.length > 0 ||
        duplicatePasswords.length > 0 ||
        oldPasswords.length > 0) && (
        <div className="bg-white rounded-xl p-6 shadow border border-gray-100">
          <h4 className="font-semibold text-gray-800 mb-4 text-lg">
            Security Recommendations
          </h4>
          <div className="space-y-3">
            {weakPasswords.length > 0 && (
              <div className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-sm">
                  Update {weakPasswords.length} weak password(s)
                </span>
              </div>
            )}
            {duplicatePasswords.length > 0 && (
              <div className="flex items-center gap-2 text-orange-600">
                <Eye className="w-5 h-5" />
                <span className="text-sm">
                  Change {duplicatePasswords.length} reused password(s)
                </span>
              </div>
            )}
            {oldPasswords.length > 0 && (
              <div className="flex items-center gap-2 text-yellow-600">
                <Calendar className="w-5 h-5" />
                <span className="text-sm">
                  Consider updating {oldPasswords.length} old password(s)
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityDashboard;
