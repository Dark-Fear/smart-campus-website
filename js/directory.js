// Directory page: Air University Multan Campus offices with live search (Module 1)

const offices = [
  { name: "Admissions Office", building: "Admin Block", phone: "061-4508500 (Ext. 520)", email: "admissions@aumc.edu.pk" },
  { name: "Computer Science Department", building: "Computer Block", phone: "061-4508500 (Ext. 570)", email: "raheela.aslam@aumc.edu.pk" },
  { name: "Business Administration Department", building: "Management Block", phone: "061-4508500 (Ext. 555)", email: "amaila.shafiq@aumc.edu.pk" },
  { name: "Mathematics & Basic Sciences", building: "Academic Block", phone: "061-4508500 (Ext. 582)", email: "pa.hodmath@aumc.edu.pk" },
  { name: "Main Campus Helpline & Reception", building: "Main Gate / Admin Block", phone: "061-4508500 / 0336-7943075", email: "admissions@aumc.edu.pk" },
  { name: "Registrar Office [Sample]", building: "Admin Block", phone: "061-4508500 (Ext. 510)", email: "registrar.sample@aumc.edu.pk" },
  { name: "Examination Department [Sample]", building: "Admin Block", phone: "061-4508500 (Ext. 530)", email: "exams.sample@aumc.edu.pk" },
  { name: "Accounts and Fee Office [Sample]", building: "Admin Block", phone: "061-4508500 (Ext. 515)", email: "accounts.sample@aumc.edu.pk" },
  { name: "Central Library [Sample]", building: "Library Building", phone: "061-4508500 (Ext. 540)", email: "library.sample@aumc.edu.pk" },
  { name: "IT Help Desk [Sample]", building: "Computer Block", phone: "061-4508500 (Ext. 575)", email: "ithelp.sample@aumc.edu.pk" },
  { name: "Data Science Lab & Advising [Sample]", building: "Computer Block", phone: "061-4508500 (Ext. 572)", email: "ds.sample@aumc.edu.pk" },
  { name: "Student Affairs [Sample]", building: "Student Center", phone: "061-4508500 (Ext. 560)", email: "studentaffairs.sample@aumc.edu.pk" },
  { name: "Career Services [Sample]", building: "Student Center", phone: "061-4508500 (Ext. 565)", email: "careers.sample@aumc.edu.pk" },
  { name: "Transport Office [Sample]", building: "Main Gate", phone: "0336-7943075", email: "transport.sample@aumc.edu.pk" },
  { name: "Medical Center [Sample]", building: "Health Block", phone: "061-4508500 (Ext. 588)", email: "medical.sample@aumc.edu.pk" },
  { name: "Security & Sports Desk [Sample]", building: "Main Gate", phone: "061-4508500 (Ext. 592)", email: "security.sample@aumc.edu.pk" }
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
      '<td><a href="tel:' + office.phone.split("/")[0].replace(/[^0-9+]/g, "") + '">' + office.phone + "</a></td>" +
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