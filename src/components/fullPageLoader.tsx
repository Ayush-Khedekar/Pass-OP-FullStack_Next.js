import React from "react";

type Props = {
  loading: boolean;
};

const FullPageLoader: React.FC<Props> = ({ loading }) => {
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="w-16 h-16 border-4 border-t-blue-600 border-r-transparent border-b-blue-600 border-l-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default FullPageLoader;
