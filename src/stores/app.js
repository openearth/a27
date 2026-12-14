// Utilities
import { defineStore } from 'pinia'
import { isSoilmoistureTree } from '@/lib/tree-soilmoisture'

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
    isTreeCategoryDisabled (category) {
      return category === TREE_CATEGORY_SOILMOISTURE
        ? this.disabledSoilmoistureTrees
        : this.disabledTrees
    },
    toggleTreeCategory (category) {
      if (category === TREE_CATEGORY_SOILMOISTURE) {
        this.disabledSoilmoistureTrees = !this.disabledSoilmoistureTrees
        return
      }
      this.disabledTrees = !this.disabledTrees
    },
    isTreeFeatureDisabled (feature) {
      return isSoilmoistureTree(feature)
        ? this.disabledSoilmoistureTrees
        : this.disabledTrees
    },
    setViewMode (mode) {
      this.viewMode = mode
    },
  },
})
