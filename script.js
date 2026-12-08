/*
  --------------------------------------
  PROJECT INFORMATION
  --------------------------------------

  This is the main area you will edit.

  Each project contains:
  - name: the project name
  - tags: categories used by the filters
  - thumbnail: image shown in the project grid
  - images: enlarged carousel images and descriptions
*/

const projects = [
  /*
  
  Graphic Design 
  
  */

   /* GG Awareness */
  {
    name: "GG Awareness",

    /*
      A project can have one or more tags.

      Available tags:
      "graphic-design"
      "illustration"
      "photography"
    */
    tags: ["graphic-design", "illustration"],

    // CHANGE this filename to your thumbnail:
    thumbnail: "portfolio/GD/GG/GG-01.png",

    images: [
      {
        // CHANGE this filename:
        src: "portfolio/GD/GG/GG-01.png",

        // CHANGE this description:
        description:
          "The GG Awareness Campaign was a prospective branding project that tackles sexism in video game spaces. Although women make up almost half of the gaming population, most female gamers report experiencing gender discrimination within the community.",
      },
      {
        src: "portfolio/GD/GG/GG-02.png",
        description:
          "Our mission is to spread awareness, but more importantly, to start conversations surrounding these gendered issues. GG’s hope is that through these conversations, “gaming” becomes truly “E for Everyone”, and that video games can be what they’re intended to be: fun to play!",
      },
      {
        src: "portfolio/GD/GG/GG-03.png",
        description:
          "All the artifacts were designed for digital spaces, allowing the campaign to reach their target audience of gamers, and to make it accessible for anyone to view and share. Inspired by modern gaming culture, they feature memes, digital stickers, and other elements that are familiar to the gaming community.",
      },
      {
        src: "portfolio/GD/GG/GG-04.png",
        description:
          "The campaign itself was inspired by girlhood, introducing femininity as deserving of the same amount of belonging within gaming culture as masculinity “inherently” does.",
      },
      {
        src: "portfolio/GD/GG/GG-05.png",
        description: [
          "If you're interested in learning more about what the campaign entails, please read ",
          {
            text: "its online zine",
            href: "https://heyzine.com/flip-book/f0edabad7b.html",
          },
          " and feel free to check out this ",
          {
            text: "Figma prototype",
            href: "https://www.figma.com/proto/Nngr35AtsyMbf5uFkl3mib/GG-Awareness?node-id=2-640&t=9xTd8xeyBm9wWorV-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A1052&show-proto-sidebar=1",
          },
          " to understand how the campaign is intended to be navigated!",
        ],
      },
    ],
  },

  /* Artificionado */
  {
    name: "Artificionado",

    /*
      A project can have one or more tags.

      Available tags:
      "graphic-design"
      "illustration"
      "photography"
    */
    tags: ["graphic-design"],

    // CHANGE this filename to your thumbnail:
    thumbnail: "portfolio/GD/AF/AF-01.png",

    images: [
      {
        // CHANGE this filename:
        src: "portfolio/GD/AF/AF-01.png",

        // CHANGE this description:
        description:
          "Artficionado is a card game that was collaboratively designed to help its audience learn how to identify AI artwork.",
      },
      {
        src: "portfolio/GD/AF/AF-02.png",
        description:
          "The premise of the game is that you play as an art collector trying to collect authentic pieces. Thus, you need to be able to identify AI-generated artwork to avoid them.",
      },
      {
        src: "portfolio/GD/AF/AF-03.png",
        description:
          "Final design mockups featuring card designs and a box design concept. Each card features a historical artwork, with some cards being AI-generated, which have varying difficulty of identification.",
      },
      {
        src: "portfolio/GD/AF/AF-04.png",
        description:
          "The difficulties range from easy to hard, and rounds are intended to increase in difficulty as the game progresses. All AI-generated artworks were sourced online rather than generated for the purpose of this game.",
      },
      {
        src: "portfolio/GD/AF/AF-05.png",
        description:
          "Low-fidelity sketch concepts were created to playtest and refine game mechanics.",
      },
      {
        src: "portfolio/GD/AF/AF-06.png",
        description:
          "Artificionado branding style guide.",
      },
    ],
  },

  /* Bumo */
  {
    name: "Bumo typeface",
    tags: ["graphic-design"],

    thumbnail: "portfolio/GD/bumo/poster.png",

    images: [
      {
        src: "portfolio/GD/bumo/postcard.png",
        description:
          "Bumo is a brushhand style typeface based off of the historic city of Gyeongju in South Korea.",
      },
      {
        src: "portfolio/GD/bumo/b_moodboard.png",
        description:
          "It draws inspiration from the city's landscape of hills and sea, as well as the traditional brushstrokes of Korean calligraphy, Seoye.",
      },
      {
        src: "portfolio/GD/bumo/b_sketches.png",
        description:
          "The iterative process involved sketching letterforms and thumbnails while focusing on this concept of the old vs. new.",
      },
      {
        src: "portfolio/GD/bumo/hero_V1.png",
        description:
          "The term 'bumo' translates to parents, as this typeface pays homage to my Korean heritage.",
      },
      {
        src: "portfolio/GD/bumo/b_spread.png",
        description:
          "Final type specimen layouts.",
      },
    ],
  },

  /* Mrs. Darcy's */
  {
    name: "Mrs. Darcy's",
    tags: ["graphic-design"],

    thumbnail: "portfolio/GD/MD/MD-01.png",

    images: [
      {
        src: "portfolio/GD/MD/MD-01.png",
        description:
          "Mrs. Darcy's featured creating a brand identity for a Regency-themed hotel based off of Jane Austen's Pride and Prejudice.",
      },
      {
        src: "portfolio/GD/MD/MD-02.png",
        description:
          "The design took inspiration from manors during this time period, both interior and exterior spaces with emphasis on opulence and sophistication.",
      },
      {
        src: "portfolio/GD/MD/MD-03.png",
        description:
          "The brand identity featured an elegant color palette and a calligraphic fontface, with the addition of a custom-made pattern.",
      },
      {
        src: "portfolio/GD/MD/MD-04.png",
        description:
          "These elements were used to design a tourist brochure that displays local attractions.",
      },
      {
        src: "portfolio/GD/MD/MD-05.png",
        description:
          "This map was inspired by historical maps which featured decorative borders as well as illustrative elements to stand in for landmarks.",
      },
      {
        src: "portfolio/GD/MD/MD-06.png",
        description:
          "Another branding element was a personalized hotel key which emphasized traditional elements by featuring a physical key design.",
      },
      {
        src: "portfolio/GD/MD/MD-07.png",
        description:
          "Interior design concepts were generated using Adobe Firefly, these generations were polished afterwards using Adobe Photoshop.",
      },
    ],
  },

  /* University Planner */
  {
    name: "University Planners",
    tags: ["graphic-design"],

    thumbnail: "portfolio/GD/personal/GDP-04.png",

    images: [
      {
        src: "portfolio/GD/personal/GDP-01.png",
        description:
          "A collage-inspired planner designed in Canva depicting my course schedule with encouraging notes.",
      },
      {
        src: "portfolio/GD/personal/GDP-02.png",
        description:
          "Each planner aims to capture the spirit of the semester, often inspired by the season as well.",
      },
      {
        src: "portfolio/GD/personal/GDP-03.png",
        description:
          "This spring semester began to have a shift in its design towards more physical, realistic elements.",
      },
      {
        src: "portfolio/GD/personal/GDP-04.png",
        description:
          "These planners were made to set the tone for the semester, and to help me get to class on time.",
      },
    ],
  },

  /* Uni Life */
  {
    name: "Uni Life",
    tags: ["photography"],

    thumbnail: "portfolio/PY/PY-06.png",

    images: [
      {
        src: "portfolio/PY/PY-06.png",
        description:
          "A collection of photographs taken during my time at University of Illinois Urbana-Champaign, capturing my student experience.",
      },
      {
        src: "portfolio/PY/PY-02.png",
        description:
          "These photos were taken as part of a personal curation project, aiming to document my community and the campus environment.",
      },
      {
        src: "portfolio/PY/PY-05.png",
        description:
          "These locations were photographed as familiar haunts for most students, such as the Quad of this McDonald's on Green Street.",
      },
      {
        src: "portfolio/PY/PY-01.png",
        description:
          "Others were taken during community events, such as a photography hide and seek event or…",
      },
      {
        src: "portfolio/PY/PY-03.jpg",
        description:
          "something as simple as the shoes at the door of a potluck.",
      },
    ],
  },

  /* Pop Star(s) */
  {
    name: "Pop Star(s)",
    tags: ["photography"],

    thumbnail: "portfolio/PY/PY_bw-01.png",

    images: [
      {
        src: "portfolio/PY/PY_bw-01.png",
        description:
          "This collection aims to portray members from my community as though they were music stars through a series of candid moments.",
      },
      {
        src: "portfolio/PY/PY_bw-02.png",
        description:
          "These images were taken during a jam session as people hopped on and off stage.",
      },
      {
        src: "portfolio/PY/PY_bw-03.png",
        description:
          "The darkness of the room paired with the stage lighting set the scene, allowing for dramatic shadows.",
      },
      {
        src: "portfolio/PY/PY_bw-04.png",
        description:
          "In these images, I aimed to capture the energy of the performers and the intimacy of the moment, to create a sense of connection between the subject and the viewer.",
      },
    ],
  },

 /* It's a Metaphor? */
  {
    name: "It's a Metaphor?",
    tags: ["illustration"],

    thumbnail: "portfolio/IL/IL-01.png",

    images: [
      {
        src: "portfolio/IL/IL-01.png",
        description:
          "These illustrations were created to explore metaphorical concepts and how they can be visually represented. This one is titled, 'Permissions' and explores the idea of freedom regarding permissions.",
      },
      {
        src: "portfolio/IL/IL-03.png",
        description:
          "'Rabbit Hole' - A representation of the experience of going through a rabbit hole.",
      },
      {
        src: "portfolio/IL/IL-07.png",
        description:
          "'Support System' - Another conceptual illustration depicting support systems via balloons.",
      },
    ],
  },

  /* Artemis */
  {
    name: "Artemis",

    /*
      A project can have one or more tags.

      Available tags:
      "graphic-design"
      "illustration"
      "photography"
    */
    tags: ["illustration"],

    // CHANGE this filename to your thumbnail:
    thumbnail: "portfolio/IL/IL-09.png",

    images: [
      {
        // CHANGE this filename:
        src: "portfolio/IL/IL-09.png",

        // CHANGE this description:
        description: [
          "An illustrative editorial inspired by ",
          {
            text: "an article",
            href: "https://www.bbc.com/news/articles/cj0vyzmmy50o",
          },
          " about the 2026 Artemis mission.",
        ],
      },
      
    ],
  },

  /* Character Studies */
  {
    name: "Character Studies",

    /*
      A project can have one or more tags.

      Available tags:
      "graphic-design"
      "illustration"
      "photography"
    */
    tags: ["illustration"],

    // CHANGE this filename to your thumbnail:
    thumbnail: "portfolio/IL/IL-02.png",

    images: [
      {
        // CHANGE this filename:
        src: "portfolio/IL/IL-02.png",

        // CHANGE this description:
        description: [
          "These are a series of character studies exploring background, personality, and design. This one is titled, 'Shifting Shadows' and features a scene study for a character traveling through cryptic woods.",
        ],
      },
      {
        // CHANGE this filename:
        src: "portfolio/IL/IL-05.png",

        // CHANGE this description:
        description: [
          "'Whimsy' - A character study based on a fantasy RPG: Baldur's Gate 3.",
        ],
      },
      {
        // CHANGE this filename:
        src: "portfolio/IL/IL-06.png",

        // CHANGE this description:
        description: [
          "'Domi' - An original character design featuring a mermaid character named Domi.",
        ],
      },
    ],
  },

  /*
  
  Photography 
  
  */

 /* Katsguy */
  {
    name: "KatsGuy Photoshoot",
    tags: ["photography"],

    thumbnail: "portfolio/PY/PY_K-05.jpg",

    images: [
      {
        src: "portfolio/PY/PY_K-05.jpg",
        description:[
        "KatsGuy is a spoof music group parodying Katseye. This photoshoot was a collaborative project with ",
          {
            text: "Landon Lindsay",
            href: "https://www.instagram.com/seethrough.lindz/",
          },
          ", who was the primary photographer while I served as a production assistant.",]
      },
      {
        src: "portfolio/PY/PY_K-03.jpg",
        description:
          "The shoot was inspired by previous Katseye work, and aimed to capture the same playful yet professional energy.",
      },
      {
        src: "portfolio/PY/PY_K-01.jpg",
        description:
          "The photos were taken within a studio and made use of lighting rigs, color gel filters, and other professional equipment.",
      },
      {
        src: "portfolio/PY/PY_K-02.jpg",
        description:
          "Photos were then edited and color-corrected to enhance the final output, again thanks to Landon Lindsay's expertise.",
      },
      {
        src: "portfolio/PY/PY_K-04.jpg",
        description:
          "My role in this project was to coordinate group members, book the studio, and manage the overall production schedule. A huge thank you to Landon Lindsay for allowing me to be a part of this project and for his incredible artistry!",
      },
    ],
  },
];

