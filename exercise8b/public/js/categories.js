// display category 
// ================

const displayCategory = (cat) => {
  // generate query 
  const query = cat === "all" ? "" : `?category=${cat}`;
  // send generated query to renderData()
  renderData(query);
};

