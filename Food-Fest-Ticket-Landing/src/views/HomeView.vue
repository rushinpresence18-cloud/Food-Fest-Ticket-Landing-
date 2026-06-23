<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import HeaderSection from '../components/header.vue'
import TicketCard from '../components/ticketcards.vue'

const store = useStore()
const tickets = computed(() => store.getters.allTickets)

const handleToggleFavourite = (id) => {
  store.dispatch('toggleFavourite', id)
}

const isFavourited = (id) => {
  return store.getters.isFavourited(id)
}
</script>

<template>
  <main class="home-page">
    <!-- Hero Header Section -->
    <HeaderSection />
    
    <!-- Tickets Section -->
    <section id="tickets-anchor" class="tickets-section">
      <div class="section-container">
        <div class="section-header">
          <h2 class="title">Choose Your Experience</h2>
          <p class="tagline">
            Select the pass that fits your style. Whether you are looking for local street food or VIP masterclasses, we have a pass for you.
          </p>
        </div>

        <div class="tickets-grid">
          <TicketCard 
            v-for="ticket in tickets" 
            :key="ticket.id"
            :ticket="ticket"
            :is-favourited="isFavourited(ticket.id)"
            @toggle-favourite="handleToggleFavourite"
          />
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  background-color: #ffffff;
  color: #333333;
  padding: 20px;
}

/* Tickets Grid Section */
.tickets-section {
  padding: 40px 0;
  border-top: 1px solid #eeeeee;
  border-bottom: 1px solid #eeeeee;
}

.section-container {
  max-width: 1000px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 30px;
}

.title {
  font-size: 2rem;
  font-weight: bold;
  color: #333333;
}

.tagline {
  color: #666666;
  font-size: 1rem;
}

.tickets-grid {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
}
</style>
