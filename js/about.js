fetch("html/about.html")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not load about: ${response.status}");
    }
    return response.text();
  })
  .then((html) => {
    document.getElementById("about").innerHTML = html;
  })
  .catch((error) => console.error(error));
