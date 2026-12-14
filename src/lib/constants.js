export const MAP_CENTER = [ 5.1, 52.07 ]
export const MAP_ZOOM = 10.5

export const MAP_BASELAYERS = [
  { title: 'Light', uri: 'mapbox://styles/mapbox/light-v11' },
  { title: 'Dark', uri: 'mapbox://styles/mapbox/dark-v11' },
  { title: 'Satellite', uri: 'mapbox://styles/mapbox/satellite-v9' },
  { title: 'Streets', uri: 'mapbox://styles/mapbox/streets-v12' },
]

export const MAP_BASELAYER_DEFAULT = MAP_BASELAYERS[0]

export const TREE_COLOR = '#00a651'
export const TREE_SOILMOISTURE_COLOR = '#008fc5'
export const TREE_DISABLED_COLOR = '#9e9e9e'
export const TREE_GROUP_AVG_COLOR = TREE_SOILMOISTURE_COLOR
export const TREE_SELECTION_COLOR = '#ff0000'

export const DEFAULT_TREE_HEALTH_LABELS = [
  'Dood',
  'Bijna dood',
  'Slecht',
  'Matig-slecht',
  'Matig',
  'Voldoende-matig',
  'Voldoende',
  'Voldoende-goed',
  'Goed',
]
