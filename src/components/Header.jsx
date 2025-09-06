import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Button, Select, MenuItem, Box, useMediaQuery, useTheme } from "@mui/material";
import "./Header.css";

function Header({ isLoggedIn, setIsLoggedIn }) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const changeLanguage = (lng) => i18n.changeLanguage(lng);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={{
        background: "linear-gradient(135deg, #07791fff, #78d694ff)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
      }}
    >
      <Toolbar className="toolbar">
        <Box className={`menu-container ${isMobile ? "mobile" : ""}`}>
          <Button component={Link} to="/" color="inherit">{t("home")}</Button>
          <Button component={Link} to="/places" color="inherit">{t("places")}</Button>
          <Button component={Link} to="/reviews" color="inherit">{t("reviews")}</Button>
          <Button component={Link} to="/about" color="inherit">{t("about")}</Button>
          <Button component={Link} to="/contact" color="inherit">{t("contact")}</Button>
          <Button component={Link} to="/faq" color="inherit">{t("faq")}</Button>
        </Box>

        <Box display="flex" alignItems="center" gap={2}>
          <Select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            className="language-select"
          >
            <MenuItem value="en">English</MenuItem>
            <MenuItem value="si">Sinhala</MenuItem>
            <MenuItem value="ta">Tamil</MenuItem>
          </Select>

          {!isLoggedIn && (
            <Button component={Link} to="/register" color="inherit">
              {t("register")}
            </Button>
          )}

          {isLoggedIn ? (
            <Button color="inherit" onClick={handleLogout}>
              {t("logout")}
            </Button>
          ) : (
            <Button component={Link} to="/login" color="inherit">
              {t("login")}
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
