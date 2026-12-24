fetch("html/portfolio.html")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not load portfolio: ${response.status}");
    }
    return response.text();
  })
  .then((html) => {
    document.getElementById("portfolio").innerHTML = html;
  })
  .catch((error) => console.error(error));
