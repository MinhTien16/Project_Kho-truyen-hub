import { RouterProvider } from 'react-router-dom';
import router from './routes';

/**
 * App - File gốc chứa Routing
 */
function App() {
  return <RouterProvider router={router} />;
}

export default App;
