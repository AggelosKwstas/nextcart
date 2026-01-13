export const getVisiblePages = (totalPages, page) => {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i == 1 || i == totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "ellipsis") {
      pages.push("ellipsis");
    }
  }
  return pages;
};
