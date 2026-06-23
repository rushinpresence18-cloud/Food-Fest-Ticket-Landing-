import { createStore } from 'vuex'
import { ticketTiers } from '../tickets.js'

export default createStore({
  state() {
    return {
      tickets: ticketTiers,
      favourites: []
    }
  },
  getters: {
    allTickets(state) {
      return state.tickets
    },
    favourites(state) {
      return state.favourites
    },
    favouriteCount(state) {
      return state.favourites.length
    },
    isFavourited: (state) => (ticketId) => {
      return state.favourites.includes(ticketId)
    }
  },
  mutations: {
    toggleFavourite(state, ticketId) {
      const index = state.favourites.indexOf(ticketId)
      if (index > -1) {
        state.favourites.splice(index, 1)
      } else {
        state.favourites.push(ticketId)
      }
    }
  },
  actions: {
    toggleFavourite({ commit }, ticketId) {
      commit('toggleFavourite', ticketId)
    }
  }
})
