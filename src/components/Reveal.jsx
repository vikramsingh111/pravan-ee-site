import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, className = '', style = {}, as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    // Immediate reveal if already visible in viewport on mount/route change
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 20 && rect.bottom > 0) {
      const raf = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 20px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal${inView ? ' in-view' : ''} ${className}`.trim()} style={style} {...rest}>
      {children}
    </Tag>
  );
}
