const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};

export default copyToClipboard;