import { useGLTF } from "@react-three/drei";
import { useIsMobile } from "../../hooks/useIsMobile";
import type { ContactCardProps } from "../../types/MeshImportProps";
import { DESKTOP_ROTATION, MOBILE_ROTATION } from "./contactCardConstants";

function ContactCard({ scale }: ContactCardProps) {
  const isMobile = useIsMobile();

  // Get scene attribute from model
  const model = useGLTF("/contact_card.glb");
  const model_scene = model.scene;
  const rotation = isMobile ? MOBILE_ROTATION : DESKTOP_ROTATION;

  // return a primitive element
  return (
    <primitive
      object={model_scene}
      scale={scale}
      rotation={[rotation.x, rotation.y, rotation.z]}
    />
  );
}

// Load the model before it's needed
useGLTF.preload("/contact_card.glb");

export default ContactCard;
