import React from 'react';
import { brandAssets } from '../../registries/asset-registry/brandAssets';

const Footer = () => {
  return (
    <footer className="bg-background-secondary border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <img src={brandAssets.wordmark} alt="INSOCTOR" className="h-[32px] md:h-[40px] object-contain mb-6 block" />
            <p className="text-text-secondary text-sm">
              Autonomous Security Operations. Governed by AI. Trusted by Humans.
            </p>
          </div>
          
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">AI Triage</a></li>
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Threat Intelligence</a></li>
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Attack Story Generator</a></li>
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Playbook Builder</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">About</a></li>
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Careers</a></li>
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Contact</a></li>
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Partners</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-text-secondary hover:text-accent-primary text-sm transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-secondary/60 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} INSOCTOR. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {/* Social Placeholders */}
            <a href="#" className="text-text-secondary/60 hover:text-accent-primary transition-colors">
              <span className="sr-only">Twitter</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
            </a>
            <a href="#" className="text-text-secondary/60 hover:text-accent-primary transition-colors">
              <span className="sr-only">LinkedIn</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
