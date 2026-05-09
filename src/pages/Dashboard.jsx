import DashboardCard from "../components/dashboard/DashboardCard";
import UrlTable from "../components/dashboard/UrlTable";
import SearchBar from "../components/dashboard/SearchBar";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <DashboardCard
            title="Total URLs"
            value="120"
          />

          <DashboardCard
            title="Total Clicks"
            value="540"
          />

          <DashboardCard
            title="Active Links"
            value="98"
          />

        </div>

        <SearchBar />

        <UrlTable />

      </div>

    </div>
  );
};

export default Dashboard;