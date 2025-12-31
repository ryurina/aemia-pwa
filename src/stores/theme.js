import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  // État du thème (dark ou light)
  const isDark = ref(false)

  // Initialiser le thème depuis localStorage ou préférence système
  const initTheme = () => {
    // Vérifier localStorage
    const savedTheme = localStorage.getItem('theme')
    
    if (savedTheme) {
      isDark.value = savedTheme === 'dark'
    } else {
      // Utiliser la préférence système
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    
    applyTheme()
  }

  // Appliquer le thème au DOM
  const applyTheme = () => {
    if (isDark.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  // Basculer le thème
  const toggleTheme = () => {
    isDark.value = !isDark.value
  }

  // Définir le thème manuellement
  const setTheme = (theme) => {
    isDark.value = theme === 'dark'
  }

  // Watcher pour sauvegarder dans localStorage et appliquer
  watch(isDark, (newValue) => {
    localStorage.setItem('theme', newValue ? 'dark' : 'light')
    applyTheme()
  })

  return {
    isDark,
    initTheme,
    toggleTheme,
    setTheme
  }
})