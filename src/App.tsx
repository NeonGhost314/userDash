/**
 * User Dashboard Application
 * 
 * A React + TypeScript application that fetches and displays user data from an API.
 * Features:
 * - Fetches users from jsonplaceholder API
 * - Displays users in expandable cards
 * - Real-time search/filter by name, username, or email
 * - Loading and error states
 * 
 * Learning concepts demonstrated:
 * - TypeScript interfaces and type safety
 * - Async/await and Promise handling
 * - React hooks (useState, useEffect)
 * - Component composition
 * - Conditional rendering
 * - Event handling
 * - Array filtering
 */

import { useState, useEffect } from 'react';
import type { User } from './types/User';
import { getUsers } from './services/api';
import { UserCard } from './components/UserCard';
import './App.css';

function App() {
    // State: Data that React watches and re-renders when it changes

    // Stores all users fetched from the API
    const [users, setUsers] = useState<User[]>([]);

    // Tracks loading state (true while fetching, false after)
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Stores the current search input value
    const [searchValue, setSearchValue] = useState<string>("");

    // Stores error message if API call fails (null if no error)
    const [error, setError] = useState<string | null>(null);

    // useEffect: Runs side effects (like API calls) when component mounts
    // The empty array [] means "run only once when component first appears"
    useEffect(() => {
        // getUsers() is async and returns Promise<User[]>
        // We use .then() to handle the resolved promise
        // We use .catch() to handle any errors

        getUsers()
            .then((data: User[]) => {
                // Success: Update users state with fetched data
                setUsers(data);
                setIsLoading(false);
            })
            .catch((err: unknown) => {
                // Error: Store error message and stop loading
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError(String(err));
                }
                setIsLoading(false);
            });
    }, []); // Empty dependency array = run once on mount

    // Filter users based on search value
    // This runs every time the component re-renders (when users or searchValue changes)
    // .filter() creates a new array with only matching users
    const filteredUsers = users.filter((user) => {
        const search = searchValue.toLowerCase();

        // Return true if search text appears in name OR email OR username
        // .includes() checks if a string contains another string
        return (
            user.name.toLowerCase().includes(search) ||
            user.email.toLowerCase().includes(search) ||
            user.username.toLowerCase().includes(search)
        );
    });

    // Early returns: Show different UI based on state
    // Check loading first, then error, then show main UI

    if (isLoading) {
        return <div className="app__loading">Loading...</div>;
    }

    if (error) {
        return (
            <div className="app__error">
                <h1>Error</h1>
                <p>{error}</p>
            </div>
        );
    }

    // Main UI: Search input and user cards
    return (
        <div className="app">
            <h1 className="app__title">User Dashboard</h1>

            {/* Controlled input: value comes from state, onChange updates state */}
            {/* This makes the input update in real-time as you type */}
            <input
                type="text"
                placeholder="Search by name, username, or email..."
                value={searchValue}
                // e.target.value is the new text in the input
                // setSearchValue updates state → React re-renders → filter recalculates
                onChange={(e) => setSearchValue(e.target.value)}
                className="app__search"
            />

            <p className="app__count">Found {filteredUsers.length} users</p>

            {/* Conditional messages for edge cases */}

            {/* If API returned 0 users */}
            {users.length === 0 && (
                <p className="app__message">No users loaded from the API.</p>
            )}

            {/* If search has no results */}
            {users.length > 0 && filteredUsers.length === 0 && searchValue !== "" && (
                <p className="app__message">No results found for "{searchValue}"</p>
            )}

            {/* Render user cards */}
            {/* .map() transforms each user into a <UserCard> component */}
            {/* key={user.id} helps React track which card is which for efficient updates */}
            <div className="app__cards">
                {filteredUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}

export default App;
