const UrlTable = () => {

  const urls = [
    {
      id: 1,
      originalUrl: "https://google.com",
      shortUrl: "http://short.ly/abc123",
      clicks: 25,
    },
    {
      id: 2,
      originalUrl: "https://youtube.com",
      shortUrl: "http://short.ly/xyz789",
      clicks: 10,
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-x-auto">

      <table className="w-full">

        <thead className="bg-cyan-500 text-white">

          <tr>

            <th className="px-6 py-4 text-left">
              Original URL
            </th>

            <th className="px-6 py-4 text-left">
              Short URL
            </th>

            <th className="px-6 py-4 text-left">
              Clicks
            </th>

          </tr>

        </thead>

        <tbody>

          {urls.map((url) => (
            <tr
              key={url.id}
              className="border-b"
            >

              <td className="px-6 py-4 break-all">
                {url.originalUrl}
              </td>

              <td className="px-6 py-4 text-cyan-600">
                {url.shortUrl}
              </td>

              <td className="px-6 py-4">
                {url.clicks}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default UrlTable;