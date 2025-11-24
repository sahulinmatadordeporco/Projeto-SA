import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Menu, Mail, Phone } from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
              className="w-full text-left px-4 py-2 text-sidebar-foreground hover:bg-sidebar-link/10 rounded-lg transition-colors"
            >
              Conta
            </button>
            <button
              onClick={() => navigate("/profile")}
              className="w-full text-left px-4 py-2 text-sidebar-link hover:bg-sidebar-link/10 rounded-lg transition-colors"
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
        <div className="bg-sidebar-background p-4 flex items-center">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-sidebar-foreground"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Profile Card */}
        <div className="p-6 md:p-8">
          <Card className="bg-card border-0 rounded-3xl p-8 shadow-xl max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-card-foreground mb-8">
              Perfil
            </h1>

            <div className="space-y-6">
              {/* Email Section */}
              <div className="flex items-center justify-between bg-secondary rounded-full px-6 py-3">
                <span className="text-secondary-foreground font-medium">
                  endegadadda@gmail.com
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-secondary-foreground hover:bg-transparent"
                >
                  Editar...
                </Button>
              </div>

              {/* Password Section */}
              <div className="flex items-center justify-between bg-secondary rounded-full px-6 py-3">
                <span className="text-secondary-foreground font-medium">
                  ••••••••••
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-secondary-foreground hover:bg-transparent"
                >
                  Trocar senha...
                </Button>
              </div>

              {/* Contact Info */}
              <div className="mt-8">
                <h2 className="text-card-foreground text-xl font-semibold mb-4">
                  Formas de contato
                </h2>
                <div className="space-y-3 text-card-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    <span>Email: empresadoscars@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    <span>Whatsapp: (48)999999999</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
