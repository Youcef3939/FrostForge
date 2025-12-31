import { useEffect, useState } from 'react';

const Snowflakes = () => {
    const [flakes, setFlakes] = useState([]);

    useEffect(() => {
        // Generate flakes client-side to avoid hydration mismatch if possible, 
        // or just static set.
        const newFlakes = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            animationDuration: `${5 + Math.random() * 10}s`,
            opacity: Math.random(),
            size: `${0.5 + Math.random() * 0.5}em`
        }));
        setFlakes(newFlakes);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {flakes.map((flake) => (
                <div
                    key={flake.id}
                    className="snowflake"
                    style={{
                        left: flake.left,
                        animationDuration: flake.animationDuration,
                        opacity: flake.opacity,
                        fontSize: flake.size
                    }}
                >
                    ❄
                </div>
            ))}
        </div>
    );
};

export default Snowflakes;
