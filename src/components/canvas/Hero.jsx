import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { dampE } from 'maath/easing'
import { LayerStack } from './LayerStack'

export function Hero({ objectPosRef, transitionRef, isMobile }) {
  const groupRef = useRef()
  const { pointer } = useThree()

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return

    const objectPosition = objectPosRef.current.objectPos
    groupRef.current.position.copy(objectPosition)
    groupRef.current.scale.setScalar(transitionRef.current.scale / 1.6)
    dampE(
      groupRef.current.rotation,
      [
        transitionRef.current.rotation.x + pointer.y * 0.18,
        transitionRef.current.rotation.y + pointer.x * 0.24,
        transitionRef.current.rotation.z + Math.sin(clock.elapsedTime * 0.25) * 0.08,
      ],
      4,
      delta
    )
  })

  return (
    <group ref={groupRef}>
      <LayerStack isMobile={isMobile} />
    </group>
  )
}
