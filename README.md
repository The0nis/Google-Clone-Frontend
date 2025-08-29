# FEUP CES Frontend

This is the frontend for the CES project at FEUP. It is a modern React application using TypeScript, Redux Toolkit, RTK Query, TailwindCSS, and other best practices for scalable web development.

---

## 🚀 Getting Started

### 1. **Clone the Repository**
```bash
git clone https://git.fe.up.pt/ess/mesw-2425/gr08/Frontend.git
cd Frontend
```

### 2. **Install Dependencies**
```bash
yarn install
```

### 3. **Run the Development Server**
```bash
yarn run dev
```

Open your browser and navigate to `http://localhost:3000` to see your application in action.

## 📁 Project Structure

```
Frontend
├── public/            # Static files
├── src/               # Source files
│   ├── api/           # RTK Query APIs
│   ├── app/           # Redux store and slices
│   ├── components/    # Reusable components
│   ├── features/      # Feature-specific components and slices
│   ├── hooks/         # Custom hooks
│   ├── pages/         # Page components
│   ├── styles/        # Global styles and TailwindCSS configuration
│   └── utils/         # Utility functions
└── package.json       # Project metadata and dependencies
```

## 📚 Learning Resources

- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/introduction/getting-started)
- [RTK Query Documentation](https://redux-toolkit.js.org/rtk-query/overview)
- [TailwindCSS Documentation](https://tailwindcss.com/docs/installation)

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) for more information on how to get started.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📅 Project Status

Active development is ongoing. Check the [issues](https://git.fe.up.pt/ess/mesw-2425/gr08/Frontend/-/issues) for current tasks and feature requests.

## ⚠️ Backend Requirement

Ensure the backend project is running locally or accessible before making API calls, as the frontend relies on it for data and functionality.