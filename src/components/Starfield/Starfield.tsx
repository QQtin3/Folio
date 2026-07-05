import { useMemo } from "react";
import "./Starfield.css";

interface Star {
	id: number;
	top: number;
	left: number;
	size: number;
	delay: number;
	duration: number;
}

interface StarfieldProps {
	/** Number of stars to scatter. Defaults to a calm, light field. */
	count?: number;
}

const createStars = (count: number): Star[] =>
	Array.from({ length: count }, (_, index) => ({
		id: index,
		top: Math.random() * 100,
		left: Math.random() * 100,
		size: Math.random() * 2 + 1,
		delay: Math.random() * 6,
		duration: Math.random() * 4 + 3,
	}));

/**
 * Decorative, fixed starry background. Purely presentational and hidden
 * from assistive tech.
 */
function Starfield({ count = 90 }: StarfieldProps) {
	const stars = useMemo(() => createStars(count), [count]);

	return (
		<div className="starfield" aria-hidden="true">
			<div className="starfield-nebula" />
			<div className="starfield-stars">
				{stars.map((star) => (
					<span
						key={star.id}
						className="starfield-star"
						style={{
							top: `${star.top}%`,
							left: `${star.left}%`,
							width: `${star.size}px`,
							height: `${star.size}px`,
							animationDelay: `${star.delay}s`,
							animationDuration: `${star.duration}s`,
						}}
					/>
				))}
			</div>
		</div>
	);
}

export default Starfield;
