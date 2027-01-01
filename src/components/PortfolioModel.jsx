import { useEffect, useMemo, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

const url = import.meta.env.BASE_URL + "models/Dmitry-Quiet.glb";
const metalColor = new THREE.Color("#bfc4c8");

function Character({ progress, rotationRef, dragRef, activeRef, autoRotate }) {
    const { scene } = useGLTF(url);
    const group = useRef(null);
    const { model, materials, updateMaterials } = useMemo(() => {
        const clone = scene.clone(true);
        const bounds = new THREE.Box3().setFromObject(clone);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        const wrapper = new THREE.Group();
        clone.position.sub(center);
        wrapper.add(clone);
        wrapper.scale.setScalar(2 / Math.max(size.y, 0.001));
        const materials = [];
        clone.traverse(obj => {
            if (!obj.isMesh) return;
            const convert = original => {
                const material = original.clone();
                const blend = { value: 0 };
                const roughness = material.roughness ?? 0.8;
                const metalness = material.metalness ?? 0;
                material.onBeforeCompile = shader => {
                    shader.uniforms.uTextureBlend = blend;
                    shader.uniforms.uMetalColor = { value: metalColor };
                    shader.fragmentShader = shader.fragmentShader
                        .replace("#include <common>", "#include <common>\nuniform float uTextureBlend;\nuniform vec3 uMetalColor;")
                        .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(uMetalColor, diffuseColor.rgb, uTextureBlend);");
                };
                material.customProgramCacheKey = () => "portrait-metal-blend";
                materials.push({ material, blend, roughness, metalness });
                return material;
            };
            obj.material = Array.isArray(obj.material) ? obj.material.map(convert) : convert(obj.material);
        });
        const updateMaterials = p => {
            for (const { material, blend, roughness, metalness } of materials) {
                blend.value = p;
                material.roughness = THREE.MathUtils.lerp(0.24, roughness, p);
                material.metalness = THREE.MathUtils.lerp(0.94, metalness, p);
            }
        };
        return { model: wrapper, materials, updateMaterials };
    }, [scene]);

    useEffect(() => () => materials.forEach(({ material }) => material.dispose()), [materials]);

    useFrame(({ camera, size }, delta) => {
        if (autoRotate && activeRef.current && dragRef.current === null &&
            document.visibilityState === "visible") {
            rotationRef.current += Math.min(delta, 0.05) * 0.16;
        }
        const p = progress.current;
        const aspect = size.width / Math.max(size.height, 1);
        const bodyDistance = Math.max(2.22, 1.15 / aspect) / (2 * Math.tan(THREE.MathUtils.degToRad(19)));
        const bustDistance = Math.max(0.95, 0.48 / aspect);
        const targetY = THREE.MathUtils.lerp(0.74, 0, p);
        camera.position.set(0, targetY, THREE.MathUtils.lerp(bustDistance, bodyDistance, p));
        camera.lookAt(0, targetY, 0);
        group.current.rotation.y = -0.3 * (1 - p) + rotationRef.current * p;
        updateMaterials(p);
    });
    return <group ref={group}><primitive object={model} /></group>;
}

export function PortfolioModel({ rotationRef, autoRotate }) {
    const overlay = useRef(null);
    const progress = useRef(0);
    const dragRef = useRef(null);
    const activeRef = useRef(false);

    useEffect(() => {
        let frame;
        let last = "";
        const update = () => {
            const hero = document.getElementById("hero-model-slot");
            const about = document.getElementById("about-model-slot");
            if (hero && about && overlay.current) {
                const a = hero.getBoundingClientRect();
                const b = about.getBoundingClientRect();
                const raw = THREE.MathUtils.clamp((window.innerHeight * 0.82 - b.top) / (window.innerHeight * 0.62), 0, 1);
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                const p = reduced ? Number(raw > 0.5) : raw * raw * (3 - 2 * raw);
                progress.current = p;
                const lerp = (x, y) => THREE.MathUtils.lerp(x, y, p);
                const left = lerp(a.left, b.left), top = lerp(a.top, b.top);
                const width = lerp(a.width, b.width), height = lerp(a.height, b.height);
                const visible = top < window.innerHeight && top + height > 0;
                const interactive = p === 1 && visible;
                const visibleAboutHeight = Math.max(0, Math.min(b.bottom, window.innerHeight) - Math.max(b.top, 0));
                activeRef.current = interactive && visibleAboutHeight >= b.height * 0.35;
                const style = [left, top, width, height, visible, interactive].join(",");
                if (style !== last) {
                    Object.assign(overlay.current.style, {
                        left: left + "px", top: top + "px", width: width + "px", height: height + "px",
                        visibility: visible ? "visible" : "hidden",
                        pointerEvents: interactive ? "auto" : "none",
                        cursor: interactive ? "grab" : "default"
                    });
                    last = style;
                }
            }
            frame = requestAnimationFrame(update);
        };
        update();
        return () => cancelAnimationFrame(frame);
    }, []);

    return <div ref={overlay} className="model-overlay" aria-hidden="true"
        onPointerDown={e => {
            dragRef.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => {
            if (dragRef.current !== null) {
                rotationRef.current += (e.clientX - dragRef.current) * 0.012;
                dragRef.current = e.clientX;
            }
        }}
        onPointerUp={() => { dragRef.current = null; }}
        onPointerCancel={() => { dragRef.current = null; }}
        onLostPointerCapture={() => { dragRef.current = null; }}>
        <Canvas camera={{ fov: 38, position: [0, 0.74, 0.95] }} dpr={[1, 1.5]} gl={{ alpha: true }}>
            <ambientLight intensity={0.65} />
            <directionalLight position={[3, 4, 5]} intensity={2} />
            <directionalLight position={[-4, 1, 3]} intensity={1.1} />
            <directionalLight position={[0, 3, -3]} intensity={1.5} />
            <Suspense fallback={null}>
                <Environment resolution={128} frames={1}>
                    <Lightformer form="rect" intensity={3} position={[3, 2, 3]} scale={[2, 5, 1]} />
                    <Lightformer form="rect" intensity={2} position={[-3, 1, 2]} scale={[1, 4, 1]} />
                    <Lightformer form="rect" intensity={2} position={[0, 4, -2]} scale={[4, 2, 1]} />
                </Environment>
                <Character progress={progress} rotationRef={rotationRef} dragRef={dragRef} activeRef={activeRef} autoRotate={autoRotate} />
            </Suspense>
        </Canvas>
    </div>;
}
