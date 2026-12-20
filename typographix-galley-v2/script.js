// Allow for selection of image to trigger model view
const items = document.querySelectorAll('.item');

items.forEach(item => {
  item.title = 'Click to Enlarge';
  item.addEventListener('click', () => {
    const imgSrc = item.querySelector('img').src;
    // Create the model div
    const model = document.createElement('div');
    model.classList.add('model');
    // Create the img element
    const imgElement = document.createElement('img');
    imgElement.src = imgSrc;
    imgElement.alt = 'Enlarged Abstract Image';
    // Append the img element to the model div
    model.appendChild(imgElement);
    // Add the model to the body
    document.body.appendChild(model);
    setTimeout(() => {
      imgElement.classList.add('reveal');
    }, 10);
    // Remove the modal when it's clicked
    model.addEventListener('click', () => {
      imgElement.classList.remove('reveal');
      setTimeout(() => {
        model.remove();
      }, 300);
    });
  });
});

// Function to check if page is scrolled and adjust the logo size
function checkScroll() {
  const navbar = document.getElementById('navbar');
  const logo = document.getElementById('logo');
  let scrollPosition = window.scrollY;

  // Add/remove 'scrolled' class based on scroll position
  if (scrollPosition > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Calculate new font size based on scroll position
  let newSize = 3 - (scrollPosition * 0.03); // Decrease by 0.03 rem for every 1px scrolled

  // Clamping the font size between 1.5rem and 3rem
  newSize = Math.max(1.5, newSize);
  newSize = Math.min(3, newSize);

  logo.style.fontSize = newSize + 'rem';
}

// Event Listener for scroll event
window.addEventListener('scroll', checkScroll);