"use client";
import Manager from "@/components/manager";
import axios from "axios";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "react-toastify";

const page = () => {
  const router = useRouter();
  const logout = async () => {
    try {
      const res = await axios.post(
        "/api/logout",
        {},
        { withCredentials: true }
      );
      if (res.data.status) {
        toast.success(res.data.message || "Logged out successfully", {
          autoClose: 2000,
          position: "top-right"
        });
        router.replace("/login"); // redirect to login page
      } else {
        toast.error(res.data.message || "Failed to logout", {
          autoClose: 2000,
          position: "top-right"
        });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Server error", {
        autoClose: 2000,
        position: "top-right"
      });
    }
  };
  return (
    <div>
      <Manager logout={logout} />
    </div>
  );
};

export default page;
