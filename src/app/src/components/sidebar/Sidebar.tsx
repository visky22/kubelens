import { APP_TITLE } from "@/libs/message";
import { CubeIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import {
  BsLayoutSidebarInset,
  BsLayoutSidebarInsetReverse,
} from "react-icons/bs";
import {
  FiArchive,
  FiMessageSquare,
  FiSearch,
  FiSettings,
  FiStar,
} from "react-icons/fi";
import SidebarItem from "./SidebarItem";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Watch window resize to detect mobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
        setShowMobileMenu(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Mobile top bar */}
      {isMobile && (
        <div className="fixed top-0 left-0 right-0 bg-[#111315] border-b border-gray-800 flex items-center justify-between px-4 py-3 z-50">
          <span className="text-gray-100 font-semibold text-lg">Kubelens</span>
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="text-gray-200 text-2xl"
          >
            {showMobileMenu ? (
              <BsLayoutSidebarInset />
            ) : (
              <BsLayoutSidebarInsetReverse />
            )}
          </button>
        </div>
      )}

      {/* Sidebar (desktop or mobile drawer) */}
      <div
        className={`fixed top-0 left-0 h-screen bg-[#0f1828] text-gray-200 flex flex-col transition-all duration-300 z-20 pt-30 px-4
          ${
            isMobile
              ? showMobileMenu
                ? "translate-x-0"
                : "-translate-x-full"
              : "translate-x-0"
          }
          ${isOpen ? "w-80 pb-58" : "w-24 pb-38 md:w-16 md:px-0 md:pb-30"}
        `}
      >
        {/* Header (desktop only) */}
        {!isMobile && (
          <div
            className={`absolute top-0 right-0 left-0 flex items-center h-30 pl-7 pr-6 ${
              isOpen ? "justify-between" : "justify-center md:px-4"
            }`}
          >
            {isOpen && (
              <div className="flex w-[11.88rem]">
                <div className="inline-block align-top opacity-0 transition-opacity opacity-100 w-full h-auto">
                  <CubeIcon className="inline-block w-6 h-6 fill-n-4 transition-colors group-hover:fill-n-3 text-white" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent cursor-pointer">
                  {APP_TITLE}
                </h1>
              </div>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="group tap-highlight-color"
            >
              {isOpen ? (
                <BsLayoutSidebarInset className="group tap-highlight-color"/>
              ) : (
                <CubeIcon className="inline-block w-6 h-6 fill-n-4 transition-colors group-hover:fill-n-3" />
              )}
            </button>
          </div>
        )}

        {/* Menu */}
        <div className="grow overflow-y-auto scroll-smooth scrollbar-none">
          <div className="px-2">
            <SidebarItem icon={<FiSearch />} text="Search" isOpen={isOpen} />
            <SidebarItem
              icon={<FiMessageSquare />}
              text="Chats"
              isOpen={isOpen}
            />
            <SidebarItem
              icon={<FiSettings />}
              text="Settings"
              isOpen={isOpen}
            />
            <SidebarItem icon={<FiStar />} text="Favorites" isOpen={isOpen} />
            <SidebarItem icon={<FiArchive />} text="Archived" isOpen={isOpen} />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700 flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40"
            alt="User"
            className="w-8 h-8 rounded-full"
          />
          {isOpen && (
            <div className="flex flex-col text-sm">
              <span className="font-medium">Tuan Tran</span>
              <span className="text-gray-400 text-xs">Pro Plan</span>
            </div>
          )}
        </div>
      </div>

      {/* Background overlay for mobile menu */}
      {isMobile && showMobileMenu && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setShowMobileMenu(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
