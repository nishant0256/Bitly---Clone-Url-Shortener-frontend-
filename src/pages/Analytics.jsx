import AnalyticsCard from "../components/dashboard/AnalyticsCard";

const Analytics = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Analytics
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <AnalyticsCard
            title="Today's Clicks"
            value="50"
          />

          <AnalyticsCard
            title="Weekly Clicks"
            value="320"
          />

          <AnalyticsCard
            title="Monthly Clicks"
            value="1200"
          />

        </div>

      </div>

    </div>
  );
};

export default Analytics;