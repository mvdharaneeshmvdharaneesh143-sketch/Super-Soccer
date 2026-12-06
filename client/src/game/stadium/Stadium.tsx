import { useMemo } from 'react';
import { DEFAULT_PITCH_DIMENSIONS } from '../types';

const LINE_HEIGHT = 0.02;
const LINE_THICKNESS = 0.14;
const LINE_COLOR = '#e6f7ef';

function GoalStructure({ side }: { side: 'left' | 'right' }) {
  const { length, goalWidth, goalHeight, goalDepth } = DEFAULT_PITCH_DIMENSIONS;
  const xSign = side === 'left' ? -1 : 1;
  const lineX = xSign * (length / 2);
  const backX = lineX + xSign * goalDepth;
  const halfGoal = goalWidth / 2;
  const accentColor = side === 'left' ? '#00ff87' : '#00d8ff';

  return (
    <group>
      {/* Left & Right Goal Posts */}
      <mesh position={[lineX, goalHeight / 2, -halfGoal]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, goalHeight, 12]} />
        <meshStandardMaterial color="#f0f6fc" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[lineX, goalHeight / 2, halfGoal]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, goalHeight, 12]} />
        <meshStandardMaterial color="#f0f6fc" metalness={0.6} roughness={0.25} />
      </mesh>

      {/* Crossbar */}
      <mesh position={[lineX, goalHeight, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, goalWidth + 0.18, 12]} />
        <meshStandardMaterial color="#f0f6fc" metalness={0.6} roughness={0.25} />
      </mesh>

      {/* Back Support Frame */}
      <mesh position={[backX, goalHeight / 2, -halfGoal]}>
        <cylinderGeometry args={[0.06, 0.06, goalHeight, 8]} />
        <meshStandardMaterial color="#7d90a8" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[backX, goalHeight / 2, halfGoal]}>
        <cylinderGeometry args={[0.06, 0.06, goalHeight, 8]} />
        <meshStandardMaterial color="#7d90a8" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[backX, goalHeight, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, goalWidth, 8]} />
        <meshStandardMaterial color="#7d90a8" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Top Depth Bars */}
      <mesh position={[lineX + (xSign * goalDepth) / 2, goalHeight, -halfGoal]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, goalDepth, 8]} />
        <meshStandardMaterial color="#7d90a8" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[lineX + (xSign * goalDepth) / 2, goalHeight, halfGoal]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, goalDepth, 8]} />
        <meshStandardMaterial color="#7d90a8" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Translucent Neon-Tinted Goal Net */}
      <mesh position={[backX, goalHeight / 2, 0]}>
        <boxGeometry args={[0.04, goalHeight, goalWidth]} />
        <meshStandardMaterial
          color={accentColor}
          transparent
          opacity={0.18}
          wireframe
        />
      </mesh>
      <mesh position={[lineX + (xSign * goalDepth) / 2, goalHeight, 0]}>
        <boxGeometry args={[goalDepth, 0.04, goalWidth]} />
        <meshStandardMaterial color={accentColor} transparent opacity={0.16} wireframe />
      </mesh>
    </group>
  );
}

function FloodlightTower({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Pylon */}
      <mesh position={[0, 12, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.65, 24, 10]} />
        <meshStandardMaterial color="#182232" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* Light Head */}
      <mesh position={[0, 24.4, 0]}>
        <boxGeometry args={[3.4, 1.4, 1.2]} />
        <meshStandardMaterial color="#0e1522" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Emissive Floodlight Panel */}
      <mesh position={[0, 24.2, 0]}>
        <boxGeometry args={[3.1, 0.9, 1.3]} />
        <meshStandardMaterial
          color="#d7fff0"
          emissive="#8dffce"
          emissiveIntensity={1.8}
        />
      </mesh>
    </group>
  );
}

