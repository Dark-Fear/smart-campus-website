// Directory page: fictional campus offices with live search (Module 1)

const offices = [
  { name: "Admissions Office",        building: "Admin Block",       phone: "061-5000101", email: "admissions@campus.example" },
  { name: "Registrar Office",         building: "Admin Block",       phone: "061-5000102", email: "registrar@campus.example" },
  { name: "Examination Department",   building: "Admin Block",       phone: "061-5000103", email: "exams@campus.example" },
  { name: "Accounts and Fee Office",  building: "Admin Block",       phone: "061-5000104", email: "accounts@campus.example" },
  { name: "Central Library",          building: "Library Building",  phone: "061-5000110", email: "library@campus.example" },
  { name: "IT Help Desk",             building: "Computer Block",    phone: "061-5000120", email: "ithelp@campus.example" },
  { name: "Computer Science Department", building: "Computer Block", phone: "061-5000121", email: "cs@campus.example" },
  { name: "Data Science Department",  building: "Computer Block",    phone: "061-5000122", email: "ds@campus.example" },
  { name: "Business School Office",   building: "Management Block",  phone: "061-5000130", email: "business@campus.example" },
  { name: "Student Affairs",          building: "Student Center",    phone: "061-5000140", email: "studentaffairs@campus.example" },
  { name: "Career Services",          building: "Student Center",    phone: "061-5000141", email: "careers@campus.example" },
  { name: "Transport Office",         building: "Main Gate",         phone: "061-5000150", email: "transport@campus.example" },
  { name: "Medical Center",           building: "Health Block",      phone: "061-5000160", email: "medical@campus.example" },
  { name: "Security Office",          building: "Main Gate",         phone: "061-5000170", email: "security@campus.example" },
  { name: "Sports Department",        building: "Sports Complex",    phone: "061-5000180", email: "sports@campus.example" },
  { name: "Cafeteria Management",     building: "Student Center",    phone: "061-5000190", email: "cafeteria@campus.example" }
];

const tableBody = document.getElementById("directoryBody");
const searchBox = document.getElementById("searchBox");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

// Build the table rows for whichever offices we pass in
function showOffices(list) {
  tableBody.innerHTML = "";

  list.forEach(function (office) {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + office.name + "</td>" +
      "<td>" + office.building + "</td>" +
      '<td><a href="tel:' + office.phone + '">' + office.phone + "</a></td>" +
      '<td><a href="mailto:' + office.email + '">' + office.email + "</a></td>";
    tableBody.appendChild(row);
  });

  resultCount.textContent = "Showing " + list.length + " of " + offices.length + " offices";
  noResults.classList.toggle("d-none", list.length > 0);
}

// Keep only the offices whose text contains what the user typed
function searchOffices() {
  const text = searchBox.value.trim().toLowerCase();

  const matches = offices.filter(function (office) {
    const everything = (office.name + " " + office.building + " " + office.phone + " " + office.email).toLowerCase();
    return everything.includes(text);
  });

  showOffices(matches);
}

searchBox.addEventListener("input", searchOffices);
// If we arrived from the Home page search, use that word
const startWord = new URLSearchParams(window.location.search).get("q");
if (startWord) { searchBox.value = startWord; }
searchOffices();  // shows every office when the box is empty
