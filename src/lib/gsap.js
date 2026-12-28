import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(CustomEase, ScrollTrigger, SplitText);
// Sans rendu différé : l'état de départ des animations en attente est posé tout de suite.
gsap.defaults({ lazy: false });
CustomEase.create("bascule", "0.8, 0, 0.02, 1");

export { gsap, ScrollTrigger, SplitText };
