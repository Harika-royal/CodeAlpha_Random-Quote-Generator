const quotes = [
  {
    text: "The purpose of art is washing the dust of daily life off our souls.",
    author: "Pablo Picasso"
  },
  {
    text: "Every artist dips his brush in his own soul, and paints his own nature into his pictures.",
    author: "Henry Ward Beecher"
  },
  {
    text: "Art enables us to find ourselves and lose ourselves at the same time.",
    author: "Thomas Merton"
  },
  {
    text: "Creativity takes courage.",
    author: "Henri Matisse"
  },
  {
    text: "The job of the artist is always to deepen the mystery.",
    author: "Francis Bacon"
  },
  {
    text: "Art is not what you see, but what you make others see.",
    author: "Edgar Degas"
  },
  {
    text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
    author: "Ralph Waldo Emerson"
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius"
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "In three words I can sum up everything I've learned about life: it goes on.",
    author: "Robert Frost"
  },
  {
    text: "Get busy living or get busy dying.",
    author: "Stephen King"
  },
  {
    text: "You only live once, but if you do it right, once is enough.",
    author: "Mae West"
  },
  {
    text: "The two most important days in your life are the day you are born and the day you find out why.",
    author: "Mark Twain"
  },
  {
    text: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford"
  },
  {
    text: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    text: "The best time to plant a tree was twenty years ago. The second best time is now.",
    author: "Chinese Proverb"
  },
  {
    text: "Out of the crooked timber of humanity, no straight thing was ever made.",
    author: "Immanuel Kant"
  }
];

let currentIndex = -1;

function getRandomIndex() {
  if (quotes.length === 1) return 0;
  let next;
  do {
    next = Math.floor(Math.random() * quotes.length);
  } while (next === currentIndex);
  return next;
}

function displayQuote() {
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");
  const frame = document.getElementById("quote-frame");

  frame.classList.remove("visible");

  setTimeout(function () {
    currentIndex = getRandomIndex();
    var quote = quotes[currentIndex];
    quoteText.textContent = "\u201C" + quote.text + "\u201D";
    quoteAuthor.textContent = "\u2014 " + quote.author;
    frame.classList.add("visible");
  }, 350);
}

document.getElementById("new-quote-btn").addEventListener("click", displayQuote);

window.addEventListener("DOMContentLoaded", function () {
  displayQuote();
});
