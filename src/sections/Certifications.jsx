import React, { useState } from 'react';
import { Award, ExternalLink, X, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SectionTitle from '../components/SectionTitle';

const Certifications = () => {
  const { certifications } = portfolioData;
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section title */}
        <SectionTitle
          tag="Certifications"
          title="Verified Credentials"
          subtitle="Coursework completion records and software engineering certifications."
          center={true}
        />

        {/* Certifications grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 select-text mt-8">
          {certifications.map((cert, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedCert(cert)}
              className="prof-card rounded-2xl p-6 border border-lightBorder hover:-translate-y-1 duration-300 cursor-pointer group flex flex-col justify-between bg-white"
            >
              <div>
                {/* Certification Icon */}
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100/50 text-accentOrange flex items-center justify-center mb-4 group-hover:bg-orange-100 group-hover:text-accentOrangeDark duration-300 shadow-sm flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>

                <h3 className="text-sm font-extrabold text-textCharcoal mb-2 tracking-tight line-clamp-2 group-hover:text-accentOrange duration-300">
                  {cert.title}
                </h3>
                
                <p className="text-xs text-textMuted font-bold mb-4">
                  Issuer: {cert.issuer}
                </p>
              </div>

              <div className="border-t border-lightBorder pt-3 flex items-center justify-between text-[11px] font-bold text-accentOrange">
                <span>View Details</span>
                <ExternalLink className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-[#222222]/30 backdrop-blur-sm"
              onClick={() => setSelectedCert(null)}
            />
            
            {/* Modal Body */}
            <div className="bg-white border border-lightBorder rounded-3xl w-full max-w-lg p-6 relative z-10 shadow-2xl select-text">
              {/* Close Button */}
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 text-textMuted hover:text-textCharcoal p-1.5 rounded-full hover:bg-lightBgSec transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-[10px] font-bold text-accentOrange uppercase tracking-wider mb-2 select-none">
                <CheckCircle className="w-4 h-4" />
                <span>Verified Credential</span>
              </div>

              <h3 className="text-lg md:text-xl font-extrabold text-textCharcoal mb-1 tracking-tight pr-6 font-heading">
                {selectedCert.title}
              </h3>
              
              <p className="text-xs font-bold text-textMuted mb-6">
                Issued by {selectedCert.issuer}
              </p>

              {/* Certificate Mock Illustration */}
              <div className="border border-lightBorder rounded-2xl p-6 bg-lightBgSec mb-6 flex flex-col items-center text-center select-none">
                <FileText className="w-12 h-12 text-lightBorder mb-3" />
                <span className="text-sm font-extrabold text-textCharcoal">
                  DINESH S
                </span>
                <span className="text-[10px] text-textMuted font-bold uppercase tracking-widest mt-1">
                  Recipient Credential Record
                </span>
              </div>

              {/* Modal footer CTAs */}
              <div className="flex gap-3 justify-end items-center select-none">
                <button 
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-textMuted hover:text-textCharcoal transition-colors cursor-pointer"
                >
                  Close
                </button>
                
                {selectedCert.verificationUrl === "#" || !selectedCert.verificationUrl ? (
                  <span className="inline-flex items-center gap-1.5 bg-lightBgSec text-textMuted/50 text-[10px] font-bold px-4 py-2.5 rounded-full border border-lightBorder cursor-not-allowed select-none">
                    <span>Verify (N/A)</span>
                    <AlertCircle className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <a 
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accentOrange hover:bg-accentOrangeDark text-white text-xs font-bold px-5 py-2.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Certifications;
export { Certifications };
