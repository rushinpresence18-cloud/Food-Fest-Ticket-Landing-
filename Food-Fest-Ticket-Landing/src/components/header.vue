<template>
  <div class="hero-section">
    <div class="hero-content">
      <h1 class="hero-title">Cape Town Food Fest 2026</h1>
      <p class="hero-subtitle">
        Join us for a weekend of culinary magic, street food gems, and live music on the Atlantic seaboard.
      </p>
      <div class="hero-actions">
        <RouterLink to="/ticketcards" class="cta-button primary-cta">
          Explore Ticket Passes
        </RouterLink>
        <a href="#tickets-anchor" class="cta-button secondary-cta">
          Learn More
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero-section {
  background-color: #e6f2ff;
  border: 1px solid #b3d7ff;
  padding: 40px 20px;
  margin: 20px auto;
  max-width: 1000px;
  text-align: center;
  border-radius: 8px;
}

.hero-content {
  margin: 0 auto;
  max-width: 600px;
}

.hero-title {
  font-size: 2.5rem;
  color: #333333;
  margin-bottom: 15px;
}

.hero-subtitle {
  font-size: 1.1rem;
  color: #666666;
  margin-bottom: 25px;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.cta-button {
  display: inline-block;
  padding: 10px 20px;
  font-size: 1rem;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
}

.primary-cta {
  background-color: #0066cc;
  color: #ffffff;
  border: 1px solid #0052a3;
}

.primary-cta:hover {
  background-color: #0052a3;
}

.secondary-cta {
  background-color: #ffffff;
  color: #333333;
  border: 1px solid #cccccc;
}

.secondary-cta:hover {
  background-color: #eeeeee;
}
</style>
