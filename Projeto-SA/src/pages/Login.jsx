import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }

    // Simulação de login - em produção, conecte ao Lovable Cloud
    toast.success("Login realizado com sucesso!");
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md bg-card rounded-[2rem] p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-card-foreground text-center mb-8">
          Login
        </h1>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            type="email"
            placeholder="Insira seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-secondary text-secondary-foreground border-0 rounded-full h-12 px-6 placeholder:text-secondary-foreground/70"
          />
          
          <Input
            type="password"
            placeholder="Insira sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-secondary text-secondary-foreground border-0 rounded-full h-12 px-6 placeholder:text-secondary-foreground/70"
          />
          
          <div className="flex justify-center pt-4">
            <Button
              type="submit"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-8 h-10 font-medium"
            >
              Entrar
            </Button>
          </div>
        </form>

        <div className="flex justify-center mt-6">
          <Button
            type="button"
            onClick={() => navigate("/signup")}
            variant="outline"
            className="bg-secondary text-secondary-foreground border-0 hover:bg-secondary/90 rounded-full px-6 h-9 text-sm font-medium"
          >
            Crie sua conta
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Login;
