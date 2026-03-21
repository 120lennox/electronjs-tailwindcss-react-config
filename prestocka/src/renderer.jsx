import { createRoot } from 'react-dom/client';

const App = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-blue-600">Welcome to Electron with React and Tailwind CSS!</h1>
      <p className="text-gray-700 mt-2">This is a simple Electron app using React and Tailwind CSS.</p>
    </div>
  );
}

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);