export function Stadium() {
  const {
    length,
    width,
    penaltyAreaLength,
    penaltyAreaWidth,
    goalAreaLength,
    goalAreaWidth,
    centerCircleRadius,
  } = DEFAULT_PITCH_DIMENSIONS;

  const halfL = length / 2;
  const halfW = width / 2;

  const turfStripes = useMemo(() => {
    const count = 12;
    const stripeWidth = length / count;
    return Array.from({ length: count }, (_, idx) => ({
      x: -halfL + stripeWidth * (idx + 0.5),
      width: stripeWidth,
      color: idx % 2 === 0 ? '#0c3b28' : '#0f4730',
    }));
  }, [halfL, length]);

  return (
    <group name="super-soccer-stadium">
      {/* Outer Stadium Concrete Apron */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[128, 96]} />
        <meshStandardMaterial color="#070b12" roughness={0.9} />
      </mesh>

      {/* Pitch Surround Margin */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.015, 0]} receiveShadow>
        <planeGeometry args={[length + 8, width + 8]} />
        <meshStandardMaterial color="#091a16" roughness={0.85} />
      </mesh>

      {/* Striped Turf Pitch */}
      {turfStripes.map((stripe, index) => (
        <mesh
          key={index}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[stripe.x, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[stripe.width, width]} />
          <meshStandardMaterial color={stripe.color} roughness={0.82} metalness={0.04} />
        </mesh>
      ))}

      {/* Pitch Outer Touchlines & Goal Lines */}
      <mesh position={[0, LINE_HEIGHT, -halfW]}>
        <boxGeometry args={[length + LINE_THICKNESS, 0.01, LINE_THICKNESS]} />
        <meshStandardMaterial color={LINE_COLOR} />
      </mesh>
      <mesh position={[0, LINE_HEIGHT, halfW]}>
        <boxGeometry args={[length + LINE_THICKNESS, 0.01, LINE_THICKNESS]} />
        <meshStandardMaterial color={LINE_COLOR} />
      </mesh>
      <mesh position={[-halfL, LINE_HEIGHT, 0]}>
        <boxGeometry args={[LINE_THICKNESS, 0.01, width]} />
        <meshStandardMaterial color={LINE_COLOR} />
      </mesh>
      <mesh position={[halfL, LINE_HEIGHT, 0]}>
        <boxGeometry args={[LINE_THICKNESS, 0.01, width]} />
        <meshStandardMaterial color={LINE_COLOR} />
      </mesh>

      {/* Halfway Line */}
      <mesh position={[0, LINE_HEIGHT, 0]}>
        <boxGeometry args={[LINE_THICKNESS, 0.01, width]} />
        <meshStandardMaterial color={LINE_COLOR} />
      </mesh>

      {/* Center Circle & Center Spot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, LINE_HEIGHT, 0]}>
        <ringGeometry args={[centerCircleRadius - LINE_THICKNESS / 2, centerCircleRadius + LINE_THICKNESS / 2, 64]} />
        <meshStandardMaterial color={LINE_COLOR} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, LINE_HEIGHT, 0]}>
        <circleGeometry args={[0.32, 24]} />
        <meshStandardMaterial color="#00ff87" emissive="#00ff87" emissiveIntensity={0.6} />
      </mesh>

      {/* Left & Right Penalty Boxes & Goal Boxes */}
      {([-1, 1] as const).map((sign) => {
        const boxCenterX = sign * (halfL - penaltyAreaLength / 2);
        const boxEdgeX = sign * (halfL - penaltyAreaLength);
        const goalBoxEdgeX = sign * (halfL - goalAreaLength);
        return (
          <group key={sign}>
            {/* Penalty Area */}
            <mesh position={[boxEdgeX, LINE_HEIGHT, 0]}>
              <boxGeometry args={[LINE_THICKNESS, 0.01, penaltyAreaWidth]} />
              <meshStandardMaterial color={LINE_COLOR} />
            </mesh>
            <mesh position={[boxCenterX, LINE_HEIGHT, -penaltyAreaWidth / 2]}>
              <boxGeometry args={[penaltyAreaLength, 0.01, LINE_THICKNESS]} />
              <meshStandardMaterial color={LINE_COLOR} />
            </mesh>
            <mesh position={[boxCenterX, LINE_HEIGHT, penaltyAreaWidth / 2]}>
              <boxGeometry args={[penaltyAreaLength, 0.01, LINE_THICKNESS]} />
              <meshStandardMaterial color={LINE_COLOR} />
            </mesh>

            {/* Goal Area */}
            <mesh position={[goalBoxEdgeX, LINE_HEIGHT, 0]}>
              <boxGeometry args={[LINE_THICKNESS, 0.01, goalAreaWidth]} />
              <meshStandardMaterial color={LINE_COLOR} />
            </mesh>
            <mesh position={[sign * (halfL - goalAreaLength / 2), LINE_HEIGHT, -goalAreaWidth / 2]}>
              <boxGeometry args={[goalAreaLength, 0.01, LINE_THICKNESS]} />
              <meshStandardMaterial color={LINE_COLOR} />
            </mesh>
            <mesh position={[sign * (halfL - goalAreaLength / 2), LINE_HEIGHT, goalAreaWidth / 2]}>
              <boxGeometry args={[goalAreaLength, 0.01, LINE_THICKNESS]} />
              <meshStandardMaterial color={LINE_COLOR} />
            </mesh>
          </group>
        );
      })}

      {/* Goals */}
      <GoalStructure side="left" />
      <GoalStructure side="right" />

      {/* Neon LED Perimeter Ad Boards */}
      <mesh position={[0, 0.55, -halfW - 3.6]}>
        <boxGeometry args={[length + 6, 1.0, 0.3]} />
        <meshStandardMaterial color="#0c1522" />
      </mesh>
      <mesh position={[0, 0.62, -halfW - 3.43]}>
        <boxGeometry args={[length + 5.6, 0.18, 0.04]} />
        <meshStandardMaterial color="#00ff87" emissive="#00ff87" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0, 0.55, halfW + 3.6]}>
        <boxGeometry args={[length + 6, 1.0, 0.3]} />
        <meshStandardMaterial color="#0c1522" />
      </mesh>
      <mesh position={[0, 0.62, halfW + 3.43]}>
        <boxGeometry args={[length + 5.6, 0.18, 0.04]} />
        <meshStandardMaterial color="#00d8ff" emissive="#00d8ff" emissiveIntensity={1.0} />
      </mesh>

      {/* Tiered Futuristic Stands */}
      <mesh position={[0, 3.2, -halfW - 9.5]} receiveShadow>
        <boxGeometry args={[length + 14, 6.4, 8]} />
        <meshStandardMaterial color="#0d1420" roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.2, halfW + 9.5]} receiveShadow>
        <boxGeometry args={[length + 14, 6.4, 8]} />
        <meshStandardMaterial color="#0d1420" roughness={0.85} />
      </mesh>
      <mesh position={[-halfL - 10, 3.2, 0]} receiveShadow>
        <boxGeometry args={[8, 6.4, width + 12]} />
        <meshStandardMaterial color="#0d1420" roughness={0.85} />
      </mesh>
      <mesh position={[halfL + 10, 3.2, 0]} receiveShadow>
        <boxGeometry args={[8, 6.4, width + 12]} />
        <meshStandardMaterial color="#0d1420" roughness={0.85} />
      </mesh>

      {/* Corner Floodlight Towers */}
      <FloodlightTower position={[-halfL - 9, 0, -halfW - 8]} />
      <FloodlightTower position={[halfL + 9, 0, -halfW - 8]} />
      <FloodlightTower position={[-halfL - 9, 0, halfW + 8]} />
      <FloodlightTower position={[halfL + 9, 0, halfW + 8]} />
    </group>
  );
}
