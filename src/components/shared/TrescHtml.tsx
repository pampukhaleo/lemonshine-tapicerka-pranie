// Treść z edytora wizualnego panelu /adminpage. Wygląd w src/index.css (.tresc-panel).
const TrescHtml = ({ html }: { html: string }) => (
  <div className="tresc-panel not-prose" dangerouslySetInnerHTML={{ __html: html }} />
);

export default TrescHtml;
