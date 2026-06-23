<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useStore } from 'vuex'

const store = useStore()
const count = computed(() => store.getters.favouriteCount)
</script>

<template>
  <div class="app-layout">
    <!-- Plain Navigation Bar -->
    <nav class="navbar">
      <div class="nav-container">
        <RouterLink to="/" class="logo">
          CPT Food Fest
        </RouterLink>
        
        <div class="nav-links">
          <RouterLink to="/" class="nav-link" active-class="active-link">Home</RouterLink>
          <RouterLink to="/ticketcards" class="nav-link" active-class="active-link">Tickets</RouterLink>
          <RouterLink to="/header" class="nav-link" active-class="active-link">Header</RouterLink>
        </div>
        
        <div class="saved-tracker">
          Saved Passes: {{ count }}
        </div>
      </div>
    </nav>

    <!-- Main Router Content -->
    <RouterView />
  </div>
</template>

<style>
/* Beginner Plain Styles & Reset */
.app-layout {
  min-height: 100vh;
  background-color: #ffffff;
  font-family: Arial, sans-serif;
  color: #333333;
  margin: 0;
  padding: 0;
}

/* Simple Navigation Bar */
.navbar {
  background-color: #f1f1f1;
  border-bottom: 1px solid #cccccc;
  padding: 15px 20px;
}

.nav-container {
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.3rem;
  font-weight: bold;
  color: #000000;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-link {
  color: #0066cc;
  text-decoration: none;
  font-size: 1rem;
}

.nav-link:hover {
  text-decoration: underline;
}

.active-link {
  font-weight: bold;
  color: #000000;
}

.saved-tracker {
  background-color: #e0e0e0;
  border: 1px solid #999999;
  padding: 5px 10px;
  font-size: 0.9rem;
  border-radius: 4px;
}
</style>
