require("./style.css");

const ImageCarousel = (function () {
	const createCarousel = function (HTMLElementToInsertInto, slideTemplates) {
		// Safety checks
		if (typeof HTMLElementToInsertInto !== "string") {
			throw Error("HTMLElementToInsertInto argument should be of type string");
		}

		if (
			!Array.isArray(slideTemplates) ||
			Object.keys(slideTemplates).length === 0
		) {
			throw Error("slideTemplates must be a non-empty array");
		}

		// State
		let slideIndex = 0;
		const numberOfSlides = slideTemplates.length;

		const createSlide = function (slideTemplate) {
			const img = document.createElement("img");
			img.src = slideTemplate.imageUrl;
			img.alt = slideTemplate.imageAltDescription ?? "";

			return img;
		};

		// Functions
		const autoplay = function () {
			setInterval(next, 5000);
		};

		const updateCarouselDisplay = function () {
			slideContainer.style.left = `${slideIndex * -100}%`;
			highlightSlideWithIndex(slideIndex);
		};

		const next = function () {
			if (slideIndex < numberOfSlides - 1) {
				slideIndex += 1;
			} else {
				slideIndex = 0; // Roll over to first slide after reaching the final slide
			}

			updateCarouselDisplay();
		};

		const prev = function () {
			if (slideIndex > 0) {
				slideIndex -= 1;
			} else {
				slideIndex = numberOfSlides - 1; // Roll over to final slide after reaching the first slide
			}

			updateCarouselDisplay();
		};

		const goToSlide = function (index) {
			slideIndex = index;
			updateCarouselDisplay();
		};

		const initPagination = function () {
			paginationContainer.textContent = ""; // Remove any existing pagination circles

			for (let index = 0; index < numberOfSlides; index++) {
				const paginationCircle = document.createElement("button");
				paginationCircle.dataset.slideIndex = index;
				paginationContainer.append(paginationCircle);
			}

			// Enable users to click the pagination circle to jump to the correct slide
			paginationContainer.addEventListener("click", (event) => {
				if (event.target.matches("button")) {
					const clickedIndex = parseInt(event.target.dataset.slideIndex);
					goToSlide(clickedIndex, slideContainer, paginationContainer);
				}
			});

			highlightSlideWithIndex(slideIndex, paginationContainer);
		};

		const highlightSlideWithIndex = function (index) {
			paginationContainer.querySelectorAll("button").forEach((circle) => {
				circle.classList.remove("currentPage");
			}); // Remove any existing pagination highlights

			const paginationCircleToHighlight = paginationContainer.querySelector(
				`[data-slide-index="${index}"]`
			);
			paginationCircleToHighlight.classList.add("currentPage");
		};

		// Set up the structure of the carousel
		const carouselContainer = document.createElement("div");
		carouselContainer.classList.add("carousel");

		const controlsContainer = document.createElement("div");
		controlsContainer.classList.add("controls");

		const slideContainer = document.createElement("div");
		slideContainer.classList.add("slides");

		const paginationContainer = document.createElement("div");
		paginationContainer.classList.add("pagination");

		// Create previous + next buttons and append to the controls container
		const prevButton = document.createElement("button");
		prevButton.textContent = "⏴";
		prevButton.classList.add("prev");

		const nextButton = document.createElement("button");
		nextButton.textContent = "⏵";
		nextButton.classList.add("next");

		controlsContainer.append(prevButton, nextButton);

		// Add event listeners to previous and next buttons
		controlsContainer.addEventListener("click", (event) => {
			if (event.target.matches(".prev")) prev();
			if (event.target.matches(".next")) next();
		});

		// Create the slides and append to the slide container
		for (let i = 0; i < slideTemplates.length; i++) {
			const slide = createSlide(slideTemplates[i]);
			slideContainer.append(slide);
		}

		// Append child containers to main carousel container
		carouselContainer.append(
			controlsContainer,
			slideContainer,
			paginationContainer
		);

		// Insert into the specified HTML element
		const element = document.querySelector(HTMLElementToInsertInto);
		element.append(carouselContainer);

		// Initialize
		initPagination();
		autoplay();
	};

	return { createCarousel };
})();

ImageCarousel.createCarousel("#img-carousel", [
	{
		imageUrl:
			"https://upload.wikimedia.org/wikipedia/commons/c/c8/Altja_j%C3%B5gi_Lahemaal.jpg",
	},
	{
		imageUrl:
			"https://img.freepik.com/free-photo/green-trees-near-body-water-daytime_395237-20.jpg",
	},
	{
		imageUrl:
			"https://img.freepik.com/free-photo/waterfall-chae-son-national-park-lampang-thailand_554837-639.jpg?semt=ais_hybrid&w=740&q=80",
		imageAltDescription: "waterfall",
	},
	{
		imageUrl:
			"https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg",
	},
]);