/*
  Names used when displaying the project tags.
*/

const tagNames = {
  "graphic-design": "Graphic Design",
  illustration: "Illustration",
  photography: "Photography",
};

/*
  --------------------------------------
  FIND THE HTML ELEMENTS
  --------------------------------------
*/

const projectGrid = document.querySelector("#projectGrid");
const emptyMessage = document.querySelector("#emptyMessage");
const filterButtons = document.querySelectorAll(".filter-button");

const galleryModal = document.querySelector("#galleryModal");
const closeButton = document.querySelector("#closeButton");
const previousButton = document.querySelector("#previousButton");
const nextButton = document.querySelector("#nextButton");

const carousel = document.querySelector(".carousel");
const carouselImage = document.querySelector("#carouselImage");
const carouselDescription = document.querySelector(
  "#carouselDescription",
);
const modalProjectName = document.querySelector("#modalProjectName");
const imageNumber = document.querySelector("#imageNumber");

carouselImage.addEventListener("load", () => {
  carousel.classList.toggle(
    "landscape",
    carouselImage.naturalWidth > carouselImage.naturalHeight,
  );
});

/*
  These variables remember which project and image
  are currently open.
*/

let currentProject = null;
let currentImageIndex = 0;

/*
  --------------------------------------
  CREATE THE PROJECT CARDS
  --------------------------------------
*/

