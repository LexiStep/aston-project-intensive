import { useTheme } from "../../../shared/lib/theme/useTheme";
import Button from "../../../shared/ui/Button/ButtonTheme";

function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button onClick={toggleTheme}>Переключить тему (сейчас {theme})</Button>
  );
}

export default ThemeSwitcher;
