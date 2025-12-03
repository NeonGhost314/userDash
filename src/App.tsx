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

function UserCard({ user }: { user: User }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
                border: '1px solid #ccc',
                borderRadius: '8px',
                padding: '16px',
                width: '250px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
            }}
        >
            <h3 style={{ margin: '0 0 10px 0' }}>{user.name}</h3>
            <p style={{ margin: '5px 0', color: '#666' }}>@{user.username}</p>
            <p style={{ margin: '5px 0' }}>📞 {user.phone}</p>

            {isExpanded && (
                <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #eee' }}>
                    <p style={{ margin: '5px 0' }}><strong>Email:</strong> {user.email}</p>
                    <p style={{ margin: '5px 0' }}><strong>Website:</strong> {user.website}</p>

                    <div style={{ marginTop: '10px' }}>
                        <strong>Address:</strong>
                        <p style={{ margin: '2px 0', fontSize: '14px' }}>{user.address.street}</p>
                        {user.address.suite && <p style={{ margin: '2px 0', fontSize: '14px' }}>{user.address.suite}</p>}
                        <p style={{ margin: '2px 0', fontSize: '14px' }}>{user.address.city}, {user.address.zipcode}</p>
                    </div>

                    {user.company && (
                        <div style={{ marginTop: '10px' }}>
                            <strong>Company:</strong>
                            <p style={{ margin: '2px 0', fontSize: '14px' }}>{user.company.name}</p>
                            <p style={{ margin: '2px 0', fontSize: '14px', fontStyle: 'italic', color: '#666' }}>
                                "{user.company.catchPhrase}"
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

function App() {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [searchValue, setSearchValue] = useState<string>("");

    useEffect(() => {
        // This runs once when the component first appears
        getUsers().then((data) => {
            setUsers(data);
            setIsLoading(false);
        });
    }, []); // The empty array [] means "run only once on mount"

    // Filter users based on search value
    const filteredUsers = users.filter((user) => {
        const search = searchValue.toLowerCase();
        return (
            user.name.toLowerCase().includes(search) ||
            user.email.toLowerCase().includes(search) ||
            user.username.toLowerCase().includes(search)
        );
    });

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>User Dashboard</h1>
            
            <input
                type="text"
                placeholder="Search by name, username, or email..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                style={{
                    width: '100%',
                    maxWidth: '500px',
                    padding: '10px',
                    fontSize: '16px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    marginBottom: '20px'
                }}
            />

            <p>Found {filteredUsers.length} users</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {filteredUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}

export default App;
