import { useTheme } from "../context/Themeprovider.jsx";

export default function ToggleThemeButton() {
  const { toggleTheme, colors } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: colors.buttonBg,
        color: colors.buttonText,
        border: "none",
        padding: "12px 20px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px",
      }}
    >
      Toggle Theme
    </button>
  );
}
