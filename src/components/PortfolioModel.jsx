import { useEffect, useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import * as THREE from "three";

const url = import.meta.env.BASE_URL + "models/Dmitry-Quiet.glb";

function Character({ progress, rotation }) {
    const { scene } = useGLTF(url);
    const group = useRef();
    const model = useMemo(() => {
        const clone = scene.clone(true);
        const bounds = new THREE.Box3().setFromObject(clone);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        const wrapper = new THREE.Group();
        clone.position.sub(center);
        wrapper.add(clone);
        wrapper.scale.setScalar(2 / Math.max(size.y, 0.001));
        clone.traverse(obj => {
            if (!obj.isMesh) return;
            const convert = original => {
                const material = new THREE.MeshStandardMaterial({
                    color: original.color || 0xffffff, map: original.map || null,
                    roughness: original.roughness ?? 0.8, metalness: original.metalness ?? 0,
                    transparent: original.transparent, opacity: original.opacity, side: original.side
                });
                material.userData.original = { color: material.color.clone(), map: material.map, roughness: material.roughness, metalness: material.metalness };
                return material;
            };
            obj.material = Array.isArray(obj.material) ? obj.material.map(convert) : convert(obj.material);
        });
        return wrapper;
    }, [scene]);
    useFrame(({camera}) => {
        const p = progress.current;
        camera.position.set(0, THREE.MathUtils.lerp(0.65, 0, p), THREE.MathUtils.lerp(1.05, 3.8, p));
        camera.lookAt(0, THREE.MathUtils.lerp(0.65, 0, p), 0);
        group.current.rotation.y = THREE.MathUtils.lerp(-0.45, rotation.current, p);
        model.traverse(obj => {
            if (!obj.isMesh) return;
            for (const m of Array.isArray(obj.material) ? obj.material : [obj.material]) {
                const o = m.userData.original;
                if (!o) continue;
                m.color.set(0xbfc2c5).lerp(o.color, p);
                m.metalness = THREE.MathUtils.lerp(0.95, o.metalness, p);
                m.roughness = THREE.MathUtils.lerp(0.28, o.roughness, p);
                const map = p > 0.5 ? o.map : null;
                if (m.map !== map) { m.map = map; m.needsUpdate = true; }
            }
        });
    });
    return <group ref={group}><primitive object={model} /></group>;
}

export function PortfolioModel() {
    const overlay = useRef(null);
    const progress = useRef(0);
    const rotation = useRef(0);
    const drag = useRef(null);
    useEffect(() => {
        let frame;
        const update = () => {
            const hero = document.getElementById("hero-model-slot");
            const about = document.getElementById("about-model-slot");
            if (hero && about && overlay.current) {
                const a = hero.getBoundingClientRect(), b = about.getBoundingClientRect();
                const raw = THREE.MathUtils.clamp((window.innerHeight * 0.8 - b.top) / Math.max(1, window.innerHeight * 0.55), 0, 1);
                const p = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? Number(raw > 0.5) : raw * raw * (3 - 2 * raw);
                progress.current = p;
                const lerp = (x,y) => THREE.MathUtils.lerp(x,y,p);
                Object.assign(overlay.current.style, {left: lerp(a.left,b.left)+"px",top: lerp(a.top,b.top)+"px",width: lerp(a.width,b.width)+"px",height: lerp(a.height,b.height)+"px",pointerEvents:p > 0.98 ? "auto":"none",visibility:b.bottom < 0 ? "hidden":"visible"});
            }
            frame = requestAnimationFrame(update);
        };
        update();
        return () => cancelAnimationFrame(frame);
    }, []);
    return <div ref={overlay} className="fixed z-10 touch-pan-y" aria-label="Interactive 3D portrait"
        onPointerDown={e => { drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={e => { if (drag.current !== null) { rotation.current += (e.clientX-drag.current)*0.012; drag.current=e.clientX; } }}
        onPointerUp={() => { drag.current=null; }} onPointerCancel={() => { drag.current=null; }}>
        <Canvas camera={{fov:40}} dpr={[1,1.5]} gl={{alpha:true}}>
            <ambientLight intensity={0.8}/><directionalLight position={[3,4,5]} intensity={2}/>
            <Suspense fallback={null}><Environment resolution={64}><mesh scale={10}><sphereGeometry args={[1,32,32]}/><meshBasicMaterial color="#b9b9b9" side={THREE.BackSide}/></mesh><mesh position={[2,2,2]}><planeGeometry args={[3,5]}/><meshBasicMaterial color="white" /></mesh></Environment><Character progress={progress} rotation={rotation}/></Suspense>
        </Canvas>
    </div>;
}
