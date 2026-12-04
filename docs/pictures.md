---
title: " "
template: index.html
search:
  exclude: true
hide:
  - navigation
  - toc
  - feedback
---

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <meta name="title" content="Pictures - Brandon King">
  <meta name="description" content="Private picture carousel.">
  <meta name="author" content="Brandon King">
  <meta name="robots" content="noindex, nofollow">

  <meta property="og:type" content="website">
  <meta property="og:url" content="/pictures">
  <meta property="og:title" content="Pictures - Brandon King">
  <meta property="og:description" content="Private picture carousel.">

  <script src="https://kit.fontawesome.com/79ff35ecec.js" crossorigin="anonymous"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/pictures.css">
  <link rel="stylesheet" href="/assets/css/header.css">
</head>

<nav class="main-navigation">
  <ul>
    <li><a class="home" href="/"><span class="navnum">01</span> Home</a></li>
    <li><a class="proj" href="/writ/"><span class="navnum">02</span> Writings</a></li>
  </ul>
</nav>
<div class="blur-overlay"></div>

<main data-scroll-container>
  <div class="content-container pictures-page">
    <section class="pictures-carousel" aria-label="Picture carousel">
      <div class="pictures-stage">
        <div class="pictures-frame">
          <img class="pictures-slide active" src="/assets/images/pictures/01.jpg" alt="Workshop tooling photo 1" data-index="0">
          <img class="pictures-slide" src="/assets/images/pictures/02.jpg" alt="Workshop tooling photo 2" data-index="1">
          <img class="pictures-slide" src="/assets/images/pictures/03.jpg" alt="Workshop tooling photo 3" data-index="2">
          <img class="pictures-slide" src="/assets/images/pictures/04.jpg" alt="Workshop tooling photo 4" data-index="3">
          <img class="pictures-slide" src="/assets/images/pictures/05.jpg" alt="Workshop tooling photo 5" data-index="4">
          <img class="pictures-slide" src="/assets/images/pictures/06.jpg" alt="Workshop tooling photo 6" data-index="5">
          <img class="pictures-slide" src="/assets/images/pictures/07.jpg" alt="Workshop tooling photo 7" data-index="6">
          <img class="pictures-slide" src="/assets/images/pictures/08.jpg" alt="Workshop tooling photo 8" data-index="7">
          <img class="pictures-slide" src="/assets/images/pictures/09.jpg" alt="Workshop tooling photo 9" data-index="8">
          <img class="pictures-slide" src="/assets/images/pictures/10.jpg" alt="Workshop tooling photo 10" data-index="9">
          <img class="pictures-slide" src="/assets/images/pictures/11.jpg" alt="Workshop tooling photo 11" data-index="10">
          <img class="pictures-slide" src="/assets/images/pictures/12.jpg" alt="Workshop tooling photo 12" data-index="11">
          <img class="pictures-slide" src="/assets/images/pictures/13.jpg" alt="CAD design screenshot 1" data-index="12">
          <img class="pictures-slide" src="/assets/images/pictures/14.jpg" alt="CAD design screenshot 2" data-index="13">
          <img class="pictures-slide" src="/assets/images/pictures/15.jpg" alt="CAD design screenshot 3" data-index="14">
          <img class="pictures-slide" src="/assets/images/pictures/16.jpg" alt="CAD design screenshot 4" data-index="15">
        </div>

        <button class="carousel-arrow carousel-prev" type="button" aria-label="Previous picture">
          <i class="fa-solid fa-chevron-left"></i>
        </button>
        <button class="carousel-arrow carousel-next" type="button" aria-label="Next picture">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>

      <p class="pictures-counter" aria-live="polite">
        <span class="pictures-current">1</span> / <span class="pictures-total">16</span>
      </p>
    </section>
  </div>
</main>

<script src="/assets/js/pictures.js"></script>
<script src="/assets/js/header.js"></script>
