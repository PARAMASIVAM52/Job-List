let allJobs = [];
let activeFilters = [];

fetch('data.json')
  .then(response => response.json())
  .then(jobs => {
    allJobs = jobs;
    renderJobs(allJobs);
  })
  .catch(error => console.error('Error loading JSON:', error));

function renderJobs(jobs) {
  const container = document.querySelector(".container");
  container.innerHTML = "";

  jobs.forEach(job => {
    const jobDiv = document.createElement("div");
    jobDiv.className = "character-box";

    let roleTag = `<div class="course tag" onclick="addFilter('${job.role}')">${job.role}</div>`;
    let levelTag = `<div class="course tag" onclick="addFilter('${job.level}')">${job.level}</div>`;
    let languageTags = job.languages
      .map(lang => `<div class="course tag" onclick="addFilter('${lang}')">${lang}</div>`)
      .join(" ");

    jobDiv.innerHTML = `
      <div class="img-block">
          <img src=${job.logo} alt="">
      </div>
      <div class="main-data">
          <div class="md-1">
              <h3>${job.company}</h3>
              ${job.new ? '<button class="new">New!</button>' : ''}
              ${job.featured ? '<button class="featured">Featured!</button>' : ''}
          </div>
          <h2>${job.position}</h2>
          <div class="md-2">
              <p>${job.postedAt}</p>
              <p>${job.contract}</p>
              <p>${job.location}</p>
          </div>
      </div>
      <div class="main-right">
          ${roleTag}
          ${levelTag}
          ${languageTags}
      </div>
    `;

    container.appendChild(jobDiv);
  });
}


function addFilter(value) {
  if (!activeFilters.includes(value)) {
    activeFilters.push(value);
  }
  renderFilters();
  filterJobs();
}


function renderFilters() {
  const filterBar = document.getElementById("filter-bar");
  filterBar.style.padding = "1% 4%"
  if (activeFilters.length === 0) {
    filterBar.innerHTML = "";
    return;
  }

  filterBar.innerHTML = activeFilters
    .map(f => `
      <span class="filter-tag">${f}
        <button onclick="removeFilter('${f}')">x</button>
      </span>
    `)
    .join("") + `<a onclick="clearFilters()" class="clear" >Clear</a>`;
}


function removeFilter(value) {
  activeFilters = activeFilters.filter(f => f !== value);
  renderFilters();
  filterJobs();
}


function clearFilters() {
  activeFilters = [];
  renderFilters();
  filterJobs();
}

function filterJobs() {
  const filtered = allJobs.filter(job => {
    let tags = [job.role, job.level, ...job.languages];
    return activeFilters.every(f => tags.includes(f));
  });

  renderJobs(filtered);
}
