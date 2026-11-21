import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// React Router doesn't scroll on navigation: scroll to #hash targets,
// otherwise to the top of the new page.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default ScrollManager;
