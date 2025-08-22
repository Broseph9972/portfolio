/* Basic JavaScript for the portfolio template */

document.addEventListener('DOMContentLoaded', function() {
  // Get all timeline items
  const timelineItems = document.querySelectorAll('#timeline ul li');
  
  timelineItems.forEach(item => {
    item.addEventListener('click', function() {
      // Toggle active class for visual feedback
      this.classList.toggle('active');
      // You could extend this to show more details about the year if available
      console.log(`Timeline item for year ${this.dataset.year} clicked`);
    });
  });

  // Example: Log that the page is fully loaded
  console.log('Portfolio page loaded successfully!');
});
