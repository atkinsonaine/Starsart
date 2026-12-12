(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scriptUrl = document.currentScript.src;
  const slideshowToggle = document.querySelector(".slideshow-toggle");
  const slideshowTimerUpdates = [];
  let manuallyPaused = false;

  const updateSlideshowButton = () => {
    if (!slideshowToggle) return;

    slideshowToggle.disabled = prefersReducedMotion.matches;
    slideshowToggle.textContent = prefersReducedMotion.matches
      ? "Slideshows paused (reduced motion)"
      : manuallyPaused
        ? "Resume all slideshows"
        : "Pause all slideshows";
  };

  if (slideshowToggle) {
    slideshowToggle.addEventListener("click", () => {
      manuallyPaused = !manuallyPaused;
      slideshowTimerUpdates.forEach((updateTimer) => updateTimer());
      updateSlideshowButton();
    });
  }

  prefersReducedMotion.addEventListener("change", () => {
    slideshowTimerUpdates.forEach((updateTimer) => updateTimer());
    updateSlideshowButton();
  });

  function startSlideshow(image, slides, interval) {
    if (!image) return;

    let currentSlide = 0;
    let timer = null;

    const showNextSlide = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      image.src = new URL(slides[currentSlide].src, scriptUrl).href;
      image.alt = slides[currentSlide].alt;
    };

    const updateTimer = () => {
      const shouldRun = !prefersReducedMotion.matches && !manuallyPaused;

      if (shouldRun && timer === null) {
        timer = window.setInterval(showNextSlide, interval);
      } else if (!shouldRun && timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    slideshowTimerUpdates.push(updateTimer);
    updateTimer();
  }

  updateSlideshowButton();

  startSlideshow(
    document.getElementById("about-slideshow"),
    [
      { src: "images/artist-photos/aine.jpg", alt: "Aine, the artist" },
      { src: "images/artist-photos/art-slide.jpg", alt: "Aine in hometown" },
      { src: "images/artist-photos/aine-slide-2.png", alt: "Aine outdoors" },
    ],
    3000
  );

  const petSlideshows = [
    {
      id: "pet-photography-slideshow",
      slides: [
        { src: "images/pet-photos/kilo-grey-black-bandana.jpg", alt: "Kilo, the black and white chihuahua posing with a grey and black bandana outside" },
        { src: "images/pet-photos/kilo-red-bandanna.jpg", alt: "Kilo, the black and white chihuahua posing with a red, orange, and black bandana outside" },
        { src: "images/pet-photos/kilo-cactus.jpg", alt: "Kilo, the black and white chihuahua posing next to a cactus outside" },
        { src: "images/pet-photos/kilo-bow.jpg", alt: "Kilo, the black and white chihuahua posing with a bow outside" },
      ],
    },
    {
      id: "nita-photography-slideshow",
      slides: [
        { src: "images/pet-photos/nita-layingdown.jpg", alt: "Nita a pitbull mix laying down outdoors posing for aclose up shot" },
        { src: "images/pet-photos/nita-highfive.jpg", alt: "Nita a pitbull mixgiving a high five" },
        { src: "images/pet-photos/nita-in-nature.jpg", alt: "Nita a pitbull mix enjoying a mountain view posing for a photo" },
        { src: "images/pet-photos/nita-laping-water.jpg", alt: "Nita lapping water" },
        { src: "images/pet-photos/nita-with-portrait.jpg", alt: "Nita a pitbull mix with kilo a black and white chihuahua beside a portrait canvas" },
      ],
    },
    {
      id: "mercy-photography-slideshow",
      slides: [
        { src: "images/pet-photos/mercy-in-grass.jpg", alt: "Mercy, the pitbull dog posing for a photo in the grass" },
        { src: "images/pet-photos/mercy-on-beach.jpg", alt: "Mercy, the pitbull dog posing for a photo on the beach" },
        { src: "images/pet-photos/mercy-playing.jpg", alt: "Mercy, the pitbull dog playing with a toy with her puppy" },
      ],
    },
    {
      id: "philly-photography-slideshow",
      slides: [
        { src: "images/pet-photos/philly-with-ball.jpg", alt: "Philly a pitbull mix playing fetch with a ball" },
        { src: "images/pet-photos/philly-star.jpg", alt: "Philly a pitbull mix wearing a star bandana" },
        { src: "images/pet-photos/philly-on-rock.jpg", alt: "Philly a pitbull mix posing for a photo on a rock" },
        { src: "images/pet-photos/philly.jpg", alt: "Philly outdoors" },
      ],
    },
    {
      id: "papi-photography-slideshow",
      slides: [
        { src: "images/pet-photos/papi-in-bushes2.jpg", alt: "Papi a brown chihuahua in the bushes wearing bandana" },
        { src: "images/pet-photos/papi-in-red-bandana.jpg", alt: "Papi a brown chihuahuawearing a red lion king  bandana" },
        { src: "images/pet-photos/papi-in-bushes.jpg", alt: "Papi a brown chihuahua posing for a photo in the bushes" },
        { src: "images/pet-photos/papi-with-brownbandana.jpg", alt: "Papi a brown chihuahua outdoors" },
      ],
    },
    {
      id: "puppies-photography-slideshow",
      slides: [
        { src: "images/pet-photos/puppy-philly1.jpg", alt: "Philly a tiny white with blue patches pitbull mix puppy outside on a rock posing for a photo at burney falls" },
        { src: "images/pet-photos/puppy-philly2.jpg", alt: "Philly a tiny white with blue patches pitbull mix puppy outside on a rock posing for a photo at burney falls" },
        { src: "images/pet-photos/puppy-philly3.jpg", alt: "Philly a white with blue patches pitbull mix puppy resting on a rock posing for a photo at burney falls" },
        { src: "images/pet-photos/kiba.jpg", alt: "Kiba a German Shepherd puppy outdoors in the grass posing for a photo" },
        { src: "images/pet-photos/lilbit1.jpg", alt: "Lil Bit a tiny grey pitbull puppy with a pink ribbon outdoors posing for a photo" },
        { src: "images/pet-photos/lilbit2.jpg", alt: "Lil Bit a tiny grey pitbull puppy with a pink ribbon outdoors posing for a photo" },
        { src: "images/pet-photos/copper1.jpg", alt: "Copper a tiny black pitbull puppy outdoors posing for a photo" },
        { src: "images/pet-photos/copper2.jpg", alt: "Copper a tiny black pitbull puppy outdoors posing for a photo" },
      ],
    },
  ];

  petSlideshows.forEach(({ id, slides }) => {
    startSlideshow(document.getElementById(id), slides, 5000);
  });

  const petFactButton = document.getElementById("pet-fact-button");
  const petFact = document.getElementById("pet-fact");
  const petFacts = [
    "Kilo loves wearing bandanas.",
    "Nita knows how to give a high five.",
    "Philly enjoys playing fetch.",
    "Papi likes exploring outside.",
  ];
  let currentPetFact = 0;

  if (petFactButton && petFact) {
    petFactButton.addEventListener("click", () => {
      currentPetFact = (currentPetFact + 1) % petFacts.length;
      petFact.textContent = petFacts[currentPetFact];
    });
  }

  const favoriteAnimalForm = document.getElementById("favorite-animal-form");
  const favoriteAnimalInput = document.getElementById("favorite-animal-input");
  const favoriteAnimalPreview = document.getElementById("favorite-animal-preview");
  const favoriteAnimalList = document.getElementById("favorite-animal-list");
  const favoritesEmptyMessage = document.getElementById("favorites-empty");

  if (
    favoriteAnimalForm &&
    favoriteAnimalInput &&
    favoriteAnimalPreview &&
    favoriteAnimalList &&
    favoritesEmptyMessage
  ) {
    favoriteAnimalInput.addEventListener("input", () => {
      const favoriteAnimal = favoriteAnimalInput.value.trim();
      const hasFavoriteAnimal = favoriteAnimal.length > 0;

      favoriteAnimalPreview.classList.toggle("has-favorite", hasFavoriteAnimal);
      favoriteAnimalPreview.textContent = hasFavoriteAnimal
        ? `Your favorite animal is ${favoriteAnimal}.`
        : "Your favorite animal will appear here.";
      favoriteAnimalInput.setCustomValidity("");
    });

    favoriteAnimalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const favoriteAnimal = favoriteAnimalInput.value.trim();

      if (!favoriteAnimal) {
        favoriteAnimalInput.setCustomValidity("Enter a favorite animal.");
        favoriteAnimalInput.reportValidity();
        return;
      }

      const listItem = document.createElement("li");
      const animalName = document.createElement("span");
      const removeButton = document.createElement("button");

      animalName.textContent = favoriteAnimal;
      removeButton.className = "favorite-remove";
      removeButton.type = "button";
      removeButton.textContent = "Remove";
      removeButton.setAttribute("aria-label", `Remove ${favoriteAnimal}`);
      removeButton.addEventListener("click", () => {
        listItem.remove();
        favoritesEmptyMessage.hidden = favoriteAnimalList.children.length > 0;
      });

      listItem.appendChild(animalName);
      listItem.appendChild(removeButton);
      favoriteAnimalList.appendChild(listItem);
      favoritesEmptyMessage.hidden = true;
      favoriteAnimalInput.value = "";
      favoriteAnimalInput.dispatchEvent(new Event("input", { bubbles: true }));
      favoriteAnimalInput.focus();
    });
  }

  const contactForm = document.querySelector(".contact-page form");
  const contactStatus = document.getElementById("form-status");

  if (contactForm && contactStatus) {
    const fields = [
      { input: contactForm.elements.namedItem("name"), error: document.getElementById("name-error") },
      { input: contactForm.elements.namedItem("email"), error: document.getElementById("email-error") },
      { input: contactForm.elements.namedItem("phone"), error: document.getElementById("phone-error") },
      { input: contactForm.elements.namedItem("message"), error: document.getElementById("message-error") },
    ].filter(
      (field) =>
        (field.input instanceof HTMLInputElement || field.input instanceof HTMLTextAreaElement) &&
        field.error instanceof HTMLElement
    );

    const getFieldError = (input) => {
      if (!input.value.trim() && input.required) {
        return "Please fill out this field.";
      }

      if (input.type === "email" && input.validity.typeMismatch) {
        return "Please enter a valid email address.";
      }

      if (input.type === "tel" && input.validity.patternMismatch) {
        return "Enter a valid U.S. phone number.";
      }

      return "";
    };

    const updateFieldError = ({ input, error }) => {
      const message = getFieldError(input);
      input.setAttribute("aria-invalid", String(Boolean(message)));
      error.textContent = message;
      return message !== "";
    };

    fields.forEach((field) => {
      const { input } = field;
      input.addEventListener("input", () => {
        if (input.type === "email") {
          input.setAttribute("aria-invalid", "false");
          field.error.textContent = "";
          return;
        }

        if (input.type === "tel") {
          const valueBeforeSanitizing = input.value;
          const cursorBeforeSanitizing = input.selectionStart ?? valueBeforeSanitizing.length;
          const safeValue = valueBeforeSanitizing.replace(/[^0-9()+-]/g, "");

          if (safeValue !== valueBeforeSanitizing) {
            const safeCursor = valueBeforeSanitizing
              .slice(0, cursorBeforeSanitizing)
              .replace(/[^0-9()+-]/g, "").length;
            input.value = safeValue;
            input.setSelectionRange(safeCursor, safeCursor);
          }
        }

        updateFieldError(field);
      });
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      contactStatus.textContent = "";

      const invalidFields = fields.filter(updateFieldError);

      if (invalidFields.length > 0) {
        contactStatus.textContent = "Please correct the highlighted fields and try again.";
        invalidFields[0].input.focus();
        return;
      }

      const sendButton = contactForm.querySelector('button[type="submit"]');
      sendButton.disabled = true;
      contactStatus.textContent = "Sending your message…";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`Formspree submission failed with status ${response.status}.`);
        }

        contactForm.reset();
        fields.forEach(({ input, error }) => {
          input.setAttribute("aria-invalid", "false");
          error.textContent = "";
        });
        contactStatus.textContent =
          "Thank you! Your message was submitted successfully and will be sent to aineatkinsonphoto@gmail.com.";
      } catch (error) {
        console.error("Contact form submission failed.", error);
        contactStatus.textContent =
          "Sorry, your message could not be sent. Please check your connection and try again.";
      } finally {
        sendButton.disabled = false;
      }
    });
  }
})();
