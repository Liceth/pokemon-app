import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Custom tailwind-merge configuration
 * 
 * Use this if you need to extend or customize how tailwind-merge resolves conflicts.
 * 
 * Common use cases:
 * - Add custom class groups
 * - Extend existing class groups
 * - Configure class group conflicts
 * 
 * @example
 * // To use custom config, import and use this instead of default twMerge:
 * import { customTwMerge } from './tw-merge-config';
 * export function cn(...inputs: ClassValue[]) {
 *   return customTwMerge(clsx(inputs));
 * }
 */

export const customTwMerge = extendTailwindMerge({
  // Extend the default configuration
  extend: {
    // Add custom class groups if needed
    // classGroups: {
    //   'custom-size': ['text-custom-sm', 'text-custom-md', 'text-custom-lg'],
    // },
  },
  
  // Override class group conflicts if needed
  // override: {
  //   classGroups: {
  //     // Example: Make certain classes not conflict
  //   },
  // },
});

/**
 * Default export - use this if you want to use the custom configuration
 * Otherwise, use the default twMerge from tailwind-merge
 */
export default customTwMerge;

