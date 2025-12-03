import { useState } from 'react';
import type { User } from '../types/User';
import './UserCard.css';

/**
 * UserCard Component
 * 
 * Displays a single user's information in a card format.
 * Click to expand/collapse additional details.
 * 
 * Each card manages its own expanded state independently using useState.
 * This means multiple cards can be expanded at the same time.
 * 
 * Props:
 * - user: The user object to display
 */
interface UserCardProps {
    user: User;
}

export function UserCard({ user }: UserCardProps) {
    // useState creates a state variable that React watches
    // When isExpanded changes, React re-renders this component
    // Initial value is false (collapsed)
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            className="user-card"
            // Toggle expanded state on click
            // !isExpanded means "opposite of current value"
            // So if true → false, if false → true
            onClick={() => setIsExpanded(!isExpanded)}
        >
            {/* Always visible: Preview info */}
            <h3 className="user-card__name">{user.name}</h3>
            <p className="user-card__username">@{user.username}</p>
            <p className="user-card__phone">📞 {user.phone}</p>

            {/* Conditional rendering: Only show when expanded */}
            {/* The && operator: if isExpanded is true, render the JSX */}
            {isExpanded && (
                <div className="user-card__details">
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Website:</strong> {user.website}</p>

                    <div className="user-card__section">
                        <strong>Address:</strong>
                        <p className="user-card__text">{user.address.street}</p>
                        {/* Check if suite exists before displaying */}
                        {user.address.suite && (
                            <p className="user-card__text">{user.address.suite}</p>
                        )}
                        <p className="user-card__text">
                            {user.address.city}, {user.address.zipcode}
                        </p>
                    </div>

                    {/* Company is optional - only show if it exists */}
                    {user.company && (
                        <div className="user-card__section">
                            <strong>Company:</strong>
                            <p className="user-card__text">{user.company.name}</p>
                            <p className="user-card__text user-card__catchphrase">
                                "{user.company.catchPhrase}"
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
