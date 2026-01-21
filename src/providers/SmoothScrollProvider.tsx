interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Scroll Provider (Native Scrolling)
 * Lenis has been removed to ensure maximum stability and compatibility.
 * Uses native browser scrolling for a clean, reliable experience.
 */
const SmoothScrollProvider = ({ children }: SmoothScrollProviderProps) => {
  return <>{children}</>;
};

export default SmoothScrollProvider;
