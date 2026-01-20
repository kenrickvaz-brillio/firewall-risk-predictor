import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

interface LayoutProps {
    children: React.ReactNode;
    activePage: string;
    onNavigate: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
    return (
        <div className="app-container">
            <Sidebar activePage={activePage} onNavigate={onNavigate} />
            <TopBar />
            <main className="main-content bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
                <div className="max-w-[1600px] mx-auto h-full">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
