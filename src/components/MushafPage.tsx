import type { PageData, MushafLine } from '../types/quran';
import './MushafPage.css';

interface Props {
  pageData: PageData;
}

const LineComponent = ({ line }: { line: MushafLine }) => {
  const className = `line ${line.type}`;
  return (
    <div className={className} data-line={line.lineNumber}>
      <span>{line.content}</span>
    </div>
  );
};

export const MushafPage = ({ pageData }: Props) => {
  return (
    <div className="mushaf-page" data-page={pageData.pageNumber}>
      <div className="header">
        <span>الجزء {pageData.jozz}</span>
        <span>صفحة {pageData.pageNumber}</span>
      </div>
      <div className="lines">
        {pageData.lines.map(line => (
          <LineComponent key={line.lineNumber} line={line} />
        ))}
      </div>
    </div>
  );
};
