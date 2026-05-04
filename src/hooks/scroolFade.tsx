import { useState, useEffect, useRef } from 'react';

const useElementOnScreen = () => {
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            // Actualizamos el estado basado en si el elemento es visible
            setIsVisible(entry.isIntersecting);
        }, {
            root: null, // usa el viewport del navegador
            rootMargin: "0px",
            threshold: 0.2 // se activa cuando el 20% del elemento es visible
        });

        const target = containerRef.current;
        if (target) observer.observe(target);

        return () => {
            if (target) observer.unobserve(target);
        };
    }, []);

    // Retornamos la referencia para el elemento y su estado actual
    return {containerRef, isVisible};
};

export default useElementOnScreen;