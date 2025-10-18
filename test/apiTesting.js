fetch('https://www.googleapis.com/books/v1/volumes?q=harry+potter&key=YOUR_API_KEY')
  .then(response => response.json())
  .then(data => {
    console.log(data.items);
  });