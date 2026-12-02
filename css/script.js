/*
Author: Arion Thomas
File Name: script.js
*/

// Hamburger menu onclick function
function toggleMenu(event) {

	event.preventDefault();

	// Get navigation links
	const navLinks = document.getElementById("nav-links");

	// Open and close the menu
	navLinks.classList.toggle("show-menu");

}
