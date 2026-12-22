'use client'

import { useEffect, useRef } from 'react'

export interface AuroraShaderProps {
  /** Overall opacity (0 to 1) */
  opacity?: number
  /** Animation speed multiplier */
  speed?: number
  /** Optional className */
  className?: string
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    vec2 p = uv * vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 mouseOffset = (u_mouse - 0.5) * 0.18;

    float t = u_time * 0.18;
    float q = fbm(p * 1.6 + vec2(t, -t * 0.6) + mouseOffset);
    float r = fbm(p * 2.1 + q * 1.8 + vec2(-t * 0.5, t * 0.7));

    // Prevu Emerald / Amber / Deep Cyan aurora palette
    vec3 base = vec3(0.004, 0.016, 0.035);
    vec3 emerald = vec3(0.06, 0.72, 0.50);
    vec3 cyan = vec3(0.22, 0.74, 0.97);
    vec3 amber = vec3(0.96, 0.62, 0.04);

    vec3 col = base;
    col += emerald * smoothstep(0.32, 0.85, r) * 0.28;
    col += cyan * smoothstep(0.42, 0.92, q * r * 1.6) * 0.22;
    col += amber * smoothstep(0.55, 0.95, fbm(p * 1.4 - vec2(t * 0.3, -t * 0.2))) * 0.14;

    // Soft radial vignette so edges melt into #010409
    float vignette = smoothstep(0.95, 0.2, length(uv - 0.5));
    col = mix(base, col, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`

/**
 * Lightweight zero-dependency WebGL GLSL Aurora Shader.
 * Automatically pauses when scrolled offscreen and respects prefers-reduced-motion.
 */
export default function AuroraShader({
  opacity = 0.75,
  speed = 1,
  className = '',
}: AuroraShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' })
    if (!gl) return

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const posLoc = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'u_time')
    const uRes = gl.getUniformLocation(program, 'u_resolution')
    const uMouse = gl.getUniformLocation(program, 'u_mouse')

    const mouse = { x: 0.5, y: 0.5 }
    const handlePointer = (e: PointerEvent) => {
      mouse.x = e.clientX / Math.max(1, window.innerWidth)
      mouse.y = 1 - e.clientY / Math.max(1, window.innerHeight)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      // Render at modest resolution for silky 60fps & ultra-low GPU load
      const scale = Math.min(window.devicePixelRatio || 1, 1) * 0.65
      canvas.width = Math.max(1, Math.floor(rect.width * scale))
      canvas.height = Math.max(1, Math.floor(rect.height * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    resize()

    let isVisible = true
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.01 }
    )
    io.observe(canvas)

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('pointermove', handlePointer, { passive: true })

    let rafId = 0
    const start = performance.now()

    const render = (now: number) => {
      if (isVisible) {
        const elapsed = (now - start) * 0.001 * speed
        gl.uniform1f(uTime, elapsed)
        gl.uniform2f(uRes, canvas.width, canvas.height)
        gl.uniform2f(uMouse, mouse.x, mouse.y)
        gl.drawArrays(gl.TRIANGLES, 0, 6)
      }
      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointer)
      io.disconnect()
      ro.disconnect()
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [speed])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
      style={{ opacity }}
    />
  )
}
