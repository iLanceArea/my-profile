import { useEffect, useRef, useState } from "react";

export default function withReveal(WrappedComponent) {
  function Revealed(props) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    return (
      <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
        <WrappedComponent {...props} />
      </div>
    );
  }

  Revealed.displayName = `withReveal(${WrappedComponent.name || "Component"})`;
  return Revealed;
}