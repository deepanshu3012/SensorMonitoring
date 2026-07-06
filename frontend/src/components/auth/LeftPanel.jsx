function LeftPanel() {
  return (
    <div className="w-1/2 bg-[#131B2E] flex items-center justify-center px-16">
      <div className="max-w-md">

        <h1 className="text-5xl font-bold text-white mb-6">
          Sensor Cloud
        </h1>

        <p className="text-gray-300 text-lg leading-8 mb-10">
          Monitor your IoT sensors in real-time, visualize live data,
          generate reports, and manage everything from one secure cloud
          dashboard.
        </p>

        <div className="bg-[#1B2338] rounded-2xl p-6 border border-gray-700">
          <p className="text-gray-300 italic">
            "Real-time insights help you detect problems before they become failures."
          </p>

          <p className="text-purple-400 font-semibold mt-4">
            — Sensor Monitoring Platform
          </p>
        </div>

      </div>
    </div>
  );
}

export default LeftPanel;