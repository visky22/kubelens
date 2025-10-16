import Sidebar from "./components/sidebar/Sidebar";


function AppNew() {
  return (
    <div className="flex bg-[#0d0f10] min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 text-gray-100 md:ml-64">
        <div className="pt-16 md:pt-0">
          <h1 className="text-2xl font-semibold">Dashboard Content</h1>
          <p className="mt-2 text-gray-400">
            Resize window to see responsive sidebar behavior.
          </p>
        </div>
      </main>
    </div>
  );
}

export default AppNew;
