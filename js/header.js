fetch("html/header.html")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not load header: ${response.status}");
    }
    return response.text();
  })
  .then((html) => {
    document.getElementById("header").innerHTML = html;
  })
  .catch((error) => console.error(error));
