import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useMediaQuery } from 'react-responsive'
import { Room } from './Room.jsx'
import HeroLights from './HeroLights.jsx'
import Particles from './Particles.jsx'

const HeroExperience = () => {
    const isTablet = useMediaQuery({ query: '(mad-width: 1024px' });
    const isMobile = useMediaQuery({ query: '(mad-width: 768px' });

    return (
        <Canvas camera={{ position: [45, 0, 20], fov: 35}}>

            <OrbitControls 
                enablePan={false}
                enableZoom={!isTablet}
                maxDistance={20}
                minDistance={5}
                minPolarAngle={Math.PI / 5}
                maxPolarAngle={Math.PI / 2} 
            />

            <HeroLights />

            <Particles count={100} />

            <group scale={isMobile? 0.7 : 1} position={[0, -3.5, 0]} rotation={[0, Math.PI / 4, 0]}>
                <Room />
            </group>
        </Canvas>
    )
}

export default HeroExperience