import { Edges, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { navItems } from '../../data/portfolio'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const PANEL_COLORS = ['#22d3ee', '#a78bfa', '#ec4899', '#f59e0b', '#2dd4bf']
const PANEL_SIZE = [1.1, 1.55, 0.06]
const DESKTOP_GAP = 0.18

function LayerPanel({ item, index, isMobile, reducedMotion, hovered, onHover, onClick }) {
  const groupRef = useRef()
  const materialRef = useRef()
  const textRef = useRef()
  const color = useMemo(() => new THREE.Color(PANEL_COLORS[index]), [index])
  const dimColor = useMemo(() => color.clone().multiplyScalar(0.72), [color])
  const basePosition = useMemo(() => {
    if (isMobile) {
      const column = index % 3
      const row = Math.floor(index / 3)
      return [(column - 1) * 1.18, row === 0 ? 0.82 : -0.82, 0]
    }

    const width = PANEL_SIZE[0] + DESKTOP_GAP
    return [(index - (navItems.length - 1) / 2) * width, 0, 0]
  }, [index, isMobile])
  const isHovered = hovered === index

  useFrame(({ clock }, delta) => {
    if (!groupRef.current || !materialRef.current || !textRef.current?.material) return

    const transitionSpeed = reducedMotion ? 18 : 8
    const targetScale = isHovered ? 1.16 : 1
    const targetLift = isHovered ? 0.12 : 0
    const smoothing = 1 - Math.exp(-transitionSpeed * delta)

    groupRef.current.scale.x = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, smoothing)
    groupRef.current.scale.y = groupRef.current.scale.x
    groupRef.current.scale.z = groupRef.current.scale.x
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetLift,
      smoothing
    )

    if (!reducedMotion) {
      groupRef.current.position.y =
        basePosition[1] + Math.sin(clock.elapsedTime * 0.45 + index * 0.7) * 0.035
    } else {
      groupRef.current.position.y = basePosition[1]
    }

    const targetOpacity = isHovered ? 0.72 : hovered === null ? 0.36 : 0.28
    const targetGlow = isHovered ? 0.8 : hovered === null ? 0.16 : 0.08
    materialRef.current.opacity = THREE.MathUtils.lerp(
      materialRef.current.opacity,
      targetOpacity,
      smoothing
    )
    materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
      materialRef.current.emissiveIntensity,
      targetGlow,
      smoothing
    )
    textRef.current.material.color.lerp(isHovered ? color : dimColor, smoothing)
    textRef.current.material.opacity = THREE.MathUtils.lerp(
      textRef.current.material.opacity,
      isHovered ? 1 : 0.78,
      smoothing
    )
  })

  return (
    <group ref={groupRef} position={basePosition}>
      <mesh
        onPointerOver={(event) => {
          event.stopPropagation()
          onHover(index)
        }}
        onPointerOut={(event) => {
          event.stopPropagation()
          onHover(null)
        }}
        onClick={onClick}
      >
        <boxGeometry args={PANEL_SIZE} />
        <meshPhysicalMaterial
          ref={materialRef}
          color={color}
          transmission={0.76}
          thickness={0.1}
          roughness={0.24}
          metalness={0.08}
          transparent
          opacity={0.36}
          emissive={color}
          emissiveIntensity={0.16}
          depthWrite={false}
        />
        <Edges color={PANEL_COLORS[index]} threshold={15} />
      </mesh>
      <Text
        ref={textRef}
        position={[0, 0, 0.075]}
        color={PANEL_COLORS[index]}
        fontSize={isMobile ? 0.14 : 0.18}
        letterSpacing={0.045}
        maxWidth={0.95}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
        fillOpacity={0.78}
      >
        {item.label}
      </Text>
    </group>
  )
}

export function LayerStack({ isMobile }) {
  const [hovered, setHovered] = useState(null)
  const reducedMotion = useReducedMotion()

  const handleClick = (item, event) => {
    event.stopPropagation()
    const target = event.nativeEvent?.target
    if (target?.closest?.('a, button, input, textarea, select, [role="button"]')) return
    window.location.assign(item.href)
  }

  return (
    <group
      position={isMobile ? [0.15, 0, 0] : [1.55, 0.15, 0]}
      rotation={[0.16, -0.22, 0]}
      scale={isMobile ? 0.76 : 1.18}
    >
      {navItems.map((item, index) => (
        <LayerPanel
          key={item.href}
          item={item}
          index={index}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          hovered={hovered}
          onHover={setHovered}
          onClick={(event) => handleClick(item, event)}
        />
      ))}
    </group>
  )
}
