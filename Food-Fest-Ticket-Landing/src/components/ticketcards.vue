<template>
  <div 
    class="ticket-card" 
    :class="{ 'featured-card': ticket.isFeatured }"
  >
    <div v-if="ticket.isFeatured" class="featured-badge">
      ★ Most Popular
    </div>
    
    <div class="card-header">
      <h3 class="ticket-name">{{ ticket.name }}</h3>
      <div class="price-container">
        <span class="price-amount">R{{ ticket.price }}</span>
      </div>
    </div>
    
    <p class="description">{{ ticket.description }}</p>
    
    <hr />
    
    <ul class="benefits-list">
      <li v-for="(benefit, index) in ticket.benefits" :key="index" class="benefit-item">
        {{ benefit }}
      </li>
    </ul>

    <div class="card-footer">
      <button 
        @click="$emit('toggle-favourite', ticket.id)" 
        class="fav-btn"
        :class="{ 'is-active': isFavourited }"
      >
        {{ isFavourited ? '❤️ Favourited' : '🤍 Save Pass' }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  ticket: {
    type: Object,
    required: true
  },
  isFavourited: {
    type: Boolean,
    default: false
  }
})

defineEmits(['toggle-favourite'])
</script>

<style scoped>
.ticket-card {
  background-color: #ffffff;
  border: 1px solid #cccccc;
  padding: 20px;
  border-radius: 6px;
  color: #333333;
  width: 280px;
  margin: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* Plain styles for Featured card */
.featured-card {
  border: 2px solid #ff9900;
  background-color: #fffdf5;
}

.featured-badge {
  background-color: #ff9900;
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: bold;
  padding: 3px 8px;
  border-radius: 4px;
  align-self: flex-start;
  margin-bottom: 10px;
}

.ticket-name {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 5px;
}

.price-amount {
  font-size: 1.8rem;
  font-weight: bold;
  color: #cc0000;
}

.description {
  font-size: 0.95rem;
  color: #666666;
  margin: 10px 0;
  min-height: 50px;
}

.benefits-list {
  padding-left: 20px;
  margin-bottom: 15px;
  flex-grow: 1;
}

.benefit-item {
  margin-bottom: 8px;
  font-size: 0.9rem;
}

.fav-btn {
  width: 100%;
  padding: 8px;
  background-color: #f0f0f0;
  border: 1px solid #cccccc;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.fav-btn:hover {
  background-color: #e0e0e0;
}

.fav-btn.is-active {
  background-color: #ffe6e6;
  border-color: #ffb3b3;
  color: #cc0000;
}
</style>
