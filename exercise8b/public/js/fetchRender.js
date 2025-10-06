// use axios & fetch data from route /api/products
// which is called from estoreRoutes and passed to
// estoreController to call external fakeStore API
// ===============================================

async function fetchData(query) {
  try {
    await delay(500);
    const response = await axios.get(`/api/products/${query}`);
    const data = response.data; // assign response content to variable data
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

// create a delay in JavaScript using Promise
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}


// render fetched data
// ===================
async function renderData(query= "") {
  // get & clear item-container
  document.getElementById("item-container").innerHTML = "";
  
  // fetchData with passed query
  const renderData = await fetchData(query);
  
  // store displayed items from response in closure
  itemDisplayStore.update(renderData);

  // add items with foreach
  renderData.forEach((item) => {
    addItem(item);
  });
}


// initial render of data
// ======================
renderData();

