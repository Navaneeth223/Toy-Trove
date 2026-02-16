import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Stars, Float, Text, Sparkles, Cloud } from '@react-three/drei'
import * as THREE from 'three'

// Floating Toy Placeholder (A magical cube for now)
const FloatingToy = (props) => {
    const mesh = useRef()
    const [hovered, setHover] = useState(false)

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        mesh.current.rotation.x = Math.cos(t / 4) / 2
        mesh.current.rotation.y = Math.sin(t / 4) / 2
        mesh.current.position.y = Math.sin(t / 1.5) / 10
    })

    return (
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
            <mesh
                {...props}
                ref={mesh}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
                scale={hovered ? 1.2 : 1}
            >
                <dodecahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                    color={hovered ? '#ffd166' : '#6c5ce7'}
                    emissive={hovered ? '#ffd166' : '#6c5ce7'}
                    emissiveIntensity={0.5}
                    roughness={0.1}
                    metalness={0.8}
                />
            </mesh>
        </Float>
    )
}

const Hero3D = () => {
    return (
        <div className="absolute inset-0 w-full h-full pointer-events-auto">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />

                {/* Lights */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffd166" />
                <spotLight position={[-10, 10, 10]} angle={0.3} penumbra={1} intensity={2} color="#00d1ff" />

                {/* Environment */}
                <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1} />
                <Sparkles count={100} scale={12} size={4} speed={0.4} opacity={0.5} noise={0.2} color="#ffd166" />
                <Cloud opacity={0.3} speed={0.2} width={10} depth={1.5} segments={20} position={[0, -5, -10]} color="#a29bfe" />

                {/* Floating Toys */}
                <FloatingToy position={[0, 0, 0]} />
                <FloatingToy position={[-3, 2, -2]} scale={0.5} />
                <FloatingToy position={[3, -1, -3]} scale={0.6} />

                {/* Interactive Controls */}
                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
            </Canvas>
        </div>
    )
}

export default Hero3D
