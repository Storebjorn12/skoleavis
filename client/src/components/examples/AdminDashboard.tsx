import AdminDashboard from '../AdminDashboard';

export default function AdminDashboardExample() {
  const articles = [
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
    },
    {
      id: "3",
      title: "Intervju med ny rektor - kommer snart",
      category: "nyheter",
      author: "Sofia Andersen",
      date: "15. oktober 2025",
      status: "draft" as const
    }
  ];

  const handleLogout = () => {
    console.log('Logging out...');
  };

  const handleDelete = (id: string) => {
    console.log('Deleting article:', id);
  };

  return <AdminDashboard articles={articles} onLogout={handleLogout} onDelete={handleDelete} />;
}
