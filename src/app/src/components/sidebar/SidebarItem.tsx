import React from "react";

interface SidebarItemProps {
  icon: React.ReactNode;
  text: string;
  isOpen: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, text, isOpen }) => {
  return (
    // <div className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-700 transition-colors h-12 base2 font-semibold rounded-lg transition-colors hover:text-n-1 text-n-1 bg-gradient-to-l from-[#323337] to-[rgba(70,79,111,0.3)] shadow-[inset_0px_0.0625rem_0_rgba(255,255,255,0.05),0_0.25rem_0.5rem_0_rgba(0,0,0,0.1)] px-5">
      <button className={`flex items-center w-full h-12 base2 font-semibold text-n-3/75 rounded-lg transition-colors hover:text-n-1 ${isOpen ? "px-5" : "px-3"}`}>
        <span className="text-xl inline-block w-6 h-6 fill-accent-2">
          {icon}
        </span>
        {isOpen && <div className="text-sm font-medium ml-5">{text}</div>}
      </button>
    // </div>
  );
};

export default SidebarItem;
