document.addEventListener('DOMContentLoaded', function () {
  const salon = {
    name: "",
    phone: "123-456-7890",
    address: {
      street: "123 Pet Lane",
      city: "Venus",
      state: "TX",
      zipcode: "76084",
    },
    hours: {
      open: "9:00 AM",
      close: "6:00 PM"
    }
  };

  document.getElementById("salon-info").innerHTML = `
    <div class="card shadow-sm mb-4">
      <div class="card-body">
        <h2 class="card-title">${salon.name}</h2>
        <p>${salon.address.street}, ${salon.address.city}, ${salon.address.state} ${salon.address.zipcode}</p>
        <p><strong>Phone:</strong> ${salon.phone}</p>
        <p><strong>Hours:</strong> ${salon.hours.open} – ${salon.hours.close}</p>
      </div>
    </div>
  `;

  const toggleButton = document.getElementById('darkModeToggle');
  toggleButton.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');

    const navbar = document.querySelector('.navbar');
    if (navbar) navbar.classList.toggle('dark-mode');

    const main = document.querySelector('main');
    if (main) main.classList.toggle('dark-mode');

    const testimonials = document.querySelector('.testimonials');
    if (testimonials) testimonials.classList.toggle('dark-mode');

    document.querySelectorAll('.review-card, .card, h1, h2, h3, p, span').forEach(el => {
      el.classList.toggle('dark-mode');
    });

    const icon = this.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
      icon.classList.replace('fa-moon', 'fa-sun');
      this.classList.replace('btn-outline-dark', 'btn-outline-light');
    } else {
      icon.classList.replace('fa-sun', 'fa-moon');
      this.classList.replace('btn-outline-light', 'btn-outline-dark');
    }
  });
});
