import { TREE_COLOR, TREE_SOILMOISTURE_COLOR } from '@/lib/constants'

export function isSoilmoistureTree (feature) {
  return feature?.properties?.soilmoisture === true
}

export function getTreeFillColor (feature) {
  return isSoilmoistureTree(feature)
    ? TREE_SOILMOISTURE_COLOR
    : TREE_COLOR
}

/** soilmoisture_html from WPS is a URL to a Plotly HTML page. */
export function getTreeSoilmoistureUrl (feature) {
  return feature?.properties?.soilmoisture_html || ''
}
