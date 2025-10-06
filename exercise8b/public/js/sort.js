// sort functionality
// ====================

// sort items from frontend
// ========================

const sortItems = (sortType) => {
  // get currently visible items
  const items = itemDisplayStore.get();

  // use spread operator to copy all
  // elements of items into a new array.
  let sorted = [...items];

  // check value of sortType
  if (sortType === "pa") sorted.sort((a, b) => a.price - b.price);
  else if (sortType === "pd") sorted.sort((a, b) => b.price - a.price);
  else if (sortType === "ttaz") sorted.sort((a, b) => a.title.localeCompare(b.title));
  else if (sortType === "ttza") sorted.sort((a, b) => b.title.localeCompare(a.title));

  // clear item-container
  const container = document.getElementById("item-container");
  container.innerHTML = "";

  // shorthand version to
  // re-render sorted items
  // call addItem for each item
  sorted.forEach(addItem);

  // update display store in closure
  itemDisplayStore.update(sorted);
};


