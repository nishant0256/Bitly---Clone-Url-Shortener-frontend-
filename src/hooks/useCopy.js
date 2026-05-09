import { useState } from "react";
import  copyToClipboard  from "../utils/copyToClipboard";

const useCopy = () => {
  const [copied, setCopied] = useState(false);

  const copy = async (text) => {
    const success = await copyToClipboard(text);

    setCopied(success);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return { copied, copy };
};

export default useCopy;