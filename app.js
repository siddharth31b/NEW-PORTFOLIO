const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
const header = document.querySelector('.header.container');

hamburger.addEventListener('click', () => {
	hamburger.classList.toggle('active');
	mobile_menu.classList.toggle('active');
});

document.addEventListener('scroll', () => {
	var scroll_position = window.scrollY;
	if (scroll_position > 250) {
		header.style.backgroundColor = '#29323c';
	} else {
		header.style.backgroundColor = 'transparent';
	}
});

// Fetch projects from backend and update the project section
async function fetchProjects() {
  try {
    const response = await fetch('http://localhost:5000/api/projects');
    if (!response.ok) {
      throw new Error('Failed to fetch projects');
    }
    const projects = await response.json();
    updateProjectSection(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    // Optionally, show an error message in the UI
  }
}

function updateProjectSection(projects) {
  const projectItems = document.querySelectorAll('.project-item');
  projects.forEach((project, index) => {
    if (index < projectItems.length) {
      const item = projectItems[index];
      const title = item.querySelector('h1');
      const description = item.querySelector('p');
      const link = item.querySelector('.cta');
      const img = item.querySelector('img');

      if (title) title.textContent = project.title || title.textContent;
      if (description) description.textContent = project.description || description.textContent;
      if (link && project.githubUrl) link.href = project.githubUrl;
      if (img && project.imageUrl) img.src = project.imageUrl;
    }
  });
}

// Call fetchProjects when the page loads
document.addEventListener('DOMContentLoaded', fetchProjects);

menu_item.forEach((item) => {
	item.addEventListener('click', () => {
		hamburger.classList.toggle('active');
		mobile_menu.classList.toggle('active');
	});
});
