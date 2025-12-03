// Type definitions for User data from the API
// These interfaces model the structure of user objects returned from jsonplaceholder API

export interface Geo {
    lat: number;
    lng: number;
}

export interface Address {
    street: string;
    suite?: string;  // Optional field - not all users have a suite
    city: string;
    zipcode: string;
    geo: Geo;
}

export interface Company {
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
    company?: Company;  // Optional - not all users have company info
}
