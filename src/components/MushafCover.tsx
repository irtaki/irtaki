import React from 'react';

interface MushafCoverProps {
  onClick: () => void;
}

const MushafCover: React.FC<MushafCoverProps> = ({ onClick }) => {
  console.log('MushafCover rendering');
  
  return (
    <div className="container">
      <div className="mushaf-cover" onClick={onClick} role="button" tabIndex={0}>
        <div className="mushaf-cover-content">
          <h1 className="mushaf-title arabic">
            المصحف الشريف
          </h1>
          <p className="mushaf-subtitle">
            Irtaki - Application de Mémorisation du Coran
          </p>
          <div className="mushaf-decoration">
            <div className="islamic-pattern"></div>
          </div>
          <p className="mushaf-instruction">
            اضغط للدخول
          </p>
        </div>
      </div>
    </div>
  );
};

export default MushafCover;
