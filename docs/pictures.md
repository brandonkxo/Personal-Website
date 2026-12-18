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
      <p class="pictures-title" aria-live="polite"></p>
      <div class="pictures-stage">
        <button class="carousel-arrow carousel-prev" type="button" aria-label="Previous picture">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M14.75 5.5 8.25 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <div class="pictures-frame">
          <img class="pictures-slide active" src="/assets/images/pictures/01.jpg" alt="Handheld orange fixture with a pink pad over a red bin" data-title="" data-index="0">
          <img class="pictures-slide" src="/assets/images/pictures/02.jpg" alt="GE Fridge Automation" data-title="GE Fridge Automation" data-index="1">
          <img class="pictures-slide" src="/assets/images/pictures/03.jpg" alt="GE Fridge Automation" data-title="GE Fridge Automation" data-index="2">
          <img class="pictures-slide" src="/assets/images/pictures/04.jpg" alt="GE Fridge Automation" data-title="GE Fridge Automation" data-index="3">
          <img class="pictures-slide" src="/assets/images/pictures/05.jpg" alt="Hitachi Inverter Cover Press" data-title="Hitachi Inverter Cover Press" data-index="4">
          <img class="pictures-slide" src="/assets/images/pictures/06.jpg" alt="GE Fridge Automation" data-title="GE Fridge Automation" data-index="5">
          <img class="pictures-slide" src="/assets/images/pictures/07.jpg" alt="GE Fridge Automation" data-title="GE Fridge Automation" data-index="6">
          <img class="pictures-slide" src="/assets/images/pictures/08.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="7">
          <img class="pictures-slide" src="/assets/images/pictures/09.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="8">
          <img class="pictures-slide" src="/assets/images/pictures/10.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="9">
          <img class="pictures-slide" src="/assets/images/pictures/11.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="10">
          <img class="pictures-slide" src="/assets/images/pictures/12.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="11">
          <img class="pictures-slide" src="/assets/images/pictures/13.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="12">
          <img class="pictures-slide" src="/assets/images/pictures/14.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="13">
          <img class="pictures-slide" src="/assets/images/pictures/15.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="14">
          <img class="pictures-slide" src="/assets/images/pictures/16.jpg" alt="Toyota 2L Engine Leak Test" data-title="Toyota 2L Engine Leak Test" data-index="15">
        </div>

        <button class="carousel-arrow carousel-next" type="button" aria-label="Next picture">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M9.25 5.5 15.75 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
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
