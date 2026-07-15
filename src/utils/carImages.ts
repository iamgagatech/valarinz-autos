import type { Car } from '@/types';

/**
 * Generates the base path for car images based on make, model, and year.
 * Images should be stored in /public/images/inventory/
 * Naming convention: {make}-{model}-{year}-{number}.jpg
 * 
 * Examples:
 *   - volvo-xc90-2022-1.jpg (main image)
 *   - volvo-xc90-2022-2.jpg (second image)
 *   - volvo-xc90-2022-3.jpg (third image)
 * 
 * The system automatically tries to load images 1-10 and returns only those that exist.
 */

const MAX_IMAGES_PER_CAR = 10;

/**
 * Generates the image filename slug from car data
 */
export const getCarImageSlug = (car: Car): string => {
  return `${car.make.toLowerCase()}-${car.model.toLowerCase()}-${car.year}`;
};

/**
 * Gets the path for a specific car image by index (1-based)
 */
export const getCarImagePath = (car: Car, index: number = 1): string => {
  const slug = getCarImageSlug(car);
  return `/images/inventory/${slug}-${index}.jpg`;
};

/**
 * Gets the primary (first) image path for a car
 */
export const getCarPrimaryImage = (car: Car): string => {
  return getCarImagePath(car, 1);
};

/**
 * Generates an array of potential image paths for a car (1 to MAX)
 * Components should try loading these and filter out 404s
 */
export const getCarImagePaths = (car: Car): string[] => {
  return Array.from({ length: MAX_IMAGES_PER_CAR }, (_, i) => 
    getCarImagePath(car, i + 1)
  );
};

/**
 * Preloads car images and returns only the ones that exist
 * Use this in components that need to show multiple images (carousel)
 */
export const loadCarImages = async (car: Car): Promise<string[]> => {
  const paths = getCarImagePaths(car);
  const validPaths: string[] = [];

  for (const path of paths) {
    try {
      const response = await fetch(path, { method: 'HEAD' });
      if (response.ok) {
        validPaths.push(path);
      } else {
        // Stop checking once we hit a missing image
        break;
      }
    } catch {
      break;
    }
  }

  return validPaths;
};

/**
 * Checks if a car has at least one image available
 * Returns the first available image path or null
 */
export const checkCarImage = async (car: Car): Promise<string | null> => {
  const primaryPath = getCarPrimaryImage(car);
  
  try {
    const response = await fetch(primaryPath, { method: 'HEAD' });
    if (response.ok) {
      return primaryPath;
    }
  } catch {
    // Image doesn't exist
  }
  
  return null;
};

/**
 * Generates alt text for car images
 */
export const getCarImageAlt = (car: Car, index?: number): string => {
  const base = `${car.year} ${car.make} ${car.model}${car.trim ? ` ${car.trim}` : ''} — ${car.exteriorColor}`;
  if (index && index > 1) {
    return `${base} (image ${index})`;
  }
  return `${base}, available at Valarinz Autos Lagos`;
};
