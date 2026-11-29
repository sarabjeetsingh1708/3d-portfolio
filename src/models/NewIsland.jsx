import { useGLTF, useAnimations } from "@react-three/drei";
import { useEffect } from "react";

const NewIsland = ({ url, onLoaded, ...props }) => {
  const { scene, animations } = useGLTF(url);
  const { actions } = useAnimations(animations, scene);

  // This only runs once the model is fully parsed and on screen.
  useEffect(() => {
    onLoaded?.();
  }, [onLoaded]);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstAction = actions[Object.keys(actions)[0]];
      firstAction.reset().play();
      return () => firstAction.stop();
    }
  }, [actions]);

  return <primitive object={scene} {...props} />;
};

export default NewIsland;
