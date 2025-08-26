/* Object utilities */

import { cloneDeep, merge } from 'lodash';

/**
 * Safely clones an object deeply.
 * @param obj - The object to clone.
 * @returns A deep clone of the object.
 */
export function deepClone<T>(obj: T): T {
    return cloneDeep(obj);
}

/**
 * Deep merges two objects.
 * @param target - The target object.
 * @param source - The source object.
 * @returns The merged object.
 */
export function deepMerge<T, U>(target: T, source: U): T & U {
    return merge(target, source);
}

/**
 * Checks if a value is an object.
 * @param value - The value to check.
 * @returns True if the value is an object, false otherwise.
 */
export function isObject(value: any): boolean {
    return value !== null && typeof value === 'object';
}