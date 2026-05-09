import { FaCopy } from "react-icons/fa";
import toast from "react-hot-toast";
import useCopy from "../../hooks/useCopy";

const UrlCard = ({ shortUrl }) => {

  const { copy } = useCopy();

  const handleCopy = async () => {

    await copy(shortUrl.shortUrl);

    toast.success("Copied to clipboard");
  };

  return (
    <div className="bg-white shadow-2xl rounded-3xl p-6 mt-8">

      <h2 className="text-2xl font-bold text-gray-700 mb-5">
        Shortened URL
      </h2>

      <div className="mb-4">

        <p className="text-gray-500 break-all">
          {shortUrl.originalUrl}
        </p>

      </div>

      <div className="bg-gray-100 rounded-2xl p-4 flex justify-between items-center gap-4">

        <a
          href={shortUrl.shortUrl}
          target="_blank"
          rel="noreferrer"
          className="text-cyan-600 font-semibold break-all"
        >
          {shortUrl.shortUrl}
        </a>

        <button
          onClick={handleCopy}
          className="bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded-xl"
        >
          <FaCopy />
        </button>

      </div>

    </div>
  );
};

export default UrlCard;