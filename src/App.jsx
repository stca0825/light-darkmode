import ToggleThemeButton from "./components/ToggleThemeButton.jsx";
import { useTheme } from "./context/Themeprovider.jsx";

export default function App() {
  const { theme } = useTheme();

  return (
    <>
      <h1>You are now using {theme} mode!</h1>
      <ToggleThemeButton />
    </>
  );
}
