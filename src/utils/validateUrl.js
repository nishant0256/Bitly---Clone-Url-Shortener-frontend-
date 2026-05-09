const validateUrl = (url) => {
  const pattern = new RegExp(
    "^(https?:\\/\\/)" +
      "((([a-zA-Z0-9$-_@.&+!*\"(),])|([a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}))" +
      "(\\:[0-9]{1,5})?" +
      "(\\/.*)?$"
  );

  return pattern.test(url);
};

export default validateUrl;