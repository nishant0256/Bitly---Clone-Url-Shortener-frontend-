const DashboardCard = ({ title, value }) => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl">

      <h2 className="text-gray-500 text-lg mb-2">
        {title}
      </h2>

      <h1 className="text-4xl font-bold text-cyan-500">
        {value}
      </h1>

    </div>
  );
};

export default DashboardCard;