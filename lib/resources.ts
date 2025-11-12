// lib/resources.ts
// Utility for searching Revit resources

import resourcesData from '@/data/revit_resources.json';

export interface RevitResource {
  title: string;
  domain: string;
  url: string;
  categories: string[];
}

/**
 * Search resources by keyword or category
 */
export function searchResources(query: string, limit: number = 5): RevitResource[] {
  const queryLower = query.toLowerCase();

  // Score each resource based on relevance
  const scored = resourcesData.resources.map((resource) => {
    let score = 0;

    // Check title match
    if (resource.title.toLowerCase().includes(queryLower)) {
      score += 3;
    }

    // Check category match
    for (const category of resource.categories) {
      if (category.toLowerCase().includes(queryLower)) {
        score += 2;
      }
    }

    // Check individual words
    const words = queryLower.split(/\s+/);
    for (const word of words) {
      if (word.length < 3) continue; // Skip short words

      if (resource.title.toLowerCase().includes(word)) {
        score += 1;
      }

      for (const category of resource.categories) {
        if (category.toLowerCase().includes(word)) {
          score += 1;
        }
      }
    }

    return { resource, score };
  });

  // Filter out zero scores and sort by score
  const filtered = scored
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);

  // Return top results
  return filtered.slice(0, limit).map(item => item.resource);
}

/**
 * Get resources by specific category
 */
export function getResourcesByCategory(category: string, limit: number = 10): RevitResource[] {
  const categoryLower = category.toLowerCase();

  return resourcesData.resources
    .filter(resource =>
      resource.categories.some(cat =>
        cat.toLowerCase().includes(categoryLower)
      )
    )
    .slice(0, limit);
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  const categories = new Set<string>();

  for (const resource of resourcesData.resources) {
    for (const category of resource.categories) {
      categories.add(category);
    }
  }

  return Array.from(categories).sort();
}

/**
 * Get random resources (useful for exploration)
 */
export function getRandomResources(count: number = 5): RevitResource[] {
  const shuffled = [...resourcesData.resources].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
