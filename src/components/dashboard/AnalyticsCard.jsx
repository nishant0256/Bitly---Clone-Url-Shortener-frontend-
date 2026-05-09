const AnalyticsCard = ({ title, value }) => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl text-center">

      <h2 className="text-xl text-gray-500 mb-3">
        {title}
      </h2>

      <h1 className="text-5xl font-bold text-cyan-500">
        {value}
      </h1>

    </div>
  );
};

export default AnalyticsCard;