import React from 'react';
import { RoundedBox, Text } from '@react-three/drei';

export default function FlipperModel() {
    return (
        <group rotation={[0.2, -0.6, 0]} scale={0.7}>
            {/* Main Body */}
            <RoundedBox args={[2.8, 6.5, 1.2]} radius={0.3} smoothness={4} position={[0, 0, 0]}>
                <meshStandardMaterial color="#f0f0f0" roughness={0.4} />
            </RoundedBox>

            {/* Screen area (Black bezel) */}
            <RoundedBox args={[2.2, 1.6, 0.1]} radius={0.1} smoothness={4} position={[0, 1.6, 0.58]}>
                <meshStandardMaterial color="#111" />
            </RoundedBox>

            {/* Screen LCD (Orange) */}
            <mesh position={[0, 1.6, 0.63]}>
                <boxGeometry args={[1.8, 1.2, 0.02]} />
                <meshBasicMaterial color="#ff8c00" />
            </mesh>

            {/* Screen Text */}
            <Text position={[0, 1.6, 0.65]} fontSize={0.25} color="black" anchorX="center" anchorY="middle">
                {'>_ h4ck'}
            </Text>

            {/* Screen Dolphin Eye */}
            <mesh position={[0.6, 1.4, 0.65]}>
                <circleGeometry args={[0.08, 16]} />
                <meshBasicMaterial color="black" />
            </mesh>

            {/* D-Pad Background Ring */}
            <mesh position={[0, -0.8, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
                <meshStandardMaterial color="#333" />
            </mesh>

            {/* D-Pad Inner Ring */}
            <mesh position={[0, -0.8, 0.62]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.5, 0.5, 0.15, 32]} />
                <meshStandardMaterial color="#222" />
            </mesh>

            {/* D-Pad Center Button */}
            <mesh position={[0, -0.8, 0.65]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.25, 0.25, 0.2, 32]} />
                <meshStandardMaterial color="#ff8c00" />
            </mesh>

            {/* Back button */}
            <mesh position={[-0.8, -2.0, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.15, 32]} />
                <meshStandardMaterial color="#333" />
            </mesh>

            {/* GPIO Pins Area */}
            <mesh position={[0, 3.25, 0]}>
                <boxGeometry args={[1.8, 0.05, 0.4]} />
                <meshStandardMaterial color="#222" />
            </mesh>

            {/* iButton pad */}
            <mesh position={[0, 0, -0.61]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
                <meshStandardMaterial color="#aaaaaa" metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Logo/Text Outline on Body */}
            <Text position={[0, -2.5, 0.61]} fontSize={0.2} color="#ccc" anchorX="center" anchorY="middle" rotation={[0, 0, 0]}>
                FLIPPER
            </Text>
        </group>
    );
}
