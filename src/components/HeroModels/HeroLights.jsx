import * as THREE from 'three'

const HeroLights = () => {
  return (
    <>
        <spotLight 
        position={[6, 6, -3]} 
        angle={0.15} 
        intensity={90}
        penumbra={0.4}
        color="white"
        />

        <spotLight 
        position={[4, 5, -4]} 
        angle={0.3} 
        intensity={80}
        penumbra={0.5}
        color="#4cc9f0"
        />

        <spotLight 
        position={[5, 5, 5]} 
        angle={0.4} 
        intensity={100}
        penumbra={0.7}
        color="#9d4edd"
        />

        <primitive 
        object={new THREE.RectAreaLight('#A259FF', 8, 3, 5)}
        position={[3, 3, 6]}
        intensity={10}
        rotation={[-Math.PI / 4, Math.PI / 4, 0]}
        />

        <pointLight
        position={[0, 1, 0]}
        intensity={10}
        color="#7209b7" 
        />

        <pointLight
        position={[1, 2, -2]}
        intensity={10}
        color="#0d00a4" 
        />
    </>
  )
}

export default HeroLights