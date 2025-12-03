import type { User } from '../types/User';

const API_URL = "https://jsonplaceholder.typicode.com/users";

/**
 * Fetches all users from the API
 * 
 * This is an async function because:
 * - fetch() is async (makes a network request)
 * - .json() is async (parses the response body)
 * 
 * Returns: Promise<User[]> - an array of users wrapped in a Promise
 * When you call this function, you need to use await or .then() to get the actual data
 * 
 * Error handling:
 * - Checks if response is ok (status 200-299)
 * - Throws error if fetch fails or response is not ok
 * - Caller needs to catch these errors
 */
export async function getUsers(): Promise<User[]> {
    try {
        // await pauses here until fetch() completes
        // fetch returns a Promise<Response>, await unwraps it to Response
        const response = await fetch(API_URL);
        
        // Check if the response status is ok (2xx status codes)
        if (!response.ok) {
            throw new Error('Failed to fetch users from the server');
        }
        
        // .json() is also async - it reads and parses the response body
        // await unwraps Promise<any> to get the actual data
        const result = await response.json() as User[];
        
        return result;
    } catch (error) {
        // Re-throw with a user-friendly message
        throw new Error('Failed to load users. Please check your connection.');
    }
}
