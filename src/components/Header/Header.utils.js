export const convertToPath = (page) => {
  return "/" + page.toLowerCase().replaceAll(" ", "-");
};
