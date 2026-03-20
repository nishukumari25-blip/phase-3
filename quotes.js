// Array of quotes
let quotes = [
    "Believe in yourself.",
    "Success comes from hard work.",
    "Every day is a second chance.",
    "Dream big and dare to fail.",
    "Consistency is the key to success.",
    "Learn something new every day."
  ];
  
  // Function to generate random quote
  function generateQuote() {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
  }
  