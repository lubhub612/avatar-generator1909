// App.js
import React, { useState, useRef } from 'react';
import './App.css';

const AIAvatarGenerator = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [generatedAvatar, setGeneratedAvatar] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('upload');
  const [avatarHistory, setAvatarHistory] = useState([]);
  const [selectedIntensity, setSelectedIntensity] = useState(70);
  const [selectedBlendMode, setSelectedBlendMode] = useState('lighten');
  const [backgroundRemoved, setBackgroundRemoved] = useState(false);
  const [isRemovingBackground, setIsRemovingBackground] = useState(false);
  const [backgroundOptions, setBackgroundOptions] = useState([]);
  const [selectedBackground, setSelectedBackground] = useState(null);
  const [showBackgroundOptions, setShowBackgroundOptions] = useState(false);
  const [previewBackground, setPreviewBackground] = useState(null);
  const [selectedStyles, setSelectedStyles] = useState([]);
const [styleIntensities, setStyleIntensities] = useState({});
const [activeStyleTab, setActiveStyleTab] = useState('single'); // 'single' or 'combination'
const [styleLayers, setStyleLayers] = useState([]);
const [textureOverlays, setTextureOverlays] = useState([]);
const [selectedTexture, setSelectedTexture] = useState(null);
const [textureIntensity, setTextureIntensity] = useState(50);
const [textureBlendMode, setTextureBlendMode] = useState('overlay');
const [lightingEffects, setLightingEffects] = useState([]);
const [lightIntensity, setLightIntensity] = useState(60);
const [lightDirection, setLightDirection] = useState(45); // 0-360 degrees
const [lightColor, setLightColor] = useState('#ffffff');
const [lightType, setLightType] = useState('directional'); // directional, ambient, point
const [showLightingControls, setShowLightingControls] = useState(false);
const [frameOptions, setFrameOptions] = useState([]);
const [selectedFrame, setSelectedFrame] = useState(null);
const [frameSize, setFrameSize] = useState(20); // percentage of image size
const [frameColor, setFrameColor] = useState('#4a6cf7');
const [frameStyle, setFrameStyle] = useState('solid'); // solid, gradient, pattern  
const fileInputRef = useRef(null);
  
  // Background options
  const defaultBackgrounds = [
    { id: 'transparent', name: 'Transparent', color: 'transparent' },
    { id: 'gradient1', name: 'Blue Gradient', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 'gradient2', name: 'Sunset', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 'gradient3', name: 'Green', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { id: 'solid1', name: 'White', color: '#ffffff' },
    { id: 'solid2', name: 'Black', color: '#000000' },
    { id: 'pattern1', name: 'Geometric', pattern: 'geometric' },
    { id: 'pattern2', name: 'Bubbles', pattern: 'bubbles' },
    { id: 'pattern3', name: 'Grid', pattern: 'grid' },
  ];

  // AI Style options with original avatar generation
  const styleOptions = [
    { 
      id: 1, 
      name: 'Neon Cyber', 
      description: 'Futuristic neon-lit avatar with cyberpunk aesthetics',
      generateAvatar: (imgData, intensity) => {
        return {
          filter: `hue-rotate(${intensity/3}deg) saturate(2.5) contrast(1.8) brightness(0.9)`,
          boxShadow: `0 0 15px rgba(0, 255, 255, ${intensity/100}), 
                      0 0 30px rgba(255, 0, 255, ${intensity/100})`,
          border: `2px solid rgba(255, 0, 255, ${intensity/100})`,
        };
      },
      overlayStyle: (intensity) => ({
        background: `linear-gradient(45deg, 
          rgba(0, 255, 255, ${intensity/200}), 
          rgba(255, 0, 255, ${intensity/200}),
          rgba(0, 255, 0, ${intensity/200}))`,
        mixBlendMode: 'overlay',
        opacity: intensity/150
      })
    },
    { 
      id: 2, 
      name: 'Pixel Art', 
      description: 'Retro pixelated avatar with vibrant colors',
      generateAvatar: (imgData, intensity) => {
        const pixelSize = Math.max(2, 6 - Math.floor(intensity/20));
        return {
          filter: `contrast(${1 + intensity/50}) brightness(${0.9 + intensity/200})`,
          imageRendering: 'pixelated',
          border: '2px solid #333',
          boxShadow: `inset 0 0 0 ${pixelSize}px rgba(0,0,0,0.1)`,
          backgroundImage: `repeating-conic-gradient(rgba(0,0,0,0.1) 0% 25%, transparent 0% 50%) 50% / ${pixelSize*2}px ${pixelSize*2}px`
        };
      }
    },
    { 
      id: 3, 
      name: 'Oil Painting', 
      description: 'Classic oil painting style with brush strokes',
      generateAvatar: (imgData, intensity) => {
        return {
          filter: `sepia(${intensity/100}) contrast(${1 + intensity/70}) brightness(${0.9 + intensity/200})`,
          mixBlendMode: 'multiply',
          boxShadow: `inset 0 0 20px rgba(101, 67, 33, ${intensity/300})`,
          border: `1px solid rgba(139, 69, 19, ${intensity/200})`,
        };
      },
      overlayStyle: (intensity) => ({
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")`,
        opacity: intensity/200,
      })
    },
    { 
      id: 4, 
      name: 'Geometric', 
      description: 'Abstract geometric patterns overlay',
      generateAvatar: (imgData, intensity) => {
        // Create a dynamic geometric pattern based on intensity
        const patternSize = 10 + Math.floor(intensity / 10);
        return {
          filter: `saturate(${1 + intensity/50}) contrast(${1 + intensity/100})`,
          mixBlendMode: 'overlay',
          border: `2px solid rgba(255, 255, 255, ${intensity/200})`,
        };
      },
      overlayStyle: (intensity) => {
        const patternSize = 10 + Math.floor(intensity / 10);
        return {
          background: `
            repeating-linear-gradient(45deg, 
              rgba(255, 255, 255, ${intensity/400}) 0px, 
              rgba(255, 255, 255, ${intensity/400}) ${patternSize}px,
              rgba(0, 0, 0, ${intensity/400}) ${patternSize}px,
              rgba(0, 0, 0, ${intensity/400}) ${patternSize * 2}px),
            repeating-linear-gradient(-45deg, 
              rgba(255, 255, 255, ${intensity/300}) 0px, 
              rgba(255, 255, 255, ${intensity/300}) ${patternSize * 1.5}px,
              rgba(0, 0, 0, ${intensity/300}) ${patternSize * 1.5}px,
              rgba(0, 0, 0, ${intensity/300}) ${patternSize * 3}px)
          `,
          mixBlendMode: 'difference',
          opacity: intensity/200
        }
      }
    },
    { 
      id: 5, 
      name: 'Sketch', 
      description: 'Pencil sketch artistic effect',
      generateAvatar: (imgData, intensity) => {
        return {
          filter: `grayscale(1) contrast(${1 + intensity/30}) brightness(${1.1 - intensity/200})`,
          mixBlendMode: 'multiply',
          border: `1px solid rgba(0, 0, 0, ${intensity/100})`,
        };
      },
      overlayStyle: (intensity) => ({
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height'100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='sketch'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.02' numOctaves='1'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 0, 0 1 0 0 0, 0 0 1 0 0, 0 0 0 50 -20'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23sketch)' opacity='0.1'/%3E%3C/svg%3E")`,
        opacity: intensity/100,
      })
    },
    { 
      id: 6, 
      name: 'Pop Art', 
      description: 'Warhol-inspired pop art style',
      generateAvatar: (imgData, intensity) => {
        const hue = intensity * 3.6;
        return {
          filter: `saturate(3) contrast(2) brightness(1.1) hue-rotate(${hue}deg)`,
          mixBlendMode: 'hard-light',
          boxShadow: `0 0 0 ${intensity/50}px rgba(255, 255, 255, 0.8)`,
          border: `3px dotted rgba(0, 0, 0, 0.8)`,
        };
      },
      overlayStyle: (intensity) => ({
        background: `linear-gradient(45deg, 
          rgba(255, 0, 0, ${intensity/200}), 
          rgba(0, 0, 255, ${intensity/200}),
          rgba(255, 255, 0, ${intensity/200}))`,
      })
    },
    { 
      id: 7, 
      name: 'Mosaic', 
      description: 'Colorful mosaic tile effect',
      generateAvatar: (imgData, intensity) => {
        const size = Math.max(4, 10 - Math.floor(intensity/15));
        return {
          filter: `saturate(${1 + intensity/50}) contrast(${1 + intensity/70})`,
          mixBlendMode: 'hard-light',
          backgroundBlendMode: 'overlay',
          backgroundSize: `${size*2}px ${size*2}px`,
          boxShadow: `inset 0 0 0 ${size}px rgba(255,255,255,0.2)`,
        };
      },
      overlayStyle: (intensity) => {
        const size = Math.max(4, 10 - Math.floor(intensity/15));
        return {
          background: `conic-gradient(
            from 90deg at ${size}px ${size}px,
            rgba(255,0,0,0.1) 90deg,
            rgba(0,255,0,0.1) 180deg,
            rgba(0,0,255,0.1) 270deg,
            rgba(255,255,0,0.1) 360deg
          )`,
        };
      }
    },
    { 
      id: 8, 
      name: 'Glitch', 
      description: 'Digital glitch art effect',
      generateAvatar: (imgData, intensity) => {
        return {
          filter: `contrast(${1 + intensity/40}) brightness(${1 + intensity/100})`,
          boxShadow: `
            ${intensity/50}px 0 0 rgba(255,0,0,${intensity/200}),
            -${intensity/50}px 0 0 rgba(0,0,255,${intensity/200})
          `,
          transform: `translateX(${intensity/100}px)`,
          clipPath: `polygon(
            0 0, calc(100% - ${intensity/50}px) 0, 
            100% ${intensity/50}px, 100% 100%, 
            ${intensity/50}px 100%, 0 calc(100% - ${intensity/50}px)
          )`,
          border: `1px solid rgba(255,255,255,${intensity/100})`
        };
      }
    },
    // Add this to your styleOptions array (around line 17)
{ 
  id: 9, 
  name: 'Watercolor', 
  description: 'Soft watercolor painting with blended edges and texture',
  generateAvatar: (imgData, intensity) => {
    return {
      filter: `blur(${intensity/200}px) contrast(${1 + intensity/100}) brightness(${1.1 - intensity/200})`,
      mixBlendMode: 'multiply',
      border: `1px solid rgba(200, 200, 200, ${intensity/200})`,
    };
  },
  overlayStyle: (intensity) => ({
    background: `
      radial-gradient(circle at 30% 30%, rgba(255, 255, 255, ${intensity/300}), transparent 40%),
      radial-gradient(circle at 70% 70%, rgba(255, 240, 240, ${intensity/300}), transparent 40%),
      radial-gradient(circle at 50% 20%, rgba(240, 255, 240, ${intensity/300}), transparent 40%),
      url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")
    `,
    mixBlendMode: 'overlay',
    opacity: intensity/150
  })
},
// Add this to your styleOptions array (after the Watercolor style)
{ 
  id: 10, 
  name: 'Charcoal Sketch', 
  description: 'Textured charcoal drawing with smudged edges and high contrast',
  generateAvatar: (imgData, intensity) => {
    const contrast = 1 + (intensity / 50);
    const brightness = 0.9 + (intensity / 200);
    const grainSize = Math.max(1, 3 - Math.floor(intensity / 40));
    
    return {
      filter: `grayscale(1) contrast(${contrast}) brightness(${brightness})`,
      mixBlendMode: 'multiply',
      border: `2px solid rgba(50, 50, 50, ${intensity / 100})`,
      boxShadow: `inset 0 0 ${intensity / 5}px rgba(0, 0, 0, 0.3)`,
    };
  },
  overlayStyle: (intensity) => {
    const grainOpacity = intensity / 200;
    const smudgeOpacity = intensity / 150;
    
    return {
      backgroundImage: `
        url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.08' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.3'/%3E%3C/svg%3E"),
        radial-gradient(ellipse at 30% 30%, transparent 30%, rgba(0, 0, 0, 0.2) 70%, transparent 90%),
        radial-gradient(ellipse at 70% 60%, transparent 40%, rgba(0, 0, 0, 0.15) 60%, transparent 80%),
        radial-gradient(ellipse at 50% 80%, transparent 50%, rgba(0, 0, 0, 0.1) 70%, transparent 90%)
      `,
      mixBlendMode: 'overlay',
      opacity: Math.max(0.2, intensity / 120)
    };
  }
},
// Add this to your styleOptions array (after the Charcoal Sketch style)
{ 
  id: 11, 
  name: 'Stained Glass', 
  description: 'Colorful stained glass artwork with leading and light effects',
  generateAvatar: (imgData, intensity) => {
    const saturation = 1 + (intensity / 40);
    const contrast = 1 + (intensity / 60);
    const leadWidth = Math.max(1, 3 - Math.floor(intensity / 40));
    
    return {
      filter: `saturate(${saturation}) contrast(${contrast}) brightness(1.1)`,
      mixBlendMode: 'multiply',
      border: `${leadWidth}px solid rgba(0, 0, 0, ${intensity / 100})`,
      boxShadow: `0 0 ${intensity / 10}px rgba(255, 255, 255, 0.5), inset 0 0 ${intensity / 15}px rgba(255, 255, 255, 0.3)`,
    };
  },
  overlayStyle: (intensity) => {
    const leadOpacity = intensity / 150;
    const lightOpacity = intensity / 200;
    const glassOpacity = intensity / 250;
    
    return {
      backgroundImage: `
        linear-gradient(45deg, rgba(0, 0, 0, ${leadOpacity}) 1px, transparent 1px),
        linear-gradient(-45deg, rgba(0, 0, 0, ${leadOpacity}) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 0, 0, ${leadOpacity}) 1px, transparent 1px),
        linear-gradient(0deg, rgba(0, 0, 0, ${leadOpacity}) 1px, transparent 1px),
        radial-gradient(circle at 30% 30%, rgba(255, 255, 255, ${lightOpacity}), transparent 40%),
        radial-gradient(circle at 70% 70%, rgba(255, 255, 255, ${lightOpacity}), transparent 40%),
        url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.01' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")
      `,
      backgroundSize: `
        ${20 - (intensity / 10)}px ${20 - (intensity / 10)}px,
        ${20 - (intensity / 10)}px ${20 - (intensity / 10)}px,
        ${20 - (intensity / 10)}px ${20 - (intensity / 10)}px,
        ${20 - (intensity / 10)}px ${20 - (intensity / 10)}px,
        100% 100%,
        100% 100%,
        100% 100%
      `,
      mixBlendMode: 'overlay',
      opacity: glassOpacity
    };
  }
},
// Add this to your styleOptions array (after the Stained Glass style)
{ 
  id: 12, 
  name: 'Low Poly', 
  description: 'Geometric low-polygon art with triangular facets',
  generateAvatar: (imgData, intensity) => {
    const complexity = Math.max(3, 10 - Math.floor(intensity / 15));
    const saturation = 1 + (intensity / 60);
    
    return {
      filter: `saturate(${saturation}) contrast(${1 + intensity/80})`,
      imageRendering: 'crisp-edges',
      border: `1px solid rgba(50, 50, 50, ${intensity/150})`,
    };
  },
  overlayStyle: (intensity) => {
    const complexity = Math.max(3, 10 - Math.floor(intensity / 15));
    const triangleSize = 50 - (intensity / 3);
    
    return {
      backgroundImage: `
        url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cfilter id='polygonize' x='0%25' y='0%25' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.01 0.01' numOctaves='3' result='noise'/%3E%3CfeDisplacementMap in='SourceGraphic' in2='noise' scale='5' xChannelSelector='R' yChannelSelector='G'/%3E%3C/filter%3E%3C/defs%3E%3Cg filter='url(%23polygonize)'%3E%3Cpath d='M0,0 L${triangleSize},0 L0,${triangleSize} Z' fill='rgba(0,0,0,0.05)'/%3E%3Cpath d='M${triangleSize},0 L${triangleSize},${triangleSize} L0,${triangleSize} Z' fill='rgba(0,0,0,0.05)'/%3E%3C/g%3E%3C/svg%3E")
      `,
      backgroundSize: `${complexity * 5}px ${complexity * 5}px`,
      mixBlendMode: 'overlay',
      opacity: intensity / 200
    };
  }
},
// Add this to your styleOptions array (after the Low Poly style)
{ 
  id: 13, 
  name: 'Comic Book', 
  description: 'Bold comic book style with halftone patterns and outlines',
  generateAvatar: (imgData, intensity) => {
    const contrast = 1.5 + (intensity / 40);
    const saturation = 1.2 + (intensity / 50);
    const outlineWidth = Math.max(1, Math.floor(intensity / 25));
    
    return {
      filter: `contrast(${contrast}) saturate(${saturation}) brightness(1.1)`,
      border: `${outlineWidth}px solid rgba(0, 0, 0, ${intensity / 100})`,
      boxShadow: `0 0 ${outlineWidth * 2}px rgba(0, 0, 0, 0.3)`,
    };
  },
  overlayStyle: (intensity) => {
    const dotSize = Math.max(1, 4 - Math.floor(intensity / 30));
    const dotOpacity = intensity / 200;
    
    return {
      backgroundImage: `
        radial-gradient(circle at 25% 25%, rgba(0, 0, 0, ${dotOpacity}) ${dotSize}px, transparent ${dotSize + 1}px),
        radial-gradient(circle at 75% 25%, rgba(0, 0, 0, ${dotOpacity}) ${dotSize}px, transparent ${dotSize + 1}px),
        radial-gradient(circle at 25% 75%, rgba(0, 0, 0, ${dotOpacity}) ${dotSize}px, transparent ${dotSize + 1}px),
        radial-gradient(circle at 75% 75%, rgba(0, 0, 0, ${dotOpacity}) ${dotSize}px, transparent ${dotSize + 1}px),
        url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='dots' patternUnits='userSpaceOnUse' width='20' height='20'%3E%3Ccircle cx='10' cy='10' r='2' fill='rgba(0,0,0,0.1)'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23dots)'/%3E%3C/svg%3E")
      `,
      backgroundSize: `
        50% 50%,
        50% 50%,
        50% 50%,
        50% 50%,
        20px 20px
      `,
      backgroundPosition: `
        0 0,
        100% 0,
        0 100%,
        100% 100%,
        0 0
      `,
      backgroundRepeat: 'no-repeat, no-repeat, no-repeat, no-repeat, repeat',
      mixBlendMode: 'multiply',
      opacity: intensity / 150
    };
  }
},
// Add this to your styleOptions array (after the Comic Book style)
{ 
  id: 14, 
  name: 'Vintage Photo', 
  description: 'Classic vintage photo with sepia tones, film grain, and light leaks',
  generateAvatar: (imgData, intensity) => {
    const sepia = intensity / 100;
    const contrast = 1 + (intensity / 80);
    const brightness = 0.9 + (intensity / 200);
    
    return {
      filter: `sepia(${sepia}) contrast(${contrast}) brightness(${brightness})`,
      border: `1px solid rgba(150, 100, 50, ${intensity / 150})`,
      boxShadow: `inset 0 0 ${intensity / 5}px rgba(101, 67, 33, ${intensity / 300})`,
    };
  },
  overlayStyle: (intensity) => {
    const grainOpacity = intensity / 200;
    const leakOpacity = intensity / 250;
    const vignetteOpacity = intensity / 150;
    
    return {
      backgroundImage: `
        url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E"),
        radial-gradient(ellipse at center, transparent 30%, rgba(0, 0, 0, ${vignetteOpacity}) 70%),
        linear-gradient(45deg, rgba(255, 100, 0, ${leakOpacity}) 0%, transparent 50%),
        linear-gradient(135deg, rgba(255, 200, 0, ${leakOpacity}) 0%, transparent 50%)
      `,
      mixBlendMode: 'overlay',
      opacity: intensity / 150
    };
  }
},
// Add this to your styleOptions array (after the Vintage Photo style)
{ 
  id: 15, 
  name: 'Double Exposure', 
  description: 'Artistic double exposure effect blending multiple images',
  generateAvatar: (imgData, intensity) => {
    const blendIntensity = intensity / 100;
    const contrast = 1 + (intensity / 100);
    
    return {
      filter: `contrast(${contrast}) grayscale(${1 - (intensity / 200)})`,
      mixBlendMode: intensity > 50 ? 'lighten' : 'screen',
      border: `1px solid rgba(255, 255, 255, ${intensity / 200})`,
    };
  },
  overlayStyle: (intensity) => {
    const opacity = intensity / 150;
    const blendMode = intensity > 70 ? 'overlay' : 'soft-light';
    
    return {
      backgroundImage: `
        url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='rgba(255,255,255,0.8)'/%3E%3Cstop offset='100%25' stop-color='rgba(0,0,0,0.8)'/%3E%3C/linearGradient%3E%3Cpattern id='pattern' patternUnits='userSpaceOnUse' width='100' height='100'%3E%3Crect width='100' height='100' fill='url(%23grad)'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23pattern)' opacity='0.3'/%3E%3C/svg%3E")
      `,
      mixBlendMode: blendMode,
      opacity: opacity
    };
  }
}
  ];

  // Add texture options array
const textureOptions = [
  {
    id: 1,
    name: 'Paper',
    type: 'paper',
    description: 'Natural paper texture with subtle fibers',
    thumbnail: '📄',
    generateTexture: (intensity) => ({
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.3' fill='%23f5f5f5'/%3E%3Cpath d='M0,0 L100,0 L100,2 L0,2 Z' fill='rgba(0,0,0,0.05)'/%3E%3Cpath d='M0,98 L100,98 L100,100 L0,100 Z' fill='rgba(0,0,0,0.05)'/%3E%3C/svg%3E")`,
      backgroundSize: '200px 200px',
      mixBlendMode: textureBlendMode,
      opacity: intensity / 100
    })
  },
  {
    id: 2,
    name: 'Canvas',
    type: 'canvas',
    description: 'Traditional canvas weave texture',
    thumbnail: '🎨',
    generateTexture: (intensity) => ({
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpattern id='weave' patternUnits='userSpaceOnUse' width='20' height='20'%3E%3Crect width='20' height='20' fill='%23f8f9fa'/%3E%3Cpath d='M0,0 L20,0 L20,2 L0,2 Z' fill='rgba(0,0,0,0.1)'/%3E%3Cpath d='M0,0 L0,20 L2,20 L2,0 Z' fill='rgba(0,0,0,0.1)'/%3E%3Cpath d='M10,0 L10,20' stroke='rgba(0,0,0,0.05)' stroke-width='1'/%3E%3Cpath d='M0,10 L20,10' stroke='rgba(0,0,0,0.05)' stroke-width='1'/%3E%3C/pattern%3E%3Crect width='100' height='100' fill='url(%23weave)' opacity='0.8'/%3E%3C/svg%3E")`,
      backgroundSize: '40px 40px',
      mixBlendMode: textureBlendMode,
      opacity: intensity / 100
    })
  },
  {
    id: 3,
    name: 'Grunge',
    type: 'grunge',
    description: 'Distressed grunge texture with scratches',
    thumbnail: '🧹',
    generateTexture: (intensity) => ({
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grunge'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.1' numOctaves='4'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0, 0 0 0 0 0, 0 0 0 0 0, 0 0 0 50 -25'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23grunge)' opacity='0.4' fill='%23f5f5f5'/%3E%3Cpath d='M10,15 L30,12' stroke='rgba(0,0,0,0.2)' stroke-width='1' stroke-linecap='round'/%3E%3Cpath d='M60,25 L80,20' stroke='rgba(0,0,0,0.2)' stroke-width='1' stroke-linecap='round'/%3E%3Cpath d='M40,60 L70,55' stroke='rgba(0,0,0,0.2)' stroke-width='1' stroke-linecap='round'/%3E%3C/svg%3E")`,
      backgroundSize: '150px 150px',
      mixBlendMode: textureBlendMode,
      opacity: intensity / 100
    })
  },
  {
    id: 4,
    name: 'Metal',
    type: 'metal',
    description: 'Brushed metal texture with shine',
    thumbnail: '🔩',
    generateTexture: (intensity) => ({
      background: `linear-gradient(135deg, 
        rgba(200, 200, 200, ${intensity/200}) 0%,
        rgba(150, 150, 150, ${intensity/200}) 50%,
        rgba(200, 200, 200, ${intensity/200}) 100%)`,
      mixBlendMode: textureBlendMode,
      opacity: intensity / 100
    })
  },
  {
    id: 5,
    name: 'Watercolor Paper',
    type: 'watercolor',
    description: 'Textured paper for watercolor effects',
    thumbnail: '🖌️',
    generateTexture: (intensity) => ({
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='texture'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.03' numOctaves='5'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 0, 0 1 0 0 0, 0 0 1 0 0, 0 0 0 30 -15'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23texture)' opacity='0.4' fill='%23fafafa'/%3E%3Cpath d='M20,30 Q40,20 60,30 T100,30' stroke='rgba(0,0,0,0.1)' stroke-width='1' fill='none'/%3E%3Cpath d='M0,60 Q20,50 40,60 T80,60' stroke='rgba(0,0,0,0.1)' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
      backgroundSize: '200px 200px',
      mixBlendMode: textureBlendMode,
      opacity: intensity / 100
    })
  },
  {
    id: 6,
    name: 'Fabric',
    type: 'fabric',
    description: 'Soft fabric weave texture',
    thumbnail: '🧵',
    generateTexture: (intensity) => ({
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpattern id='fabric' patternUnits='userSpaceOnUse' width='8' height='8'%3E%3Crect width='8' height='8' fill='%23f8f9fa'/%3E%3Cpath d='M0,0 L8,8 M8,0 L0,8' stroke='rgba(0,0,0,0.1)' stroke-width='0.5'/%3E%3C/pattern%3E%3Crect width='100' height='100' fill='url(%23fabric)' opacity='0.6'/%3E%3C/svg%3E")`,
      backgroundSize: '16px 16px',
      mixBlendMode: textureBlendMode,
      opacity: intensity / 100
    })
  }
];

  const lightingPresets = [
  {
    id: 1,
    name: 'Soft Front Light',
    type: 'directional',
    intensity: 70,
    direction: 0,
    color: '#ffffff',
    description: 'Gentle light from the front'
  },
  {
    id: 2,
    name: 'Dramatic Side Light',
    type: 'directional',
    intensity: 85,
    direction: 90,
    color: '#ffffcc',
    description: 'Strong light from the side for drama'
  },
  {
    id: 3,
    name: 'Backlight',
    type: 'directional',
    intensity: 80,
    direction: 180,
    color: '#ccffff',
    description: 'Light from behind for silhouette effects'
  },
  {
    id: 4,
    name: 'Golden Hour',
    type: 'directional',
    intensity: 75,
    direction: 315,
    color: '#ffd700',
    description: 'Warm golden light from the side'
  },
  {
    id: 5,
    name: 'Cool Ambient',
    type: 'ambient',
    intensity: 50,
    direction: 0,
    color: '#e0f7fa',
    description: 'Even cool ambient lighting'
  },
  {
    id: 6,
    name: 'Warm Glow',
    type: 'point',
    intensity: 65,
    direction: 0,
    color: '#fff0e0',
    description: 'Soft warm point light'
  }
];

