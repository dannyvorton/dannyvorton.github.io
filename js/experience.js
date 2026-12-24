fetch("html/experience.html")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not load experience: ${response.status}");
    }
    return response.text();
  })
  .then((html) => {
    document.getElementById("experience").innerHTML = html;
  })
  .catch((error) => console.error(error));
