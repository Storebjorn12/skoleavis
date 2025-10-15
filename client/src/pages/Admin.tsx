import { useState } from "react";
import { useLocation } from "wouter";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";
import { useToast } from "@/hooks/use-toast";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const mockArticles = [
    {
      id: "1",
      title: "Skolens nye laboratorie åpner neste uke",
      category: "nyheter",
      author: "Emma Larsen",
      date: "14. oktober 2025",
      status: "published" as const
    },
    {
      id: "2",
      title: "Fotballaget vinner regionsfinalen",
      category: "sport",
      author: "Jonas Berg",
      date: "13. oktober 2025",
      status: "published" as const
    }
  ];

  const handleLogin = (password: string) => {
    if (password === "123456") {
      setIsAuthenticated(true);
      toast({
        title: "Velkommen!",
        description: "Du er nå logget inn som administrator.",
      });
    } else {
      toast({
        title: "Feil passord",
        description: "Vennligst prøv igjen.",
        variant: "destructive",
      });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    toast({
      title: "Logget ut",
      description: "Du er nå logget ut.",
    });
  };

  const handleDelete = (id: string) => {
    console.log('Delete article:', id);
    toast({
      title: "Artikkel slettet",
      description: "Artikkelen har blitt slettet.",
    });
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return <AdminDashboard articles={mockArticles} onLogout={handleLogout} onDelete={handleDelete} />;
}