function displayProjects(filter = "all") {
  // Remove the existing cards before creating new ones.
  projectGrid.innerHTML = "";

  // Select the projects that match the chosen filter.
  const filteredProjects = projects.filter((project) => {
    if (filter === "all") {
      return true;
    }

    return project.tags.includes(filter);
  });

  // Show or hide the empty message.
  emptyMessage.hidden = filteredProjects.length !== 0;

  filteredProjects.forEach((project) => {
    // Create the clickable project card.
    const card = document.createElement("button");
    card.type = "button";
    card.className = "project-card";
    card.setAttribute("aria-label", `Open ${project.name}`);

    // Create a wrapper around the thumbnail.
    const imageWrapper = document.createElement("div");
    imageWrapper.className = "project-image-wrapper";

    // Create the thumbnail image.
    const image = document.createElement("img");
    image.addEventListener("load", () => {
      imageWrapper.style.aspectRatio =
        image.naturalWidth > image.naturalHeight ? "5 / 4" : "4 / 5";
    });
    image.src = project.thumbnail;
    image.alt = `${project.name} project cover`;

    // Create the project name.
    const name = document.createElement("h2");
    name.textContent = project.name;

    // Create the visible list of tags.
    const tags = document.createElement("p");
    tags.className = "project-tags";
    tags.textContent = project.tags
      .map((tag) => tagNames[tag])
      .join(" / ");

    imageWrapper.appendChild(image);
    card.appendChild(imageWrapper);
    card.appendChild(name);
    card.appendChild(tags);

    // Open the carousel when the card is clicked.
    card.addEventListener("click", () => {
      openGallery(project);
    });

    projectGrid.appendChild(card);
  });
}

