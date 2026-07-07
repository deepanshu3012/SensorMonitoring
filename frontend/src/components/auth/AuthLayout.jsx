import LeftPanel from "./LeftPanel";

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-[#0B1120]">
      <LeftPanel />

      {children}
    </div>
  );
}

export default AuthLayout;