const frameOptionsList = [
  {
    id: 1,
    name: 'Simple Border',
    type: 'solid',
    size: 15,
    color: '#4a6cf7',
    description: 'Clean solid border frame',
    thumbnail: '□',
    generateFrame: (size, color, style) => ({
      border: `${size}px solid ${color}`,
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    })
  },
  {
    id: 2,
    name: 'Double Border',
    type: 'double',
    size: 20,
    color: '#ffffff',
    description: 'Elegant double border frame',
    thumbnail: '▣',
    generateFrame: (size, color, style) => ({
      border: `${size}px double ${color}`,
      padding: `${size / 2}px`,
      background: 'rgba(255, 255, 255, 0.1)',
      boxShadow: '0 4px 25px rgba(0, 0, 0, 0.15)'
    })
  },
  {
    id: 3,
    name: 'Vintage Frame',
    type: 'vintage',
    size: 25,
    color: '#d4af37',
    description: 'Classic vintage picture frame',
    thumbnail: '🖼️',
    generateFrame: (size, color, style) => ({
      border: `${size}px solid ${color}`,
      boxShadow: `
        0 0 0 ${size / 4}px rgba(212, 175, 55, 0.3),
        0 0 0 ${size / 2}px rgba(139, 69, 19, 0.2),
        inset 0 0 20px rgba(0, 0, 0, 0.2)
      `,
      background: `linear-gradient(45deg, 
        ${color} 0%, 
        ${adjustColor(color, 20)} 25%, 
        ${adjustColor(color, -10)} 50%, 
        ${adjustColor(color, 20)} 75%, 
        ${color} 100%)`
    })
  },
  {
    id: 4,
    name: 'Modern Gradient',
    type: 'gradient',
    size: 18,
    color: '#667eea',
    description: 'Smooth gradient border frame',
    thumbnail: '🔷',
    generateFrame: (size, color, style) => ({
      border: `${size}px solid transparent`,
      background: `linear-gradient(45deg, ${color}, ${adjustColor(color, 40)}) border-box`,
      backgroundClip: 'padding-box, border-box',
      boxShadow: '0 4px 25px rgba(0, 0, 0, 0.1)'
    })
  },
  {
    id: 5,
    name: 'Ornate Gold',
    type: 'ornate',
    size: 30,
    color: '#ffd700',
    description: 'Fancy ornate gold frame',
    thumbnail: '⭐',
    generateFrame: (size, color, style) => ({
      border: `${size}px solid transparent`,
      background: `
        radial-gradient(circle at 25% 25%, ${adjustColor(color, 30)} 0%, transparent 20%),
        radial-gradient(circle at 75% 25%, ${adjustColor(color, 30)} 0%, transparent 20%),
        radial-gradient(circle at 25% 75%, ${adjustColor(color, 30)} 0%, transparent 20%),
        radial-gradient(circle at 75% 75%, ${adjustColor(color, 30)} 0%, transparent 20%),
        linear-gradient(45deg, ${color}, ${adjustColor(color, -20)})
      `,
      boxShadow: '0 8px 35px rgba(0, 0, 0, 0.25)',
      padding: `${size / 3}px`
    })
  },
  {
    id: 6,
    name: 'Polaroid',
    type: 'polaroid',
    size: 40,
    color: '#ffffff',
    description: 'Classic Polaroid photo frame',
    thumbnail: '📸',
    generateFrame: (size, color, style) => ({
      border: `${size}px solid ${color}`,
      background: color,
      padding: `${size / 2}px ${size / 2}px ${size * 2}px ${size / 2}px`,
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
      position: 'relative'
    })
  },
  {
    id: 7,
    name: 'Circle Frame',
    type: 'circle',
    size: 15,
    color: '#4a6cf7',
    description: 'Circular avatar frame',
    thumbnail: '🔵',
    generateFrame: (size, color, style) => ({
      border: `${size}px solid ${color}`,
      borderRadius: '50%',
      padding: `${size / 2}px`,
      boxShadow: '0 6px 25px rgba(0, 0, 0, 0.2)'
    })
  },
  {
    id: 8,
    name: 'Tech Border',
    type: 'tech',
    size: 12,
    color: '#00ffff',
    description: 'Futuristic tech-inspired frame',
    thumbnail: '🔘',
    generateFrame: (size, color, style) => ({
      border: `${size}px solid transparent`,
      borderImage: `linear-gradient(45deg, ${color}, ${adjustColor(color, 60)}) 1`,
      background: 'rgba(0, 0, 0, 0.8)',
      boxShadow: `
        0 0 10px ${color},
        inset 0 0 20px rgba(0, 255, 255, 0.1)
      `
    })
  }
];

  // Function to simulate background removal
  const removeBackground = async () => {
    if (!selectedImage) return;
    
    setIsRemovingBackground(true);
    
    // In a real application, you would call an actual background removal API here
    // For this demo, we'll simulate the process with a timeout
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, we'll just set a flag and generate some background options
      setBackgroundRemoved(true);
      setBackgroundOptions(defaultBackgrounds);
      setSelectedBackground(defaultBackgrounds[0]);
      
      // In a real app, you would process the image here
      // For now, we'll just use the original image with transparency simulated via CSS
    } catch (error) {
      console.error('Error removing background:', error);
      alert('Failed to remove background. Please try again.');
    } finally {
      setIsRemovingBackground(false);
    }
  };

  // Function to apply selected background
  const applyBackground = (background) => {
    setSelectedBackground(background);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e) => {
    const files = e.target.files;
    if (files.length) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file) => {
    if (file.type.match('image.*')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
        setActiveTab('styles');
        // Reset background removal when new image is uploaded
        setBackgroundRemoved(false);
        setSelectedBackground(null);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select an image file.');
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

// Add this function to merge overlay styles
const mergeOverlayStyles = (baseStyle, newStyle) => {
  // Handle background gradients and images
  if (newStyle.background && baseStyle.background) {
    return {
      ...baseStyle,
      background: `${baseStyle.background}, ${newStyle.background}`,
      ...newStyle
    };
  }
  
  // Handle multiple background images
  if (newStyle.backgroundImage && baseStyle.backgroundImage) {
    return {
      ...baseStyle,
      backgroundImage: `${baseStyle.backgroundImage}, ${newStyle.backgroundImage}`,
      ...newStyle
    };
  }
  
  // Default merge
  return { ...baseStyle, ...newStyle };
};

// Add functions for combination style management
const toggleStyleSelection = (styleId) => {
  if (selectedStyles.includes(styleId)) {
    setSelectedStyles(selectedStyles.filter(id => id !== styleId));
  } else {
    if (selectedStyles.length < 3) { // Limit to 3 styles max
      setSelectedStyles([...selectedStyles, styleId]);
    } else {
      alert('Maximum 3 styles can be combined at once');
    }
  }
};

const updateStyleIntensity = (styleId, intensity) => {
  setStyleIntensities({
    ...styleIntensities,
    [styleId]: intensity
  });
};

  const handleDownload = () => {
    if (!generatedAvatar) return;
    
    // In a real app, this would download the actual processed image
    const link = document.createElement('a');
    link.href = generatedAvatar.image;
    link.download = `ai-avatar-${generatedAvatar.style.toLowerCase().replace(' ', '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (!generatedAvatar) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My AI Avatar',
          text: `Check out my ${generatedAvatar.style} style avatar!`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      alert('Web Share API not supported in your browser. You can download the image instead.');
    }
  };

  const loadHistoryItem = (item) => {
    setGeneratedAvatar(item);
    setActiveTab('result');
  };

  // Background pattern components
  const BackgroundPattern = ({ pattern }) => {
    switch (pattern) {
      case 'geometric':
        return (
          <div className="pattern geometric-pattern">
            <div className="shape triangle"></div>
            <div className="shape circle"></div>
            <div className="shape square"></div>
          </div>
        );
      case 'bubbles':
        return (
          <div className="pattern bubble-pattern">
            <div className="bubble"></div>
            <div className="bubble"></div>
            <div className="bubble"></div>
            <div className="bubble"></div>
            <div className="bubble"></div>
          </div>
        );
      case 'grid':
        return (
          <div className="pattern grid-pattern">
            <div className="grid-line horizontal"></div>
            <div className="grid-line vertical"></div>
          </div>
        );
      default:
        return null;
    }
  };


// Add a new component for style combination management
const StyleCombinationManager = () => {
  return (
    <div className="style-combination-manager">
      <div className="combination-header">
        <h3>Combine Styles (Max 3)</h3>
        <p>Select and adjust multiple styles to create unique combinations</p>
      </div>
      
      <div className="selected-styles-list">
        {selectedStyles.map(styleId => {
          const style = styleOptions.find(s => s.id === styleId);
          const intensity = styleIntensities[styleId] || 70;
          
          return (
            <div key={styleId} className="selected-style-item">
              <div className="style-item-header">
                <span className="style-name">{style.name}</span>
                <button 
                  className="remove-style-btn"
                  onClick={() => toggleStyleSelection(styleId)}
                >
                  ×
                </button>
              </div>
              
              <div className="style-intensity-control">
                <label>Intensity: {intensity}%</label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={intensity} 
                  onChange={(e) => updateStyleIntensity(styleId, parseInt(e.target.value))}
                />
              </div>
              
              <div className="style-preview-mini">
                <StylePreview 
                  styleIds={[styleId]} 
                  intensities={{[styleId]: intensity}} 
                  image={selectedImage} 
                />
              </div>
            </div>
          );
        })}
        
        {selectedStyles.length === 0 && (
          <div className="no-styles-selected">
            <p>Select styles from the grid below to start combining</p>
          </div>
        )}
      </div>
    </div>
  );
};

  
// Add this function to handle background change in the result tab
const handleChangeBackground = () => {
  setShowBackgroundOptions(!showBackgroundOptions);
};

const applyNewBackground = (background) => {
  setSelectedBackground(background);
  setPreviewBackground(null); // Clear preview when applying
  setGeneratedAvatar({
    ...generatedAvatar,
    background: background
  });
};

// Add this function to handle background preview
const handleBackgroundPreview = (background) => {
  setPreviewBackground(background);
};

// Add texture management functions
const toggleTextureSelection = (texture) => {
  if (selectedTexture?.id === texture.id) {
    setSelectedTexture(null);
  } else {
    setSelectedTexture(texture);
  }
};

const applyTexture = () => {
  if (selectedTexture) {
    setTextureOverlays([selectedTexture]);
  }
};

const removeTexture = () => {
  setSelectedTexture(null);
  setTextureOverlays([]);
};

const generateLightingEffect = (intensity, direction, color, type) => {
  const rad = (direction * Math.PI) / 180;
  const x = Math.cos(rad);
  const y = Math.sin(rad);
  
  switch (type) {
    case 'directional':
      return {
        background: `radial-gradient(circle at ${50 + x * 30}% ${50 + y * 30}%, 
          rgba(255, 255, 255, ${intensity / 200}) 0%, 
          transparent ${intensity}%)`,
        mixBlendMode: 'overlay',
        opacity: intensity / 100
      };
    
    case 'ambient':
      return {
        background: `radial-gradient(circle at center, 
          rgba(${parseInt(color.slice(1, 3), 16)}, ${parseInt(color.slice(3, 5), 16)}, ${parseInt(color.slice(5, 7), 16)}, ${intensity / 200}) 0%, 
          transparent 70%)`,
        mixBlendMode: 'soft-light',
        opacity: intensity / 100
      };
    
    case 'point':
      return {
        background: `radial-gradient(circle at ${50 + x * 20}% ${50 + y * 20}%, 
          rgba(${parseInt(color.slice(1, 3), 16)}, ${parseInt(color.slice(3, 5), 16)}, ${parseInt(color.slice(5, 7), 16)}, ${intensity / 150}) 0%, 
          transparent 60%)`,
        mixBlendMode: 'lighten',
        opacity: intensity / 100
      };
    
    default:
      return {};
  }
};

// Add lighting management functions
const applyLightingPreset = (preset) => {
  setLightIntensity(preset.intensity);
  setLightDirection(preset.direction);
  setLightColor(preset.color);
  setLightType(preset.type);
};

const toggleLightingControls = () => {
  setShowLightingControls(!showLightingControls);
};

const resetLighting = () => {
  setLightIntensity(60);
  setLightDirection(45);
  setLightColor('#ffffff');
  setLightType('directional');
};

// Add helper function to adjust colors
const adjustColor = (color, amount) => {
  let r = parseInt(color.slice(1, 3), 16);
  let g = parseInt(color.slice(3, 5), 16);
  let b = parseInt(color.slice(5, 7), 16);
  
  r = Math.max(0, Math.min(255, r + amount));
  g = Math.max(0, Math.min(255, g + amount));
  b = Math.max(0, Math.min(255, b + amount));
  
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
};

// Add frame management functions


// Update the handleGenerateAvatar function to include frames
const handleGenerateAvatar = () => {
  if (!selectedImage || (activeStyleTab === 'single' && !selectedStyle) || 
      (activeStyleTab === 'combination' && selectedStyles.length === 0)) return;
  
  setIsLoading(true);
  
  setTimeout(() => {
    let combinedStyleConfig = {};
    let combinedOverlayStyle = {};
    let styleNames = [];
    
    if (activeStyleTab === 'single') {
      const selectedStyleObj = styleOptions.find(s => s.id === selectedStyle);
      combinedStyleConfig = selectedStyleObj.generateAvatar(selectedImage, selectedIntensity);
      if (selectedStyleObj.overlayStyle) {
        combinedOverlayStyle = selectedStyleObj.overlayStyle(selectedIntensity);
      }
      styleNames = [selectedStyleObj.name];
    } else {
      selectedStyles.forEach(styleId => {
        const styleObj = styleOptions.find(s => s.id === styleId);
        const intensity = styleIntensities[styleId] || 70;
        
        const styleConfig = styleObj.generateAvatar(selectedImage, intensity);
        const overlayStyle = styleObj.overlayStyle ? styleObj.overlayStyle(intensity) : {};
        
        combinedStyleConfig = { ...combinedStyleConfig, ...styleConfig };
        combinedOverlayStyle = mergeOverlayStyles(combinedOverlayStyle, overlayStyle);
        styleNames.push(styleObj.name);
      });
    }
    
    const newAvatar = {
      id: Date.now(),
      image: selectedImage,
      style: activeStyleTab === 'single' ? styleNames[0] : 'Custom Combination',
      styleConfig: combinedStyleConfig,
      overlayStyle: Object.keys(combinedOverlayStyle).length > 0 ? combinedOverlayStyle : null,
      intensity: selectedIntensity,
      timestamp: new Date().toLocaleTimeString(),
      backgroundRemoved: backgroundRemoved,
      background: selectedBackground,
      styleCombination: activeStyleTab === 'combination' ? selectedStyles.map(id => ({
        id,
        name: styleOptions.find(s => s.id === id).name,
        intensity: styleIntensities[id] || 70
      })) : null,
      texture: selectedTexture ? {
        id: selectedTexture.id,
        name: selectedTexture.name,
        intensity: textureIntensity,
        blendMode: textureBlendMode
      } : null,
      lighting: {
        intensity: lightIntensity,
        direction: lightDirection,
        color: lightColor,
        type: lightType
      },
      frame: selectedFrame ? {
        id: selectedFrame.id,
        name: selectedFrame.name,
        size: frameSize,
        color: frameColor,
        type: frameStyle
      } : null
    };
    
    setGeneratedAvatar(newAvatar);
    setAvatarHistory(prev => [newAvatar, ...prev.slice(0, 4)]);
    setIsLoading(false);
    setActiveTab('result');
  }, 2000);
};

// Update the StylePreview component to include frames
const StylePreview = ({ styleIds, intensities, image }) => {
  if (!styleIds || styleIds.length === 0) {
    return (
      <div className="style-preview-container-inner">
        <img src={image} alt="Original" />
      </div>
    );
  }
  
  let combinedStyleConfig = {};
  let combinedOverlayStyle = {};
  
  styleIds.forEach(styleId => {
    const style = styleOptions.find(s => s.id === styleId);
    const intensity = intensities[styleId] || 70;
    
    if (style) {
      const styleConfig = style.generateAvatar(image, intensity);
      const overlayStyle = style.overlayStyle ? style.overlayStyle(intensity) : {};
      
      combinedStyleConfig = { ...combinedStyleConfig, ...styleConfig };
      combinedOverlayStyle = mergeOverlayStyles(combinedOverlayStyle, overlayStyle);
    }
  });
  
  const lightingEffect = generateLightingEffect(lightIntensity, lightDirection, lightColor, lightType);
  const frameStyle1 = selectedFrame ? selectedFrame.generateFrame(frameSize, frameColor, frameStyle) : {};
  
  return (
    <div className="style-preview-container-inner">
      <div className={`style-preview-img ${selectedFrame ? 'has-frame' : ''}`} style={{...combinedStyleConfig, ...frameStyle1}}>
        <div 
          className="preview-background" 
          style={selectedBackground ? 
            (selectedBackground.pattern ? {} : {background: selectedBackground.color}) : 
            {}
          }
        >
          {selectedBackground && selectedBackground.pattern && (
            <BackgroundPattern pattern={selectedBackground.pattern} />
          )}
        </div>
        <img src={image} alt="Combined Style" className={backgroundRemoved ? 'background-removed' : ''} />
        {Object.keys(combinedOverlayStyle).length > 0 && (
          <div className="style-overlay" style={combinedOverlayStyle}></div>
        )}
        {selectedTexture && (
          <div 
            className="texture-overlay" 
            style={selectedTexture.generateTexture(textureIntensity)}
          />
        )}
        <div 
          className="lighting-overlay" 
          style={lightingEffect}
        />
        {selectedFrame?.type === 'polaroid' && (
          <div className="polaroid-label">Avatar</div>
        )}
      </div>
    </div>
  );
};

// Update the AvatarResult component to include frames
const AvatarResult = ({ avatar }) => {
  const texture = textureOptions.find(t => t.id === avatar.texture?.id);
  const lightingEffect = generateLightingEffect(
    avatar.lighting?.intensity || 60,
    avatar.lighting?.direction || 45,
    avatar.lighting?.color || '#ffffff',
    avatar.lighting?.type || 'directional'
  );
  
  const frame = frameOptionsList.find(f => f.id === avatar.frame?.id);
  const frameStyle2 = frame ? frame.generateFrame(
    avatar.frame?.size || 20,
    avatar.frame?.color || '#4a6cf7',
    avatar.frame?.type || 'solid'
  ) : {};
  
  return (
    <div className="avatar-result-container">
      <div 
        className="result-background" 
        style={avatar.background ? 
          (avatar.background.pattern ? {} : {background: avatar.background.color}) : 
          {}
        }
      >
        {avatar.background && avatar.background.pattern && (
          <BackgroundPattern pattern={avatar.background.pattern} />
        )}
      </div>
      <div className={`avatar-with-filter ${frame ? 'has-frame' : ''}`} style={{...avatar.styleConfig, ...frameStyle2}}>
        <img 
          src={avatar.image} 
          alt="AI Generated Avatar" 
          className={avatar.backgroundRemoved ? 'background-removed' : ''} 
        />
        {avatar.overlayStyle && (
          <div className="style-overlay" style={avatar.overlayStyle}></div>
        )}
        {texture && (
          <div 
            className="texture-overlay" 
            style={texture.generateTexture(avatar.texture.intensity)}
          />
        )}
        <div 
          className="lighting-overlay" 
          style={lightingEffect}
        />
        {frame?.type === 'polaroid' && (
          <div className="polaroid-label">Avatar</div>
        )}
      </div>
    </div>
  );
};

// Add a new component for texture selection
const TextureSelector = () => {
  return (
    <div className="texture-selector">
      <div className="texture-header">
        <h3>Texture Overlays</h3>
        <p>Add paper, canvas, or other textures to enhance your avatar</p>
      </div>
      
      <div className="texture-controls">
        <div className="texture-intensity-control">
          <label>Texture Intensity: {textureIntensity}%</label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={textureIntensity} 
            onChange={(e) => setTextureIntensity(parseInt(e.target.value))}
          />
        </div>
        
        <div className="texture-blend-mode">
          <label>Blend Mode:</label>
          <select 
            value={textureBlendMode} 
            onChange={(e) => setTextureBlendMode(e.target.value)}
          >
            <option value="overlay">Overlay</option>
            <option value="multiply">Multiply</option>
            <option value="screen">Screen</option>
            <option value="soft-light">Soft Light</option>
            <option value="hard-light">Hard Light</option>
            <option value="color-burn">Color Burn</option>
          </select>
        </div>
      </div>
      
      <div className="texture-grid">
        {textureOptions.map(texture => (
          <div 
            key={texture.id}
            className={`texture-option ${selectedTexture?.id === texture.id ? 'selected' : ''}`}
            onClick={() => toggleTextureSelection(texture)}
            title={texture.description}
          >
            <div className="texture-thumbnail">
              {texture.thumbnail}
            </div>
            <div className="texture-info">
              <div className="texture-name">{texture.name}</div>
              <div className="texture-description">{texture.description}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="texture-actions">
        <button 
          className="apply-texture-btn"
          onClick={applyTexture}
          disabled={!selectedTexture}
        >
          Apply Texture
        </button>
        <button 
          className="remove-texture-btn"
          onClick={removeTexture}
          disabled={!selectedTexture}
        >
          Remove Texture
        </button>
      </div>
    </div>
  );
};


// Add a new component for lighting controls
const LightingControls = () => {
  return (
    <div className="lighting-controls">
      <div className="lighting-header">
        <h3>Lighting Effects</h3>
        <button 
          className={`toggle-lighting-btn ${showLightingControls ? 'active' : ''}`}
          onClick={toggleLightingControls}
        >
          {showLightingControls ? 'Hide Controls' : 'Show Lighting Controls'}
        </button>
      </div>
      
      {showLightingControls && (
        <div className="lighting-controls-panel">
          <div className="lighting-presets">
            <h4>Lighting Presets</h4>
            <div className="preset-grid">
              {lightingPresets.map(preset => (
                <div
                  key={preset.id}
                  className="lighting-preset"
                  onClick={() => applyLightingPreset(preset)}
                  title={preset.description}
                >
                  <div 
                    className="preset-preview"
                    style={generateLightingEffect(preset.intensity, preset.direction, preset.color, preset.type)}
                  >
                    <div className="preset-direction" style={{
                      transform: `rotate(${preset.direction}deg)`
                    }}>→</div>
                  </div>
                  <div className="preset-info">
                    <div className="preset-name">{preset.name}</div>
                    <div className="preset-type">{preset.type}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lighting-custom-controls">
            <h4>Custom Lighting</h4>
            
            <div className="lighting-control-group">
              <div className="control-row">
                <label>Light Type:</label>
                <select 
                  value={lightType} 
                  onChange={(e) => setLightType(e.target.value)}
                >
                  <option value="directional">Directional</option>
                  <option value="ambient">Ambient</option>
                  <option value="point">Point Light</option>
                </select>
              </div>
              
              <div className="control-row">
                <label>Intensity: {lightIntensity}%</label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={lightIntensity} 
                  onChange={(e) => setLightIntensity(parseInt(e.target.value))}
                />
              </div>
              
              {lightType !== 'ambient' && (
                <div className="control-row">
                  <label>Direction: {lightDirection}°</label>
                  <div className="direction-controls">
                    <input 
                      type="range" 
                      min="0" 
                      max="359" 
                      value={lightDirection} 
                      onChange={(e) => setLightDirection(parseInt(e.target.value))}
                      className="direction-slider"
                    />
                    <div className="direction-visual">
                      <div 
                        className="direction-indicator"
                        style={{ transform: `rotate(${lightDirection}deg)` }}
                      >→</div>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="control-row">
                <label>Light Color:</label>
                <div className="color-control">
                  <input 
                    type="color" 
                    value={lightColor} 
                    onChange={(e) => setLightColor(e.target.value)}
                  />
                  <span className="color-value">{lightColor}</span>
                </div>
              </div>
            </div>
            
            <div className="lighting-actions">
              <button 
                className="reset-lighting-btn"
                onClick={resetLighting}
              >
                Reset Lighting
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const FrameSelector = () => {
  return (
    <div className="frame-selector">
      <div className="frame-header">
        <h3>Frame Options</h3>
        <p>Add decorative frames to complete your avatar</p>
      </div>
      
      <div className="frame-grid">
        {frameOptionsList.map(frame => (
          <div
            key={frame.id}
            className={`frame-option ${selectedFrame?.id === frame.id ? 'selected' : ''}`}
            onClick={() => selectedFrame?.id === frame.id ? removeFrame() : applyFrame(frame)}
            title={frame.description}
          >
            <div className="frame-thumbnail">
              {frame.thumbnail}
            </div>
            <div className="frame-info">
              <div className="frame-name">{frame.name}</div>
              <div className="frame-type">{frame.type}</div>
            </div>
          </div>
        ))}
      </div>
      
      {selectedFrame && (
        <div className="frame-customization">
          <h4>Customize Frame</h4>
          
          <div className="frame-controls">
            <div className="control-row">
              <label>Frame Size: {frameSize}px</label>
              <input 
                type="range" 
                min="5" 
                max="50" 
                value={frameSize} 
                onChange={(e) => updateFrameSize(parseInt(e.target.value))}
              />
            </div>
            
            <div className="control-row">
              <label>Frame Color:</label>
              <div className="color-control">
                <input 
                  type="color" 
                  value={frameColor} 
                  onChange={(e) => updateFrameColor(e.target.value)}
                />
                <span className="color-value">{frameColor}</span>
              </div>
            </div>
            
            <div className="frame-actions">
              <button 
                className="remove-frame-btn"
                onClick={removeFrame}
              >
                Remove Frame
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const applyFrame = (frame) => {
  setSelectedFrame(frame);
  setFrameSize(frame.size);
  setFrameColor(frame.color);
  setFrameStyle(frame.type);
};

const removeFrame = () => {
  setSelectedFrame(null);
};

const updateFrameSize = (size) => {
  setFrameSize(size);
  if (selectedFrame) {
    setSelectedFrame({
      ...selectedFrame,
      size: size
    });
  }
};

const updateFrameColor = (color) => {
  setFrameColor(color);
  if (selectedFrame) {
    setSelectedFrame({
      ...selectedFrame,
      color: color
    });
  }
};

  return (
    <div className="container">
      <header>
        <h1>AI Avatar Generator</h1>
        <p className="description">
          Upload your photo and transform it into unique AI-generated avatar styles.
        </p>
      </header>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          Upload
        </button>
        <button 
          className={`tab ${activeTab === 'styles' ? 'active' : ''}`}
          onClick={() => selectedImage && setActiveTab('styles')}
          disabled={!selectedImage}
        >
          Styles
        </button>
        <button 
          className={`tab ${activeTab === 'result' ? 'active' : ''}`}
          onClick={() => generatedAvatar && setActiveTab('result')}
          disabled={!generatedAvatar}
        >
          Result
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'upload' && (
          <div 
            className={`upload-container ${isDragging ? 'drag-over' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="upload-icon">📁</div>
            <p className="upload-text">Drag & drop your photo here or click to browse</p>
            <button className="upload-btn" onClick={handleUploadClick}>
              Choose File
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="file-input" 
              onChange={handleFileInput} 
              accept="image/*" 
            />
            {selectedImage && (
              <div className="upload-preview">
                <p>Selected image:</p>
                <img src={selectedImage} alt="Preview" />
              </div>
            )}
          </div>
        )}

        {activeTab === 'styles' && selectedImage && (
          <div className="styles-tab">
            <div className="background-removal-section">
              <h3>Background Options</h3>
              <button 
                className={`bg-remove-btn ${isRemovingBackground ? 'loading' : ''} ${backgroundRemoved ? 'success' : ''}`}
                onClick={removeBackground}
                disabled={isRemovingBackground || backgroundRemoved}
              >
                {isRemovingBackground ? 'Removing Background...' : 
                 backgroundRemoved ? 'Background Removed' : 'Remove Background'}
              </button>
              
              {backgroundRemoved && (
                <div className="background-options">
                  <h4>Choose a Background:</h4>
                  <div className="background-grid">
                    {backgroundOptions.map(bg => (
                      <div 
                        key={bg.id}
                        className={`background-option ${selectedBackground?.id === bg.id ? 'selected' : ''}`}
                        onClick={() => applyBackground(bg)}
                      >
                        {bg.pattern ? (
                          <div className={`bg-pattern ${bg.pattern}`}>
                            <BackgroundPattern pattern={bg.pattern} />
                          </div>
                        ) : (
                          <div className="bg-color" style={{background: bg.color}}></div>
                        )}
                        <span>{bg.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="texture-section">
              <TextureSelector />
            </div>

            <div className="lighting-section">
              <LightingControls />
            </div>

            <div className="frame-section">
              <FrameSelector />
            </div>
            
            <div className="style-mode-tabs">
              <button 
                 className={`style-mode-tab ${activeStyleTab === 'single' ? 'active' : ''}`}
                 onClick={() => setActiveStyleTab('single')}
              >
                  Single Style
              </button>
      <button 
        className={`style-mode-tab ${activeStyleTab === 'combination' ? 'active' : ''}`}
        onClick={() => setActiveStyleTab('combination')}
      >
        Combine Styles
      </button>
    </div>
    
    <div className="preview-container">
      <div className="image-preview">
        <img src={selectedImage} alt="Original" />
        <div className="preview-label">Original</div>
      </div>
      
      <div className="preview-controls">
        <div className="style-preview">
          <div className="preview-title">
            {activeStyleTab === 'single' ? 'Style Preview' : 'Combination Preview'}
          </div>
          <div className="preview-image-container">
            {activeStyleTab === 'single' ? (
              selectedStyle ? (
                <StylePreview 
                  styleIds={[selectedStyle]} 
                  intensities={{[selectedStyle]: selectedIntensity}} 
                  image={selectedImage} 
                />
              ) : (
                <img src={selectedImage} alt="Preview" />
              )
            ) : (
              <StylePreview 
                styleIds={selectedStyles} 
                intensities={styleIntensities} 
                image={selectedImage} 
              />
            )}
          </div>
          <div className="preview-label">
            {activeStyleTab === 'single' ? 
              (selectedStyle ? styleOptions.find(s => s.id === selectedStyle).name : 'Select a style') :
              (selectedStyles.length > 0 ? `${selectedStyles.length} styles combined` : 'Select styles to combine')
            }
          </div>
        </div>
        
        {activeStyleTab === 'single' && (
          <div className="intensity-control">
            <label>Style Intensity: {selectedIntensity}%</label>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={selectedIntensity} 
              onChange={(e) => setSelectedIntensity(parseInt(e.target.value))}
            />
          </div>
        )}
      </div>
    </div>
    
    {activeStyleTab === 'combination' && (
      <StyleCombinationManager />
    )}
    
    <h2>Choose {activeStyleTab === 'combination' ? 'Styles to Combine' : 'a Style'}</h2>
    <div className="styles-container">
      {styleOptions.map(style => (
        <div 
          key={style.id} 
          className={`style-option ${activeStyleTab === 'single' ? 
            (selectedStyle === style.id ? 'selected' : '') :
            (selectedStyles.includes(style.id) ? 'selected-combination' : '')
          }`}
          onClick={() => activeStyleTab === 'single' ? 
            setSelectedStyle(style.id) : 
            toggleStyleSelection(style.id)
          }
        >
          <div className="style-preview-container">
            <StylePreview 
              styleIds={[style.id]} 
              intensities={{[style.id]: 70}} 
              image={selectedImage} 
            />
          </div>
          <div className="style-info">
            <div className="style-name">{style.name}</div>
            <div className="style-description">{style.description}</div>
            {activeStyleTab === 'combination' && selectedStyles.includes(style.id) && (
              <div className="style-selected-badge">Selected</div>
            )}
          </div>
        </div>
      ))}
    </div>
    
    <button 
      className="generate-btn" 
      onClick={handleGenerateAvatar}
      disabled={
        !selectedImage || 
        (activeStyleTab === 'single' && !selectedStyle) || 
        (activeStyleTab === 'combination' && selectedStyles.length === 0) || 
        isLoading
      }
    >
      {isLoading && <span className="loading"></span>}
      {isLoading ? 'Generating...' : 'Generate Avatar'}
    </button>
  </div>
)}

        
{activeTab === 'result' && generatedAvatar && (
  <div className="result-tab">
    <div className="result-container">
      <h2 className="result-title">Your {generatedAvatar.style} Avatar</h2>
      <div className="result-image">
        <div className="avatar-with-filter-container">
          <AvatarResult avatar={generatedAvatar} />
        </div>
        <div className="result-details">
          <p>Style: {generatedAvatar.style}</p>
          <p>Intensity: {generatedAvatar.intensity}%</p>
          {generatedAvatar.backgroundRemoved && (
            <p>Background: {generatedAvatar.background?.name}</p>
          )}
        </div>
      </div>
      
      <div className="intensity-control">
        <label>Adjust Intensity: {selectedIntensity}%</label>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={selectedIntensity} 
          onChange={(e) => {
            const newIntensity = parseInt(e.target.value);
            setSelectedIntensity(newIntensity);
            
            // Regenerate the style with new intensity
            const selectedStyleObj = styleOptions.find(s => s.name === generatedAvatar.style);
            const styleConfig = selectedStyleObj.generateAvatar(generatedAvatar.image, newIntensity);
            const overlayStyle = selectedStyleObj.overlayStyle ? selectedStyleObj.overlayStyle(newIntensity) : null;
            
            setGeneratedAvatar({
              ...generatedAvatar,
              styleConfig: styleConfig,
              overlayStyle: overlayStyle,
              intensity: newIntensity
            });
          }}
        />
      </div>
      
      {/* Add background change option if background was removed */}
      {generatedAvatar.backgroundRemoved && (
        <div className="background-change-section">
          <button 
            className="change-bg-btn"
            onClick={handleChangeBackground}
          >
            {showBackgroundOptions ? 'Hide Background Options' : 'Change Background'}
          </button>

          {showBackgroundOptions && (
  <div className="background-options-panel">
    <h4>Choose a New Background:</h4>
    
    {/* Live Preview Section */}
    {previewBackground && (
      <div className="background-preview">
        <h5>Preview:</h5>
        <div className="preview-container">
          <div className="avatar-result-container preview-mode">
            <div 
              className="result-background" 
              style={previewBackground.pattern ? {} : {background: previewBackground.color}}
            >
              {previewBackground.pattern && (
                <BackgroundPattern pattern={previewBackground.pattern} />
              )}
            </div>
            <div className="avatar-with-filter" style={generatedAvatar.styleConfig}>
              <img 
                src={generatedAvatar.image} 
                alt="Preview" 
                className="background-removed" 
              />
              {generatedAvatar.overlayStyle && (
                <div className="style-overlay" style={generatedAvatar.overlayStyle}></div>
              )}
            </div>
          </div>
        </div>
        <button 
          className="apply-bg-btn"
          onClick={() => applyNewBackground(previewBackground)}
        >
          Apply This Background
        </button>
      </div>
    )}
    
    <div className="background-grid">
      {backgroundOptions.map(bg => (
        <div 
          key={bg.id}
          className={`background-option ${generatedAvatar.background?.id === bg.id ? 'selected' : ''} ${previewBackground?.id === bg.id ? 'previewing' : ''}`}
          onClick={() => applyNewBackground(bg)}
          onMouseEnter={() => handleBackgroundPreview(bg)}
          onMouseLeave={() => setPreviewBackground(null)}
          title={`Click to apply ${bg.name}`}
        >
          {bg.pattern ? (
            <div className={`bg-pattern ${bg.pattern}`}>
              <BackgroundPattern pattern={bg.pattern} />
            </div>
          ) : (
            <div className="bg-color" style={{background: bg.color}}></div>
          )}
          <span>{bg.name}</span>
        </div>
      ))}
    </div>
  </div>
)}
          
         
        </div>
      )}
      
      <div className="result-actions">
        <button className="download-btn" onClick={handleDownload}>
          Download
        </button>
        <button className="share-btn" onClick={handleShare}>
          Share
        </button>
        <button 
          className="generate-again-btn"
          onClick={() => {
            setActiveTab('styles');
            setShowBackgroundOptions(false);
          }}
        >
          Try Another Style
        </button>
      </div>
    </div>
    
    {avatarHistory.length > 0 && (
      <div className="history-section">
        <h3>Recent Generations</h3>
        <div className="history-container">
          {avatarHistory.map(item => (
            <div 
              key={item.id} 
              className="history-item"
              onClick={() => {
                loadHistoryItem(item);
                setShowBackgroundOptions(false);
              }}
            >
              <div className="history-image">
                <AvatarResult avatar={item} />
              </div>
              <div className="history-details">
                <span>{item.style}</span>
                <small>{item.timestamp}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
)}
      </div>
    </div>
  );
};

export default AIAvatarGenerator;