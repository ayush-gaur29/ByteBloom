import { MotionConfig } from 'framer-motion';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

export function MainLayout({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F7F2] text-[#0B1912]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
