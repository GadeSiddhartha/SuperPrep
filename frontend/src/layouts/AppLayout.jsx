import Navbar from '../components/common/Navbar';

const AppLayout = ({ children }) => (
  <div className="min-h-screen bg-dark-900">
    <Navbar />
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {children}
    </main>
  </div>
);

export default AppLayout;
