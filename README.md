# User Dashboard

A TypeScript + React application for re-learn API integration, state management, and modern web development practices.

## 🎯 Project Goals

This project was built to re-learn by coding :
- TypeScript interfaces and type safety
- Asynchronous JavaScript (Promises, async/await)
- React hooks (useState, useEffect)
- API integration with fetch
- Component-based architecture
- State management and data flow
- Error handling patterns

## ✨ Features

- **Data Fetching**: Retrieves user data from JSONPlaceholder API
- **Search & Filter**: Real-time search across user names, usernames, and emails
- **Expandable Cards**: Click any user card to reveal detailed information
- **Loading States**: Visual feedback while data loads
- **Error Handling**: Graceful error messages if API calls fail
- **Responsive Design**: Clean, card-based layout

## 🛠️ Tech Stack

- **React** - UI library
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and dev server
- **CSS** - Styling

## 📁 Project Structure

```
src/
├── types/
│   └── User.ts          # TypeScript interfaces for user data
├── services/
│   └── api.ts           # API functions (getUsers)
├── components/
│   ├── UserCard.tsx     # User card component
│   └── UserCard.css     # User card styles
├── App.tsx              # Main application component
├── App.css              # App styles
└── main.tsx             # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd userDash
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 📚 Key Learnings

### TypeScript
- Defining interfaces for complex data structures
- Using union types (`string | null`)
- Type-safe props in React components

### Async/Await
- Understanding Promises and async operations
- Using `await` to unwrap Promise values
- Error handling with try/catch
- The difference between `.then()` and `async/await`

### React Hooks
- **useState**: Managing component state
- **useEffect**: Running side effects (API calls) on mount
- Understanding the dependency array in useEffect

### State Management
- Lifting state up to parent components
- Derived state (filtering)
- Managing loading and error states

### Component Design
- Breaking UI into reusable components
- Props for data flow
- Conditional rendering patterns

## 🧩 Challenges Overcome

1. **Understanding async/await**: Learned how Promises work and why `await` is needed to get actual data instead of a Promise object
2. **useEffect limitations**: Discovered you can't make useEffect async directly - need to create an async function inside it
3. **State management**: Figured out where state should live (individual cards vs. parent component)
4. **TypeScript types**: Learned to properly type async functions (`Promise<User[]>`) and nullable values

## 🎓 What's Next?

Potential improvements:
- Add sorting functionality (by name, email, etc.)
- Implement pagination for large datasets
- Add user edit/delete capabilities
- Use a state management library (Redux, Zustand)
- Add unit tests
- Improve mobile responsiveness

## 📝 License

This is a learning project - feel free to use it for your own learning!

## 🙏 Acknowledgments

- API: [JSONPlaceholder](https://jsonplaceholder.typicode.com/)
- Learning methodology: Guided mentorship approach
