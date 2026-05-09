import { useState } from "react";
import toast from "react-hot-toast";
import validateUrl from "../../utils/validateUrl";
import { shortenUrl } from "../../services/urlService";

const UrlForm = ({ setShortUrl }) => {

  const [url, setUrl] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateUrl(url)) {
      toast.error("Enter valid URL");
      return;
    }

    try {

      setLoading(true);

      const data = await shortenUrl({
        url: url,
      });

      setShortUrl(data);

      toast.success("URL Shortened");

      setUrl("");

    } catch (error) {

      console.log(error);

      toast.error("Something went wrong");

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl">

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <input
          type="text"
          placeholder="Paste your long URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full border border-gray-300 px-5 py-4 rounded-2xl outline-none focus:ring-4 focus:ring-cyan-300"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-4 rounded-2xl font-semibold"
        >
          {loading ? "Shortening..." : "Shorten URL"}
        </button>

      </form>

    </div>
  );
};

export default UrlForm;