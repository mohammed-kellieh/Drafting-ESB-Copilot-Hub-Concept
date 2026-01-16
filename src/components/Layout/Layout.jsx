
import Sidebar from './Sidebar';
import Header from './Header';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
                <Header />
                <main style={{ flex: 1, padding: 'var(--spacing-xl)', backgroundColor: 'var(--color-background)' }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
