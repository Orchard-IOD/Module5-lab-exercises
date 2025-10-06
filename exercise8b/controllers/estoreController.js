const path = require('path')
const axios = require('axios')

// Serve homepage (front-end)
const homepage = (req, res) => {
    res.sendFile(path.join(__dirname, "../views/index.html"))
}


const getProducts = async (req, res) => {
  try {
    const response = await axios.get("https://fakestoreapi.com/products");
    let data = response.data;

    // Extract query params
    // destructure the possible query params
    // from the req.query object. If query has
    // no keys destructuring has no error just undefined
    const { category, search, sort, order } = req.query;

    // if category create catMap object
    if (category) {
      const catMap = {
        mensclothing: "men's clothing",
        womensclothing: "women's clothing",
        jewelery: "jewelery",
        electronics: "electronics"
      };

      // save category.toLowerCase()
      const mappedCategory = catMap[category.toLowerCase()];

      // filter by category
      if (mappedCategory) {
        data = data.filter(item => item.category === mappedCategory);
      }
    }

    // Search by title
    if (search) {
      const terms = search.toLowerCase().split(" ");
      // data = new array produced from filter
      data = data.filter(item =>
        terms.some(term => item.title.toLowerCase().includes(term))
      );
    }

    // Sort
    // if (sort === "price") {
    //   data = data.sort((a, b) =>
    //     order === "desc" ? b.price - a.price : a.price - b.price
    //   );
    // } else if (sort === "title") {
    //   data = data.sort((a, b) =>
    //     order === "desc"
    //       ? b.title.localeCompare(a.title)
    //       : a.title.localeCompare(b.title)
    //   );
    // } else if (sort === "rating") {
    //   data = data.sort((a, b) =>
    //     order === "desc"
    //       ? b.rating.rate - a.rating.rate
    //       : a.rating.rate - b.rating.rate
    //   );
    // }

    res.json(data);
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};


module.exports = {
    homepage,
    getProducts
}