// Sidebar toggle
document.getElementById("toggleSidebar").onclick = function() {
  document.getElementById("sidebar").classList.toggle("active");
};

// Dark mode
document.getElementById("darkModeToggle").onclick = function() {
  document.body.classList.toggle("dark-mode");
};

// Table search
document.getElementById("searchInput").addEventListener("keyup", function() {
  let filter = this.value.toLowerCase();
  let rows = document.querySelectorAll("#tableBody tr");

  rows.forEach(row => {
    row.style.display = row.innerText.toLowerCase().includes(filter) ? "" : "none";
  });
});

// Charts

new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun"],
    datasets: [{
      label: "Revenue",
      data: [12000,19000,30000,25000,32000,40000],
      borderColor: "#6a11cb",
      backgroundColor: "rgba(106,17,203,0.2)",
      fill: true
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun"],
    datasets: [{
      label: "Sales",
      data: [30,50,70,60,90,100],
      backgroundColor: "#ff4b2b"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

new Chart(document.getElementById("doughnutChart"), {
  type: "doughnut",
  data: {
    labels: ["Desktop","Mobile","Tablet"],
    datasets: [{
      data: [55,35,10],
      backgroundColor: ["#00c6ff","#f7971e","#ff6a00"]
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});
