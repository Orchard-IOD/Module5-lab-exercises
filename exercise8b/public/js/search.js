// search functionality
// ====================

// get search term
// ===============

function searchItem(event) {
  // prevent default form action
  event.preventDefault();
  
  // get value from search input
  const term = event.target.search.value.trim();
  if (!term) return;

  // generate query
  const query = `?search=${encodeURIComponent(term)}`; 
  // use encodeURIComponent to replace chars that arn't allowed in urls with %equivs

  // send generated query to renderData()
  renderData(query);

  // clear search input
  document.querySelector(".search").value = "";
}


