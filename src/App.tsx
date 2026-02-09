import { useSelector } from 'react-redux';
import SignupModal from './components/SignupModal';
import MainScreen from './pages/MainScreen';
import type { RootState } from './store';

function App() {
  // Redux store se current user state lena
  const { username } = useSelector((state: RootState) => state.user);

  return (
    <main className="min-h-screen bg-[#DDDDDD] flex justify-center">
      {!username ? (
        <SignupModal />
      ) : (
        <MainScreen />
      )}
    </main>
  );
}

export default App;