/*
  --------------------------------------
  FILTER BUTTONS
  --------------------------------------
*/

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove the active appearance from every button.
    filterButtons.forEach((otherButton) => {
      otherButton.classList.remove("active");
      otherButton.setAttribute("aria-pressed", "false");
    });

    // Add the active appearance to the clicked button.
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Read the filter from data-filter="...".
    const selectedFilter = button.dataset.filter;

    displayProjects(selectedFilter);

    const url = new URL(window.location.href);
    if (selectedFilter === "all") {
      url.searchParams.delete("filter");
    } else {
      url.searchParams.set("filter", selectedFilter);
    }
    window.history.replaceState({}, "", url);
  });
});

/*
  --------------------------------------
  OPEN AND CLOSE THE GALLERY
  --------------------------------------
*/

function openGallery(project) {
  currentProject = project;
  currentImageIndex = 0;

  updateCarousel();

  galleryModal.showModal();
}

function closeGallery() {
  galleryModal.close();

  currentProject = null;
  currentImageIndex = 0;
}

closeButton.addEventListener("click", closeGallery);

/*
  Close the gallery if the visitor clicks the dark
  background outside the content.
*/

galleryModal.addEventListener("click", (event) => {
  if (event.target === galleryModal) {
    closeGallery();
  }
});

