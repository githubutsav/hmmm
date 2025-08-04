const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');

allSideMenu.forEach(item=> {
	const li = item.parentElement;

	item.addEventListener('click', function () {
		allSideMenu.forEach(i=> {
			i.parentElement.classList.remove('active');
		})
		li.classList.add('active');
	})
});




// TOGGLE SIDEBAR
const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');

menuBar.addEventListener('click', function () {
	sidebar.classList.toggle('hide');
})







const searchButton = document.querySelector('#content nav form .form-input button');
const searchButtonIcon = document.querySelector('#content nav form .form-input button .bx');
const searchForm = document.querySelector('#content nav form');

searchButton.addEventListener('click', function (e) {
	if(window.innerWidth < 576) {
		e.preventDefault();
		searchForm.classList.toggle('show');
		if(searchForm.classList.contains('show')) {
			searchButtonIcon.classList.replace('bx-search', 'bx-x');
		} else {
			searchButtonIcon.classList.replace('bx-x', 'bx-search');
		}
	}
})





if(window.innerWidth < 768) {
	sidebar.classList.add('hide');
} else if(window.innerWidth > 576) {
	searchButtonIcon.classList.replace('bx-x', 'bx-search');
	searchForm.classList.remove('show');
}


window.addEventListener('resize', function () {
	if(this.innerWidth > 576) {
		searchButtonIcon.classList.replace('bx-x', 'bx-search');
		searchForm.classList.remove('show');
	}
})



const switchMode = document.getElementById('switch-mode');

switchMode.addEventListener('change', function () {
	if(this.checked) {
		document.body.classList.add('dark');
	} else {
		document.body.classList.remove('dark');
	}
})


// JavaScript to handle dynamic calendar rendering
let currentYear = 2024;
let currentMonth = 9; // October (0-indexed for JS)

function daysInMonth(month, year) {
  return new Date(year, month + 1, 0).getDate();
}

function loadCalendarDays(month, year) {
  const calendarBody = document.getElementById('calendarBody');
  const calendarMonth = document.getElementById('calendarMonth');
  
  calendarBody.innerHTML = ''; // Clear previous calendar days

  const firstDay = new Date(year, month).getDay();
  const numDays = daysInMonth(month, year);
  
  // Set the month and year in the header
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  calendarMonth.textContent = `${monthNames[month]} ${year}`;

  let row = document.createElement('tr');
  
  // Add blank days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
	let cell = document.createElement('td');
	row.appendChild(cell);
  }

  // Add actual days of the month
  for (let day = 1; day <= numDays; day++) {
	if (row.children.length === 7) {
	  calendarBody.appendChild(row);
	  row = document.createElement('tr');
	}
	
	let cell = document.createElement('td');
	cell.textContent = day;
	row.appendChild(cell);
  }
  
  // Add the last row if necessary
  if (row.children.length > 0) {
	calendarBody.appendChild(row);
  }
}

function previousMonth() {
  currentMonth--;
  if (currentMonth < 0) {
	currentMonth = 11;
	currentYear--;
  }
  loadCalendarDays(currentMonth, currentYear);
}

function nextMonth() {
  currentMonth++;
  if (currentMonth > 11) {
	currentMonth = 0;
	currentYear++;
  }
  loadCalendarDays(currentMonth, currentYear);
}

// Load the current month on page load
loadCalendarDays(currentMonth, currentYear);
