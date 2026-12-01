document.querySelectorAll("[data-photo-stack]").forEach(function (stack) {
	var photos = stack.dataset.photos.split("|");
	var image = stack.querySelector(".photo-stack-image");
	var status = stack.querySelector(".photo-stack-status");
	var bullets = stack.querySelector(".photo-stack-bullets");
	var currentPhoto = 0;

	function showPhoto(index) {
		currentPhoto = (index + photos.length) % photos.length;
		image.src = photos[currentPhoto];
		image.alt = "Digi32 Dental Lab gallery photo " + (currentPhoto + 1);
		status.textContent = (currentPhoto + 1) + " of " + photos.length;
		bullets.querySelectorAll("button").forEach(function (bullet, bulletIndex) {
			var isActive = bulletIndex === currentPhoto;
			bullet.classList.toggle("is-active", isActive);
			bullet.setAttribute("aria-pressed", isActive);
		});
	}

	photos.forEach(function (_, index) {
		var bullet = document.createElement("button");
		bullet.type = "button";
		bullet.setAttribute("aria-label", "Show photo " + (index + 1));
		bullet.addEventListener("click", function () {
			showPhoto(index);
		});
		bullets.appendChild(bullet);
	});

	stack.querySelector("[data-previous]").addEventListener("click", function () {
		showPhoto(currentPhoto - 1);
	});

	stack.querySelector("[data-next]").addEventListener("click", function () {
		showPhoto(currentPhoto + 1);
	});

	showPhoto(0);
});
