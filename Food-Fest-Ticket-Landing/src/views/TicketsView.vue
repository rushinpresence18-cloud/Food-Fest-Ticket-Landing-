<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import TicketCard from '../components/ticketcards.vue'
import HeaderSection from '../components/header.vue'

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
  <div class="tickets-view-page">
    <section class="tickets-section">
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
  </div>
</template>

<style scoped>
.tickets-view-page {
  min-height: 100vh;
  background-color: #ffffff;
  color: #333333;
  padding: 20px;
}

.tickets-section {
  padding: 20px 0;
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
  margin-bottom: 10px;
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
