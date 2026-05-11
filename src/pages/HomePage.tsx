import {
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";

import { useAuth } from "../contexts/AuthContext";

export default function HomePage() {
  const { logout, token } = useAuth();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 5,
          width: 500,
          textAlign: "center",
        }}
      >
        <Typography variant="h4" sx={{ mb: 4 }}>
          Bem-vindo!
        </Typography>

        <Typography sx={{ mb: 2 }}>
          Usuário autenticado com sucesso.
        </Typography>

        {token && (
          <Typography
            sx={{
              fontSize: 12,
              wordBreak: "break-word",
              mb: 4,
              opacity: 0.7,
            }}
          >
            Token: {token}
          </Typography>
        )}

        <Button
          variant="outlined"
          color="error"
          onClick={logout}
        >
          Sair
        </Button>
      </Paper>
    </Box>
  );
}