import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Menu, User, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const routes = [
    {
      title: "Caminho mais rápido",
      time: "21 Minutos",
      address: "Não sei o que sei la das quantas"
    },
    {
      title: "Caminho mediano",
      time: "25 Minutos",
      address: "Não sei o que sei la das quantas"
    },
    {
      title: "Caminho demorado",
      time: "30 Minutos",
      address: "Não sei o que sei la das quantas"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out bg-sidebar-background w-64 z-50 flex flex-col`}
      >
        <div className="p-6 space-y-4">
          <h2 className="text-sidebar-foreground text-xl font-semibold">Menu</h2>
          <nav className="space-y-2">
            <button
              onClick={() => navigate("/home")}
              className="w-full text-left px-4 py-2 text-sidebar-link hover:bg-sidebar-link/10 rounded-lg transition-colors"
            >
              Conta
            </button>
            <button
              onClick={() => navigate("/profile")}
              className="w-full text-left px-4 py-2 text-sidebar-foreground hover:bg-sidebar-link/10 rounded-lg transition-colors"
            >
              Endereços
            </button>
          </nav>
        </div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <div className="bg-sidebar-background p-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-sidebar-foreground"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
          
          <div className="flex-1">
            <Input
              placeholder="Coloque o endereço desejado"
              className="bg-secondary text-secondary-foreground border-0 rounded-full h-12 px-6 placeholder:text-secondary-foreground/70 max-w-2xl"
            />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="text-sidebar-foreground"
            onClick={() => navigate("/profile")}
          >
            <User className="h-6 w-6" />
          </Button>
        </div>

        {/* Route Cards */}
        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {routes.map((route, index) => (
              <Card
                key={index}
                className="bg-card border-0 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="aspect-video bg-card" />
                <div className="bg-secondary p-6 space-y-2">
                  <h3 className="text-secondary-foreground font-bold text-lg">
                    {route.title}
                  </h3>
                  <p className="text-secondary-foreground text-sm">
                    Tempo de trajeto: <span className="font-semibold">{route.time}</span>
                  </p>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-secondary-foreground mt-0.5 flex-shrink-0" />
                    <p className="text-secondary-foreground text-sm">
                      Endereço: {route.address}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
