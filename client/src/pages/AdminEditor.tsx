import { useLocation } from "wouter";
import ArticleEditor from "@/components/ArticleEditor";
import { useToast } from "@/hooks/use-toast";

export default function AdminEditor() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSave = (data: any) => {
    console.log('Saving article:', data);
    toast({
      title: "Artikkel lagret!",
      description: "Artikkelen har blitt lagret.",
    });
    setLocation("/admin");
  };

  return <ArticleEditor onSave={handleSave} />;
}
