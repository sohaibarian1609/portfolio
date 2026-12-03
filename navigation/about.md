---
layout: post
title: About Me
permalink: /about/
comments: true
gallery_images:
  - 2/2c/Ameer.jpg
  - c/c4/Doha_Skyline.jpg
  - e/e2/FaisalMasjid.jpg
  - f/fc/Tajmahal.JPG
  - a/a9/Milad_tower_in_iran.jpg
---

<!-- markdownlint-disable MD033 -->


## Hi, I’m Ahmad Sohaib Arian

I’m 18, I have three siblings, and I’m from Herat, Afghanistan. I’m an aspiring programmer getting back into something I’ve loved since I was 14.

## Where I’ve lived

My hometown is Herat, Afghanistan. I’ve also lived in India and Pakistan. I spent two and a half years in Pakistan before moving to the United States in December 2024. I live in the U.S. now, and I’ve visited Iran and Qatar.

<!-- The OCS grid grammar styles the container; JavaScript uses its id to add locations. -->
<div class="ocs__grid ocs__grid--card" id="grid_container">
    <!-- content will be added here by JavaScript -->
</div>

<script>
    // 1. Make a connection to the HTML container defined in the HTML div
    var container = document.getElementById("grid_container"); // This container connects to the HTML div

    // 2. Define a JavaScript object for our http source and our data rows for the Living in the World grid
    var http_source = "https://upload.wikimedia.org/wikipedia/commons/";
    var living_in_the_world = [
        {"flag":"c/cd/Flag_of_Afghanistan_(2013–2021).svg","greeting":"Herat is my hometown.","description":"Afghanistan · historical tricolor"},
        {"flag":"4/41/Flag_of_India.svg","greeting":"I visited the Taj Mahal in Agra.","description":"India · lived here"},
        {"flag":"3/32/Flag_of_Pakistan.svg","greeting":"I visited Faisal Mosque in Islamabad.","description":"Pakistan · lived here for 2.5 years"},
        {"flag":"c/ca/Flag_of_Iran.svg","greeting":"I visited Milad Tower in Tehran.","description":"Iran · visited"},
        {"flag":"6/65/Flag_of_Qatar.svg","greeting":"The gallery shows the Doha skyline.","description":"Qatar · visited"},
        {"flag":"a/a4/Flag_of_the_United_States.svg","greeting":"I moved here in December 2024.","description":"United States · my home now"},
    ];

    // 3a. The OCS card grid adjusts its columns to the available space.

    // 3b. Build grid items inside of our container for each row of data
    for (const location of living_in_the_world) {
        // Create a grid cell for each location
        var gridItem = document.createElement("div");
        gridItem.className = "ocs__grid-cell";
        // Add "img" HTML tag for the flag
        var img = document.createElement("img");
        img.className = "ocs__image-frame ocs__image-frame--thumbnail";
        img.src = http_source + location.flag; // concatenate the source and flag
        img.alt = location.flag + " Flag"; // add alt text for accessibility

        // Add "p" HTML tag for the description
        var description = document.createElement("p");
        description.textContent = location.description; // extract the description

        // Add "p" HTML tag for the greeting
        var greeting = document.createElement("p");
        greeting.textContent = location.greeting;  // extract the greeting

        // Append img and p HTML tags to the grid item DIV
        gridItem.appendChild(img);
        gridItem.appendChild(description);
        gridItem.appendChild(greeting);

        // Append the grid item DIV to the container DIV
        container.appendChild(gridItem);
    }
</script>

## My education

I went to school in Afghanistan for nine years. After moving to the U.S., I spent my sophomore and junior years at Mount Miguel High School. I now attend Del Norte High School and take a class at Palomar College.

## How I got into coding

I started coding at 14. I stopped for personal reasons, and over time I forgot a lot of what I’d learned. I still love coding, though, and I want to learn it again. This portfolio is one of the things I’m working on as I get back into it.

## What I do for fun

I play soccer and badminton, and I like going to the gym. When I feel like gaming, I play Call of Duty or Minecraft. What I love about Minecraft is that I can come up with a build and work on it block by block. Games like that give me room to be creative and something to show for the time I put in.

<comment>
Photo gallery
</comment>
{% comment %}
Assign the one-per-line front matter list for the gallery iteration.
{% endcomment %}
{% assign gallery_images = page.gallery_images %}
<div class="ocs__grid ocs__grid--gallery">
  {% comment %}
  Render one OCS thumbnail for each filename in the list.{% endcomment %}
  {% for image in gallery_images %}
  <div class="ocs__grid-cell">
    <div class="ocs__image-frame ocs__image-frame--cover ocs__image-frame--thumbnail">
      <img src="https://upload.wikimedia.org/wikipedia/commons/{{image}}" alt="Image {{forloop.index}}">
    </div>
  </div>
  {% endfor %}
</div>

### Photo credits

- [Band-e Amir lakes](https://commons.wikimedia.org/wiki/File:Ameer.jpg) by Hadi1121 · Public domain
- [Doha skyline](https://commons.wikimedia.org/wiki/File:Doha_Skyline.jpg) by Martin Belam · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Faisal Mosque, Islamabad](https://commons.wikimedia.org/wiki/File:FaisalMasjid.jpg) by Imrankw · Public domain
- [Taj Mahal, Agra](https://commons.wikimedia.org/wiki/File:Tajmahal.JPG) by Wrdsmth · Public domain
- [Milad Tower, Tehran](https://commons.wikimedia.org/wiki/File:Milad_tower_in_iran.jpg) by Fftyuioo · [CC0](https://creativecommons.org/publicdomain/zero/1.0/)
