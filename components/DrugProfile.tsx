import React from 'react';
import type { DrugProfileData, Brand, ClinicalCase } from '../types';
import { DoseCalculator } from './DoseCalculator';
import { InfoIcon, SyringeIcon, PillIcon, BookIcon, AlertTriangleIcon, FlaskConicalIcon, StethoscopeIcon, UsersIcon, FileTextIcon, DnaIcon, ClipboardDocumentListIcon, LeafIcon, UtensilsIcon, DownArrowIcon } from './IconComponents';

interface DrugProfileProps {
  profile: DrugProfileData;
  drugName: string;
}

const ProfileCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; className?: string }> = ({ title, icon, children, className = '' }) => (
  <div className={`bg-white p-6 rounded-xl shadow-lg border border-brand-pink-100 flex flex-col ${className}`}>
    <div className="flex items-center justify-center mb-4 text-center">
        {icon}
        <h3 className="text-xl font-semibold text-brand-pink-800">{title}</h3>
    </div>
    <div className="text-gray-700 space-y-3 text-center flex-grow">
        {children}
    </div>
  </div>
);

const renderList = (items: string[] | undefined) => {
    if (!items || items.length === 0) return <p className="text-gray-500 text-sm">N/A</p>;
    return (
        <ul className="list-disc list-inside text-left pl-2 space-y-1">
            {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
    );
};

const MechanismOfActionVisualizer: React.FC<{ mechanism: string }> = ({ mechanism }) => {
    const steps = mechanism.split('->').map(step => step.trim()).filter(Boolean);

    return (
        <div className="flex flex-col items-center gap-4 w-full">
            {steps.map((step, index) => (
                <React.Fragment key={index}>
                    <div className="bg-brand-pink-50 border border-brand-pink-200 rounded-lg px-4 py-2 shadow-sm text-center w-full md:w-3/4">
                        <p className="font-medium text-brand-pink-900">{step}</p>
                    </div>
                    {index < steps.length - 1 && (
                        <DownArrowIcon className="w-6 h-6 text-brand-pink-400" />
                    )}
                </React.Fragment>
            ))}
        </div>
    );
};


export const DrugProfile: React.FC<DrugProfileProps> = ({ profile, drugName }) => {
  const {
    introduction, mechanismOfAction, therapeuticUses, adverseDrugReactions, blackBoxWarning,
    drugDrugInteractions, drugFoodInteractions, drugHerbalInteractions, routesOfAdministration,
    pharmacokinetics, pharmacodynamics, contraindications, commonPakistaniBrands,
    adultDose, pediatricDose, clinicalCases, referenceList
  } = profile;

  return (
    <div className="animate-fade-in space-y-8">
        <header className="text-center p-8 bg-white rounded-xl shadow-lg border border-brand-pink-100">
            <h2 className="text-4xl font-bold capitalize text-brand-pink-700">{drugName}</h2>
        </header>
        
        <ProfileCard title="Introduction" icon={<InfoIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
            <p className="text-left">{introduction}</p>
        </ProfileCard>

        <ProfileCard title="Mechanism of Action" icon={<FlaskConicalIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
            <MechanismOfActionVisualizer mechanism={mechanismOfAction} />
        </ProfileCard>

        <ProfileCard title="Therapeutic Uses" icon={<StethoscopeIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
            <div className="text-left space-y-4">
                <div>
                    <h4 className="font-semibold text-lg">FDA Approved Uses</h4>
                    {renderList(therapeuticUses.fdaApproved)}
                </div>
                <div>
                    <h4 className="font-semibold text-lg">Global Uses</h4>
                    {renderList(therapeuticUses.global)}
                </div>
                <div>
                    <h4 className="font-semibold text-lg">Off-Label Uses</h4>
                    {renderList(therapeuticUses.offLabel)}
                </div>
            </div>
        </ProfileCard>

        <ProfileCard title="Adverse Drug Reactions" icon={<AlertTriangleIcon className="w-6 h-6 mr-3 text-yellow-500" />}>
            {blackBoxWarning && (
                <div className="mb-4 p-4 border-l-4 border-black bg-gray-800 text-white rounded-md shadow-lg text-left">
                    <h4 className="font-bold text-lg flex items-center">
                        <AlertTriangleIcon className="w-6 h-6 mr-2 text-white" />
                        Black Box Warning
                    </h4>
                    <p className="mt-2">{blackBoxWarning}</p>
                </div>
            )}
             <div className="text-left space-y-4">
                <div>
                    <h4 className="font-semibold text-lg">Common ADRs</h4>
                    {renderList(adverseDrugReactions.common)}
                </div>
                <div>
                    <h4 className="font-semibold text-lg">Severe ADRs</h4>
                    {renderList(adverseDrugReactions.severe)}
                </div>
                <div>
                    <h4 className="font-semibold text-lg">Rare ADRs</h4>
                    {renderList(adverseDrugReactions.rare)}
                </div>
            </div>
        </ProfileCard>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <ProfileCard title="Pharmacokinetics" icon={<FlaskConicalIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
                <ul className="text-left space-y-2">
                    <li><strong>Absorption:</strong> {pharmacokinetics.absorption}</li>
                    <li><strong>Distribution:</strong> {pharmacokinetics.distribution}</li>
                    <li><strong>Metabolism:</strong> {pharmacokinetics.metabolism}</li>
                    <li><strong>Excretion:</strong> {pharmacokinetics.excretion}</li>
                </ul>
            </ProfileCard>

            <ProfileCard title="Pharmacodynamics" icon={<FlaskConicalIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
                <p className="text-left">{pharmacodynamics}</p>
            </ProfileCard>
            
            <ProfileCard title="Routes of Administration" icon={<SyringeIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
                {renderList(routesOfAdministration)}
            </ProfileCard>

             <ProfileCard title="Contraindications" icon={<AlertTriangleIcon className="w-6 h-6 mr-3 text-red-500" />}>
                {renderList(contraindications)}
            </ProfileCard>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProfileCard title="Dose" icon={<FileTextIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
                <div className="space-y-4 text-left">
                    <div>
                        <h4 className="font-semibold text-lg">Adult Dose</h4>
                        <p>{adultDose}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg">Pediatric Dose</h4>
                        <p>{pediatricDose}</p>
                    </div>
                </div>
            </ProfileCard>
            <DoseCalculator pediatricDoseInfo={pediatricDose} />
        </div>
        
        <ProfileCard title="Interactions" icon={<UsersIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
            <div className="text-left space-y-4">
                {drugDrugInteractions?.length > 0 && (
                    <div>
                        <h4 className="font-semibold text-lg flex items-center"><PillIcon className="w-5 h-5 mr-2 text-blue-500"/>Drug-Drug Interactions</h4>
                        {renderList(drugDrugInteractions)}
                    </div>
                )}
                {drugFoodInteractions?.length > 0 && (
                    <div>
                        <h4 className="font-semibold text-lg flex items-center"><UtensilsIcon className="w-5 h-5 mr-2 text-orange-500"/>Drug-Food Interactions</h4>
                        {renderList(drugFoodInteractions)}
                    </div>
                )}
                {drugHerbalInteractions?.length > 0 && (
                    <div>
                        <h4 className="font-semibold text-lg flex items-center"><LeafIcon className="w-5 h-5 mr-2 text-green-500"/>Drug-Herbal Interactions</h4>
                        {renderList(drugHerbalInteractions)}
                    </div>
                )}
            </div>
        </ProfileCard>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProfileCard title="Common Pakistani Brands" icon={<UsersIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-brand-pink-50">
                            <tr>
                                <th className="p-2 font-semibold">Brand Name</th>
                                <th className="p-2 font-semibold">Company Name</th>
                            </tr>
                        </thead>
                        <tbody>
                            {commonPakistaniBrands.map((brand: Brand, index: number) => (
                                <tr key={index} className="border-b border-brand-pink-100">
                                    <td className="p-2">{brand.brandName}</td>
                                    <td className="p-2">{brand.companyName}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </ProfileCard>

            <ProfileCard title="Clinical Cases" icon={<ClipboardDocumentListIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
                <div className="space-y-4 text-left">
                    {clinicalCases.map((c: ClinicalCase, index: number) => (
                        <div key={index} className="p-2 border-b border-brand-pink-100 last:border-b-0">
                           <h4 className="font-semibold">Case {index + 1}</h4>
                           <p className="text-sm">{c.case}</p>
                           <h5 className="font-semibold mt-2">Solution</h5>
                           <p className="text-sm">{c.solution}</p>
                        </div>
                    ))}
                </div>
            </ProfileCard>
        </div>
        
        <ProfileCard title="References" icon={<BookIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
             <ul className="list-disc list-inside pl-2 space-y-1 text-left">
                {referenceList.map((item, index) => (
                    <li key={index}>
                        <a href={item} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                            {item}
                        </a>
                    </li>
                ))}
            </ul>
        </ProfileCard>
    </div>
  );
};