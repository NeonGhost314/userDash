import { useState, useEffect } from 'react';

interface Geo {
    lat: number;
    lng: number;
}

interface Address {
    street: string;
    suite?: string;
    city: string;
    zipcode: string;
    geo: Geo;
}

interface Company {
    name: string;
    catchPhrase: string;
    bs: string;
}

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: Address;
    phone: string;
    website: string;
    company?: Company;
}

const url = "https://jsonplaceholder.typicode.com/users";

async function getUsers(): Promise<User[]> {
    try {
        const response = await fetch(url);
        const result = await response.json() as User[];
        return result;
    } catch (error) {
        return [];
    }
}

function App() {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        // This runs once when the component first appears
        getUsers().then((data) => {
            setUsers(data);
            setIsLoading(false);
        });
    }, []); // The empty array [] means "run only once on mount"

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>User Dashboard</h1>
            <p>Found {users.length} users</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {users.map((user) => (
                    <div
                        key={user.id}
                        style={{
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            padding: '16px',
                            width: '250px',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                        }}
                    >
                        <h3 style={{ margin: '0 0 10px 0' }}>{user.name}</h3>
                        <p style={{ margin: '5px 0', color: '#666' }}>@{user.username}</p>
                        <p style={{ margin: '5px 0' }}>📞 {user.phone}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
