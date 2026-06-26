import { Button, Typography, Switch } from "antd";
import {
  BankOutlined,
  LogoutOutlined,
  SunOutlined,
  MoonOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const { Text } = Typography;

function Navbar() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: isDark ? "#1f1f1f" : "#ffffff",
        borderBottom: `1px solid ${isDark ? "#515151" : "#c0c0c0"}`,
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
      }}
    >
      {/* Left — bank name */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <BankOutlined style={{ fontSize: 20, color: "#185FA5" }} />
        <Text strong style={{ fontSize: 16 }}>
          Cooperative Bank Management
        </Text>
      </div>

      {/* Right — theme toggle + logout */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <SunOutlined style={{ color: isDark ? "#888" : "#EF9F27" }} />
          <Switch checked={isDark} onChange={toggleTheme} size="small" />
          <MoonOutlined style={{ color: isDark ? "#185FA5" : "#888" }} />
        </div>

        <Button icon={<LogoutOutlined />} onClick={handleLogout} danger>
          Logout
        </Button>
      </div>
    </div>
  );
}

export default Navbar;
