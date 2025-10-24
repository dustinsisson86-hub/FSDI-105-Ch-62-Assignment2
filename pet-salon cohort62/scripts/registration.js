
// Pet constructor function
function Pet(name, age, gender, breed, service, type) {
  this.name = name;
  this.age = age;
  this.gender = gender;
  this.breed = breed;
  this.service = service;
  this.type = type;
}

// Creates pets using the constructor
const max = new Pet("Max", 5, "Male", "Bulldog", "Grooming", "Dog");
const lucy = new Pet("Lucy", 3, "Female", "Poodle", "Nail Trim", "Dog");
const missy = new Pet("Missy", 2, "Male", "Beagle", "Bath", "Dog");

// Stores pets in an array  
 const registeredPets = [max, lucy, missy];

// Function to display total number of pets
function displayPetCount() {
  const countElement = document.getElementById("pet-count");
  countElement.textContent = registeredPets.length;
}

// Function that displays pets in a table row
function addPetRowToTable(pet, index) {
  const tableBody = document.getElementById("pet-table-body");

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${pet.name}</td>
    <td>${pet.age}</td>
    <td>${pet.gender}</td>
    <td>${pet.breed}</td>
    <td>${pet.service}</td>
    <td>${pet.type}</td>
  `;

  tableBody.appendChild(row);
}

//displays all pets in the table and loops thru the array
function displayAllPets() {
  const tableBody = document.getElementById("pet-table-body");
  tableBody.innerHTML = ""; 

  for (let i = 0; i < registeredPets.length; i++) {
    addPetRowToTable(registeredPets[i], i); 
  }
}
  
// Function to calculate average age
function displayAverageAge() {
  let totalAge = 0;

  for (let i = 0; i < registeredPets.length; i++) {
    totalAge += registeredPets[i].age;
  }

  const average = totalAge / registeredPets.length;

  // Round to 1 decimal and show it on the page
  document.getElementById("average-age").textContent = average.toFixed(1);
}

// Handle form submission to register a new pet
document.getElementById("pet-form").addEventListener("submit", function (e) {
  e.preventDefault(); 

  // Get values from the form
  const name = document.getElementById("name").value;
  const age = parseInt(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const breed = document.getElementById("breed").value;
  const service = document.getElementById("service").value;
  const type = document.getElementById("type").value;

  // Create a new pet using the constructor
  const newPet = new Pet(name, age, gender, breed, service, type);

  // Add the new pet to the array
  registeredPets.push(newPet);

  // Display the new pet in the table
  addPetRowToTable(newPet);

  // Update stats
  displayPetCount();
  displayAverageAge();

  // Clear the form
  document.getElementById("pet-form").reset();
});


//  displays functions when the page loads
window.onload = function () {
  displayPetCount();
  displayAllPets();
  displayAverageAge();
};


