import React from 'react';
import Section from './Section';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { GithubIcon, ExternalLinkIcon } from './icons';

const Contact: React.FC = () => {
    const { playClick } = useSoundEffects();
    const email = 'awais6javaid@gmail.com';
    const phone = '+923356620397';
    const location = 'Faisalabad / Lahore, Pakistan';
    const linkedInUrl = 'https://www.linkedin.com/in/awaisali-exe1';
    const githubUrl = 'https://github.com/awais-sufi';

    return (
        <Section id="contact" title="Get In Touch">
            <div className="max-w-2xl mx-auto text-center">
                <p className="text-lg text-text-secondary mb-8">
                    I'm open to collaboration, feedback, and opportunities to build useful web applications. Reach out by email, phone, LinkedIn, or GitHub.
                </p>
                
                <div className="flex flex-col items-center gap-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full text-left">
                        <a
                            href={`mailto:${email}`}
                            onClick={(e) => playClick(e)}
                            className="bg-glass-bg border border-glass-border rounded-lg p-4 hover:border-accent/60 transition-colors"
                        >
                            <span className="block text-xs uppercase tracking-widest text-accent font-bold mb-1">Email</span>
                            <span className="text-text-primary break-all">{email}</span>
                        </a>

                        <a
                            href={`tel:${phone}`}
                            onClick={(e) => playClick(e)}
                            className="bg-glass-bg border border-glass-border rounded-lg p-4 hover:border-accent/60 transition-colors"
                        >
                            <span className="block text-xs uppercase tracking-widest text-accent font-bold mb-1">Phone</span>
                            <span className="text-text-primary">{phone}</span>
                        </a>

                        <div className="bg-glass-bg border border-glass-border rounded-lg p-4">
                            <span className="block text-xs uppercase tracking-widest text-accent font-bold mb-1">Location</span>
                            <span className="text-text-primary">{location}</span>
                        </div>

                        <a
                            href={linkedInUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => playClick(e)}
                            className="bg-glass-bg border border-glass-border rounded-lg p-4 hover:border-accent/60 transition-colors"
                        >
                            <span className="block text-xs uppercase tracking-widest text-accent font-bold mb-1">LinkedIn</span>
                            <span className="text-text-primary inline-flex items-center gap-2">
                                awaisali-exe1
                                <ExternalLinkIcon size={14} />
                            </span>
                        </a>
                    </div>

                    <a 
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => playClick(e)}
                        className="inline-flex items-center gap-3 bg-accent text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-opacity-80 transition-transform transform hover:scale-105 shadow-lg hover:shadow-accent/50"
                    >
                        <GithubIcon size={22} />
                        <span>View GitHub</span>
                        <ExternalLinkIcon size={18} />
                    </a>
                </div>
            </div>
        </Section>
    );
};

export default Contact;
