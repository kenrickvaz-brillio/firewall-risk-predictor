import React from 'react';
import Wizard from '../components/Assessment/Wizard';

const NewAssessmentPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-2xl font-bold text-white mb-6">New Firewall Change Assessment</h1>
            <Wizard />
        </div>
    );
};

export default NewAssessmentPage;
