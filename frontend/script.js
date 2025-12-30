const API_URL = "http://localhost:5000/api/bookings";

const form = document.getElementById("bookingForm");
const tableBody = document.getElementById("bookingTable");
const totalSpan = document.getElementById("total");
const errorMsg = document.getElementById("errorMsg");

const bookingId = document.getElementById("bookingId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const packageSelect = document.getElementById("package");
const personsInput = document.getElementById("persons");

/* PRICE CALCULATION */
function calculateTotal() {
  if (!packageSelect.value || !personsInput.value) {
    totalSpan.innerText = "0";
    return;
  }
  const price = Number(packageSelect.selectedOptions[0].dataset.price);
  totalSpan.innerText = price * personsInput.value;
}

packageSelect.addEventListener("change", calculateTotal);
personsInput.addEventListener("input", calculateTotal);

/* FORM VALIDATION */
function validateForm() {
  errorMsg.innerText = "";

  if (nameInput.value.trim().length < 3) {
    errorMsg.innerText = "Name must have at least 3 characters";
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value)) {
    errorMsg.innerText = "Enter a valid email address";
    return false;
  }

  if (!packageSelect.value) {
    errorMsg.innerText = "Please select a holiday package";
    return false;
  }

  if (personsInput.value < 1) {
    errorMsg.innerText = "Number of persons must be at least 1";
    return false;
  }

  return true;
}

/* CREATE / UPDATE */
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  const price = Number(packageSelect.selectedOptions[0].dataset.price);

  const data = {
    name: nameInput.value,
    email: emailInput.value,
    packageName: packageSelect.value,
    persons: personsInput.value,
    pricePerPerson: price,
    totalPrice: price * personsInput.value
  };

  if (bookingId.value) {
    await fetch(`${API_URL}/${bookingId.value}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  }

  form.reset();
  bookingId.value = "";
  totalSpan.innerText = "0";
  loadBookings();
});

/* READ */
async function loadBookings() {
  const res = await fetch(API_URL);
  const bookings = await res.json();

  tableBody.innerHTML = "";

  bookings.forEach(b => {
    tableBody.innerHTML += `
      <tr>
        <td>${b.name}</td>
        <td>${b.email}</td>
        <td>${b.packageName}</td>
        <td>${b.persons}</td>
        <td>₹${b.totalPrice}</td>
        <td>
          <button class="edit" onclick='editBooking(${JSON.stringify(b)})'>Edit</button>
          <button class="delete" onclick="deleteBooking('${b._id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

/* UPDATE */
function editBooking(b) {
  bookingId.value = b._id;
  nameInput.value = b.name;
  emailInput.value = b.email;
  packageSelect.value = b.packageName;
  personsInput.value = b.persons;
  totalSpan.innerText = b.totalPrice;
}

/* DELETE */
async function deleteBooking(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadBookings();
}

loadBookings();
