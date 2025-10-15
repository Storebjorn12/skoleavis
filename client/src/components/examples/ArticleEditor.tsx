import ArticleEditor from '../ArticleEditor';

export default function ArticleEditorExample() {
  const handleSave = (data: any) => {
    console.log('Saving article:', data);
  };

  return <ArticleEditor onSave={handleSave} />;
}
