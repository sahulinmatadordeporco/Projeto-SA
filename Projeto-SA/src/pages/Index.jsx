import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redireciona automaticamente para login
    navigate("/login");
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">Bem-vindo!</h1>
        <p className="text-xl text-muted-foreground">Redirecionando...</p>
        <Button
          onClick={() => navigate("/login")}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Ir para Login
        </Button>
      </div>
    </div>
  );
};

export default Index;
