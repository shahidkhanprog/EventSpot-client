import { Suspense } from "react";
import { motion } from "framer-motion";
import { useLocation, Outlet } from "react-router-dom";
import LoadingSpinner from "../common/LoadingSpinner";

/**
 * Page transition wrapper. Suspense covers the lazily loaded route chunks, so
 * the navbar and footer stay on screen while a page's code is downloaded.
 */
const LayoutWrapper = () => {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Suspense
        fallback={
          <div className="flex justify-center items-center min-h-[60vh]">
            <LoadingSpinner size="lg" />
          </div>
        }
      >
        <Outlet />
      </Suspense>
    </motion.div>
  );
};

export default LayoutWrapper;