/*
  --------------------------------------
  CHANGE THE CAROUSEL IMAGE
  --------------------------------------
*/

function updateCarousel() {
  if (!currentProject) {
    return;
  }

  const currentImage = currentProject.images[currentImageIndex];

  carouselImage.src = currentImage.src;
  carouselImage.alt =
    `${currentProject.name}, image ${currentImageIndex + 1}`;

  modalProjectName.textContent = currentProject.name;
  carouselDescription.replaceChildren();

  if (Array.isArray(currentImage.description)) {
    currentImage.description.forEach((part) => {
      if (typeof part === "string") {
        carouselDescription.append(document.createTextNode(part));
        return;
      }

      const link = document.createElement("a");
      link.href = part.href;
      link.textContent = part.text;
      carouselDescription.append(link);
    });
  } else {
    carouselDescription.textContent = currentImage.description;
  }

  imageNumber.textContent =
    `${currentImageIndex + 1} / ${currentProject.images.length}`;
}

function showPreviousImage() {
  if (!currentProject) {
    return;
  }

  currentImageIndex -= 1;

  /*
    If the visitor goes backward from the first image,
    move to the final image.
  */
  if (currentImageIndex < 0) {
    currentImageIndex = currentProject.images.length - 1;
  }

  updateCarousel();
}

function showNextImage() {
  if (!currentProject) {
    return;
  }

  currentImageIndex += 1;

  /*
    If the visitor moves forward from the final image,
    return to the first image.
  */
  if (currentImageIndex >= currentProject.images.length) {
    currentImageIndex = 0;
  }

  updateCarousel();
}

previousButton.addEventListener("click", showPreviousImage);
nextButton.addEventListener("click", showNextImage);

/*
  --------------------------------------
  KEYBOARD CONTROLS
  --------------------------------------

  Escape closes the gallery.
  Left Arrow shows the previous image.
  Right Arrow shows the next image.
*/

document.addEventListener("keydown", (event) => {
  if (!galleryModal.open) {
    return;
  }

  if (event.key === "Escape") {
    closeGallery();
  }

  if (event.key === "ArrowLeft") {
    showPreviousImage();
  }

  if (event.key === "ArrowRight") {
    showNextImage();
  }
});

/*
  Read the filter from the URL, if present, when the page first opens.
*/

const validFilters = ["all", "graphic-design", "illustration", "photography"];
const requestedFilter = new URLSearchParams(window.location.search).get("filter");
const initialFilter = validFilters.includes(requestedFilter)
  ? requestedFilter
  : "all";

filterButtons.forEach((button) => {
  const isActive = button.dataset.filter === initialFilter;
  button.classList.toggle("active", isActive);
  button.setAttribute("aria-pressed", String(isActive));
});

displayProjects(initialFilter);