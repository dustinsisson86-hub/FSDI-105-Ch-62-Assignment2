
//service data object
const serviceData = {
  Grooming: {
    description: "A full grooming experience including a gentle bath, blow-dry, haircut, brushing, ear cleaning, and optional bow or bandana. Perfect for keeping your pet clean, stylish, and comfortable.",
    price: "40.00",
    image: "images/grooming.jpg"
  },
  Bath: {
    description: "A soothing bath using pet-safe shampoo and conditioner, followed by towel drying and a light brushing. Ideal for freshening up your pet between grooming appointments.",
    price: "25.00",
    image: "images/bath.jpg"
  },
  NailTrim: {
    description: "Professional nail trimming to prevent overgrowth and discomfort. Includes paw pad check and optional paw balm for hydration and protection.",
    price: "15.00",
    image: "images/nail clipping.jpg"
  },
  Vaccination: {
    description: "Core vaccinations for dogs and cats, administered by certified staff. Includes rabies, distemper, parvovirus, and feline leukemia depending on pet type and age.",
    price: "30.00",
    image: "images/vaccina.jpg"
  }
};

function displayServiceCards() {
  const container = $("#servicesContainer");
  container.empty();

  for (let key in serviceData) {
    const service = serviceData[key];
    const card = `
      <div class="card" style="max-width: 400px; border: 1px solid #ccc; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
        <img src="${service.image}" alt="${key}" style="width: 100%; height: 200px; object-fit: cover;">
        <div style="padding: 15px;">
          <h3 style="margin-bottom: 10px;">${key}</h3>
          <p style="margin-bottom: 8px;">${service.description}</p>
          <p><strong>Price:</strong> $${service.price}</p>
        </div>
      </div>
    `;
    container.append(card);
  }
}



// Constructor that creates a new service function when service is registered
function Service(type, description, price) {
  this.type = type;
  this.description = description;
  this.price = price;
}

// Update description and price when dropdown changes
$("#serviceType").change(function () {
  let selected = $(this).val();           
  $("#serviceType").css("border", "");

  //when a service is selected updates the description and price
  if (selected && serviceData[selected.replace(" ", "")]) {
    let data = serviceData[selected.replace(" ", "")];
    $("#serviceDescription").val(data.description);
    $("#servicePrice").val(data.price);
  } else {
    $("#serviceDescription").val("");
    $("#servicePrice").val("");
  }
});
console.log(serviceData)
// Register button  runs when register service button is clicked
$("#registerBtn").click(function () {
  let type = $("#serviceType").val();
  let description = $("#serviceDescription").val();
  let price = $("#servicePrice").val();
  let isValid = true;

  // Reset borders
  $("#serviceType").css("border", "");

  // Validate if service was selected
  if (type === "") {
    $("#serviceType").css("border", "2px solid red");
    isValid = false;
  }
// if valid ,create new service object and resets the form
  if (isValid) {
    let newService = new Service(type, description, price);
    console.log("Service registered:", newService);

    // Resets form
    $("#serviceForm")[0].reset();
    $("#serviceDescription, #servicePrice").val("");
    $("#serviceType").css("border", "");
  }
});
$(document).ready(function () {
  displayServiceCards(); 
});

$("#registerBtn").click(function () {
  // form logic
});

