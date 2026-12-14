// Utilities
import { defineStore } from 'pinia'

export const TREE_CATEGORY_DEFAULT = 'default'
export const TREE_CATEGORY_SOILMOISTURE = 'soilmoisture'

export const useAppStore = defineStore('app', {
  state: () => ({
    panelIsCollapsed: true,
    disabledCategories: new Set(),
    disabledTrees: false,
    disabledSoilmoistureTrees: false,
    viewMode: 'focus', // 'all' or 'focus'
  }),
  actions: {
    collapsePanel () {
      this.panelIsCollapsed = true
    },
    expandPanel () {
      this.panelIsCollapsed = false
    },
    togglePanel () {
      this.panelIsCollapsed = !this.panelIsCollapsed
    },
    toggleCategory (bronId) {
      // Create a new Set to trigger reactivity in Pinia
      const newSet = new Set(this.disabledCategories)
      if (newSet.has(bronId)) {
        newSet.delete(bronId)
      } else {
        newSet.add(bronId)
      }
      this.disabledCategories = newSet
    },
    toggleTrees () {
      this.disabledTrees = !this.disabledTrees
    },
    toggleSoilmoistureTrees () {
      this.disabledSoilmoistureTrees = !this.disabledSoilmoistureTrees
    },
    toggleTreeCategory (category) {
      if (category === TREE_CATEGORY_SOILMOISTURE) {
        this.toggleSoilmoistureTrees()
        return
      }
      this.toggleTrees()
    },
    isTreeFeatureDisabled (feature) {
      if (feature?.properties?.soilmoisture === true) {
        return this.disabledSoilmoistureTrees
      }
      return this.disabledTrees
    },
    setViewMode (mode) {
      this.viewMode = mode
    },
  },
})
