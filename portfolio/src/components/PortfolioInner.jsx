import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

export default function PortfolioInner() {
  const location = useLocation();
  // Get category from the pathname (e.g., '/photoshop' -> 'photoshop', '/3d' -> '3d')
  const category = location.pathname.slice(1);

  // Check if a URL is a video based on extension or Cloudinary resource type
  const isVideo = (url) => {
    const videoExtensions = [".mp4", ".webm", ".mov", ".avi", ".mkv"];
    return (
      videoExtensions.some((ext) => url.toLowerCase().includes(ext)) ||
      url.includes("/video/upload/")
    );
  };

  // All portfolio data in one place
  const portfolioData = {
    photoshop: {
      title: "Photoshop",
      heading: "My <span class='text-indigo-600'>Photoshop</span> Creations",
      description:
        "A showcase of my digital artistry and photo manipulation skills",
      next: "illustrator",
      prev: null,
      projects: [
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780754370/banner_27_jan.jpg_pk2uga.jpg",
          title: "Social Media Post",
          desc: "Creative cover artwork for publications",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780754377/Banner_30_dec.jpg_ewnkmq.jpg",
          title: "Social Media Post",
          desc: "Vibrant color manipulation technique",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780754185/IMG_3291.JPG_gwabqh.jpg",
          title: "Social Media Post",
          desc: "Engaging visual content for digital platforms",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780755051/book_cover-01_govvpy.jpg",
          title: "Book Cover Design",
          desc: "Elegant and captivating book cover artwork",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780755007/MOVIE_POSTER_abkgat.jpg",
          title: "Movie Poster",
          desc: "Cinematic promotional artwork",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780755003/magazine_cover_rfnotq.jpg",
          title: "Magazine Cover",
          desc: "Attention-grabbing cover design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780754991/packaging_inzqcq.jpg",
          title: "Product Packaging",
          desc: "3D packaging mockup design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780754375/Digital_Marketing_Post.jpg_yhedrl.jpg",
          title: "Digital Marketing",
          desc: "Branded content for online campaigns",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780755855/Untitled-223_cmclby.jpg",
          title: "Typography Artwork",
          desc: "Conceptual digital painting with expressive typography",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780754993/Untitled-1_oo6tzm.jpg",
          title: "Web Banners",
          desc: "Responsive digital advertisements",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780754996/WEB_BANNERS_PORTFOLIO_e920ql.jpg",
          title: "Web Banners",
          desc: "Eye-catching banners for online use",
        },
      ],
    },
    illustrator: {
      title: "Illustrator",
      heading:
        "Adobe <span class='text-indigo-600'>Illustrator</span> Portfolio",
      description: "Showcasing my vector art, logos, and digital illustrations",
      next: "corel",
      prev: "photoshop",
      projects: [
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756266/product_advertisementt_pipette_ltijhn.jpg",
          title: "Product Advertisement",
          desc: "Brand promotional material for pipette product",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756262/cadbury_ad_uf535r.jpg",
          title: "Product Advertisement",
          desc: "Creative Cadbury product promotional design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756270/packaging_yxzjtx.jpg",
          title: "Product Packaging",
          desc: "3D packaging design mockup",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756259/book_cover_mock_up_3_mv8mth.jpg",
          title: "Book Cover Design",
          desc: "Creative book cover with 3D mockup effect",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756266/MOVIE_POSTER_2_puyc4o.jpg",
          title: "Movie Poster",
          desc: "Cinematic vector artwork",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756263/digital_illustration_2_ex5go9.jpg",
          title: "Digital Illustration",
          desc: "Vector artwork with vibrant colors",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756261/digital_illustration_tanish_sidhu_5911_d41lms.jpg",
          title: "Digital Art",
          desc: "Expressive vector illustration",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756266/model_illustration_x84cfq.jpg",
          title: "Digital Art",
          desc: "Stylized vector portrait illustration",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756260/digital_illustration_tanish_t8oi3v.jpg",
          title: "Digital Art",
          desc: "Creative digital artwork",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756264/VECTOR_ART_twpqnq.jpg",
          title: "Vector Art",
          desc: "Detailed vector illustration",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756261/ISOMETRIC_EFFECT_HIGH_bhsjr4.jpg",
          title: "Isometric Design",
          desc: "3D-style vector illustration with isometric effect",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780757153/isometric_exterior_ez1xvt.jpg",
          title: "Isometric Design",
          desc: "Architectural isometric building illustration",
        },
      ],
    },
    corel: {
      title: "CorelDRAW",
      heading: "<span class='text-indigo-600'>CorelDRAW</span> Projects",
      description:
        "Showcasing my vector designs and layout work created with CorelDRAW",
      next: "indesign",
      prev: "illustrator",
      projects: [
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758342/TANISH_BRO_ehz4xp.jpg",
          title: "Brochure Design",
          desc: "Tri-fold marketing brochure design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758271/TOY_CAE_5423_njgqov.jpg",
          title: "Toy Car Packaging",
          desc: "Product packaging design for toy car",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758227/tanish_233333_betgrh.jpg",
          title: "Mustang Poster",
          desc: "Mustang automotive marketing poster",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758221/calendar_t9hb6m.jpg",
          title: "Calendar Design",
          desc: "Creative calendar layout with custom illustrations",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758223/MENU_CAFETERIA_brnijx.jpg",
          title: "Cafeteria Menu",
          desc: "Professional cafeteria food menu design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758224/TANISH_MENU_tlpeyt.jpg",
          title: "Restaurant Menu",
          desc: "Elegant restaurant menu design with food photography",
        },
      ],
    },
    indesign: {
      title: "InDesign",
      heading: "Adobe <span class='text-indigo-600'>InDesign</span> Portfolio",
      description: "Showcasing my professional layout and publishing designs",
      next: "premier",
      prev: "corel",
      projects: [
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758791/BROCHURE_cvjhuv.jpg",
          title: "Brochure Design",
          desc: "Professional tri-fold marketing brochure",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758791/BROCHURE_BACK_oppnyz.jpg",
          title: "Brochure Back Cover",
          desc: "Complementary back cover design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758792/magazine_spread3_ulntao.jpg",
          title: "Magazine Spread",
          desc: "Editorial layout with typography",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758791/ad_newspaper_k96u0h.jpg",
          title: "Newspaper Advertisement",
          desc: "Print advertisement design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758794/newspaper_vf8arq.jpg",
          title: "Newspaper Layout",
          desc: "Multi-column editorial design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758793/infographic_sleep_huihpi.jpg",
          title: "Infographic Design",
          desc: "Data visualization layout",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758794/magazine-cover-design-template1704405526_umeaww.jpg",
          title: "Magazine Cover",
          desc: "Creative editorial design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758792/magazine_spread2_f3tymx.jpg",
          title: "Magazine Layout",
          desc: "Creative editorial design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758791/magazine_spread_zefrl6.jpg",
          title: "Magazine Feature",
          desc: "Article spread with images",
        },
      ],
    },
    premier: {
      title: "Premiere Pro",
      heading:
        "Adobe <span class='text-indigo-600'>Premiere Pro</span> Projects",
      description: "Showcasing my video editing and post-production work",
      next: "after",
      prev: "indesign",
      projects: [
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780759891/Fujifilm_GFX_100_outdoor_evening_4k_25p_F-Log_32-64mm_pre-production_1_cpxdml.mp4",
          title: "Color Grading",
          desc: "Professional color correction and grading showcase",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780759871/A007_A039_1108RZ_001_iwobsm.mp4",
          title: "Color Grading",
          desc: "Professional color grading and editing",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780759881/Nested_Sequence_01_aolgqg.mp4",
          title: "Lyrical Video Edit",
          desc: "Complex editing with nested timelines",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780759798/Spider-Man_Gets_His_Black_Suit_Scene_-_Spider-Man_3_2007_Movie_CLIP_HD_ovurvx.mp4",
          title: "Match Cut",
          desc: "Film scene editing and effects",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780760076/Karan_Aujla_Mashup_ckwan9.mp4",
          title: "Mashup",
          desc: "Creative music mashup video edit",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780760096/Lambo_Aventador_Montage_ocfjj7.mp4",
          title: "Lambo Mashup",
          desc: "Car montage with dynamic transitions",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780760050/Perfume_reel_1_yjvkas.mp4",
          title: "Motion Graphic Ads",
          desc: "Rhythmic cutting and sound design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780759795/94f35d9b2dd6ff7d300eb302ec06062e_hnlthc.mp4",
          title: "Motion Graphic Ads",
          desc: "Experimental video effects and timing",
        },
      ],
    },
    after: {
      title: "After Effects",
      heading:
        "Adobe <span class='text-indigo-600'>After Effects</span> Projects",
      description: "Showcasing my motion graphics, VFX, and compositing work",
      next: "3d",
      prev: "premier",
      projects: [
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780761064/Logo_animation_hl1qv0.mp4",
          title: "Logo Animation",
          desc: "Animated logo with dynamic text and effects",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780761067/logo_animation_3_aqaprv.mp4",
          title: "Logo Animation",
          desc: "Creative logo motion graphics",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780761097/After_Effects_video_olnqna.mp4",
          title: "Logo Animation",
          desc: "Professional logo reveal animation",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780760930/Zomato_-_Food_pbh1el.mp4",
          title: "Food Delivery Promo",
          desc: "Promo video with animated overlays and transitions",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780760994/Product_1_qtqlwv.mp4",
          title: "Product Animation",
          desc: "Product showcase with 3D and particle effects",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780761068/creative_ad_2_soup_poster_bz7lxd.mp4",
          title: "Creative Ad Animation",
          desc: "Soup poster with motion graphics",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780761074/Motion_Graphic_B-Poster_vzshqv.mp4",
          title: "Motion Graphic Ad",
          desc: "Dynamic motion graphic advertisement",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/video/upload/v1780761073/Creative_ad_insta_white_1_fvo5m6.mp4",
          title: "Creative Ad Animation",
          desc: "Instagram creative advertisement animation",
        },
      ],
    },
    "3d": {
      title: "3D Renders & Modelling",
      heading: "My <span class='text-indigo-600'>3D Renders & Modelling</span>",
      description:
        "A showcase of my 3D modeling, rendering, and visualization skills using 3ds Max and Photoshop",
      next: "web",
      prev: "after",
      projects: [
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762467/interior_design_hwgzlk.png",
          title: "Modern Living Room",
          desc: "Photorealistic interior visualization with natural lighting and textures",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762466/Screenshot_2025-04-17_210442_pmlakq.png",
          title: "3D House Design",
          desc: "Exterior 3D house visualization",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762466/Screenshot_2025-04-17_210927_qhlqpn.png",
          title: "3D House Design",
          desc: "Detailed 3D house architectural render",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762472/Screenshot_2025-02-04_091031_bivuaj.png",
          title: "Stairs 3D Render",
          desc: "Modern staircase 3D visualization",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762472/Screenshot_2025-02-04_09123744_stu3na.jpg",
          title: "Stairs 3D Render",
          desc: "Contemporary stairwell design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762472/Screenshot_2025-02-04_091237_lguaoy.jpg",
          title: "Stairs 3D Render",
          desc: "Elegant staircase architectural render",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762471/Screenshot_2025-02-12_214924_tq08ch.png",
          title: "Table Lamp 3D Render",
          desc: "Realistic table lamp product visualization",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762471/Screenshot_2025-02-12_214938_dtdrs6.png",
          title: "Table Lamp 3D Render",
          desc: "Modern lamp design with materials",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762470/Screenshot_2025-02-12_215058_cduhkt.png",
          title: "Table Lamp 3D Render",
          desc: "Studio lighting product render",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762472/Screenshot_2025-02-04_091347_dkpm2n.png",
          title: "Chair 3D",
          desc: "Modern chair 3D model",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762472/Screenshot_2025-02-04_091437_exmk8r.png",
          title: "Chair 3D",
          desc: "Ergonomic chair design visualization",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762471/dd_ksss8o.jpg",
          title: "Chair 3D",
          desc: "Contemporary seating 3D render",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762465/Screenshot_2025-06-17_165537_mcdxni.png",
          title: "Sofa 3D",
          desc: "Comfortable living room sofa design",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762466/Screenshot_2025-06-17_165343_aholal.png",
          title: "Sofa 3D",
          desc: "Modern upholstered sofa 3D model",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762465/Screenshot_2025-06-17_165515_ijt4hq.png",
          title: "Sofa 3D",
          desc: "Elegant sectional sofa render",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762460/Screenshot_2025-10-25_002028_nud26m.png",
          title: "Castle 3D",
          desc: "Medieval castle 3D architectural model",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762460/Screenshot_2025-10-25_002013_x0effh.png",
          title: "Castle 3D",
          desc: "Fantasy castle environment render",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762459/Screenshot_2025-10-25_002127_spueln.png",
          title: "Castle 3D",
          desc: "Detailed fortress 3D visualization",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762461/Screenshot_2025-10-24_213110_tdskun.png",
          title: "3D Axe",
          desc: "Weapon 3D model with detailed textures",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762462/Screenshot_2025-10-24_212856_utenfv.png",
          title: "3D Axe",
          desc: "Viking axe 3D asset",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762463/Screenshot_2025-10-24_212830_icskcd.png",
          title: "3D Axe",
          desc: "Fantasy battle axe model",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762464/Screenshot_2025-10-16_211806_cwrbgd.png",
          title: "3D Landline Phone",
          desc: "Retro telephone 3D model",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762464/Screenshot_2025-10-16_213221_xnqahc.png",
          title: "3D Landline Phone",
          desc: "Classic desk phone visualization",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762463/Screenshot_2025-10-13_182124_gjkyy8.png",
          title: "3D Landline Phone",
          desc: "Antique rotary phone 3D render",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762466/Screenshot_2025-03-21_225904_ftkq3m.png",
          title: "3D Flag",
          desc: "Waving flag 3D animation",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762466/Screenshot_2025-03-21_225756_dfrwzr.png",
          title: "3D Flag",
          desc: "National flag 3D model",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762466/Screenshot_2025-03-21_225740_dus2wj.png",
          title: "3D Flag",
          desc: "Flag with cloth simulation",
        },
      ],
    },
    web: {
      title: "Web UI/UX Designs",
      heading: "My <span class='text-indigo-600'>Web UI/UX Designs</span>",
      description: "A showcase of my UI/UX designs for web applications",
      next: null,
      prev: "3d",
      projects: [
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780764435/Screenshot_2024-12-12_113610_piodav.png",
          title: "Game Website Landing Page",
          desc: "A visually engaging landing page for a game website",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780764435/Screenshot_2024-12-12_113650_zzre3m.png",
          title: "Website Footer",
          desc: "A clean and functional website footer design with links and social icons",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780764434/Screenshot_2024-12-12_113639_ub47mh.png",
          title: "Games Carousel",
          desc: "An interactive carousel component for browsing featured games",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780764431/Screenshot_2024-12-12_113344_e7aft1.png",
          title: "Gaming Website UI",
          desc: "A modern and interactive homepage design for a gaming website",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780764430/Screenshot_2024-12-12_113429_xw4qqj.png",
          title: "Game Info UI",
          desc: "A detailed game information page design highlighting features and ratings",
        },
        {
          url: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780764429/Screenshot_2024-12-12_113417_zlgeiu.png",
          title: "Custom Video Player UI",
          desc: "A sleek video player interface with custom controls",
        },
      ],
    },
  };

  // Get current category data
  const data = portfolioData[category];

  if (!data) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Category not found
        </h2>
        <p className="text-gray-600">
          The category "{category}" does not exist in my portfolio.
        </p>
        <Link
          to="/portfolio"
          className="inline-block mt-4 text-indigo-600 hover:text-indigo-800"
        >
          ← Back to Portfolio
        </Link>
      </div>
    );
  }

  // Skeleton loading for image
  const ImageSkeleton = () => (
    <div className="w-full h-full bg-gray-200 animate-pulse flex flex-col items-center justify-center">
      <div className="w-16 h-16 bg-gray-300 rounded-full mb-3"></div>
      <div className="h-3 w-24 bg-gray-300 rounded"></div>
    </div>
  );

  // Skeleton loading for video
  const VideoSkeleton = () => (
    <div className="w-full h-full bg-gray-800 animate-pulse flex flex-col items-center justify-center">
      <div className="w-16 h-16 bg-gray-700 rounded-full mb-3"></div>
      <div className="h-3 w-28 bg-gray-700 rounded"></div>
    </div>
  );

  // Lazy loading image component with skeleton
  const LazyImage = ({ src, alt, className }) => {
    const imgRef = React.useRef(null);
    const [isLoaded, setIsLoaded] = React.useState(false);

    React.useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = new Image();
              img.src = src;
              img.onload = () => setIsLoaded(true);
              observer.disconnect();
            }
          });
        },
        { threshold: 0.1, rootMargin: "100px" },
      );

      if (imgRef.current) observer.observe(imgRef.current);
      return () => observer.disconnect();
    }, [src]);

    return (
      <div
        ref={imgRef}
        className="w-full h-full bg-gray-100 flex items-center justify-center"
      >
        {!isLoaded ? (
          <ImageSkeleton />
        ) : (
          <img
            src={src}
            alt={alt}
            className={`${className} transition-opacity duration-300 opacity-100`}
            loading="lazy"
          />
        )}
      </div>
    );
  };

  // Lazy loading video component with skeleton
  const LazyVideo = ({ src, title, className }) => {
    const videoRef = React.useRef(null);
    const [isLoaded, setIsLoaded] = React.useState(false);

    React.useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsLoaded(true);
              observer.disconnect();
            }
          });
        },
        { threshold: 0.1, rootMargin: "100px" },
      );

      if (videoRef.current) observer.observe(videoRef.current);
      return () => observer.disconnect();
    }, []);

    return (
      <div
        ref={videoRef}
        className="w-full h-full bg-gray-900 flex items-center justify-center"
      >
        {!isLoaded ? (
          <VideoSkeleton />
        ) : (
          <video
            controls
            className={`${className} transition-opacity duration-300 opacity-100`}
            preload="metadata"
          >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1
          className="text-4xl font-bold text-gray-800 mb-4"
          dangerouslySetInnerHTML={{ __html: data.heading }}
        />
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {data.description}
        </p>
      </div>

      {/* Portfolio Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="overflow-hidden h-60 bg-gray-100 flex items-center justify-center">
                {isVideo(project.url) ? (
                  <LazyVideo
                    src={project.url}
                    title={project.title}
                    className="w-full h-full object-contain transition-transform duration-500"
                  />
                ) : (
                  <LazyImage
                    src={project.url}
                    alt={project.title}
                    className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
                  />
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
    {data.prev ? (
      <Link to={`/${data.prev}`} className="flex items-center justify-center w-full sm:w-auto text-indigo-600 hover:text-indigo-800 transition-colors px-6 py-3 rounded-lg hover:bg-indigo-50 border border-indigo-200 hover:border-indigo-300">
        <FaArrowLeft className="mr-2" /> Previous: {portfolioData[data.prev]?.title} Work
      </Link>
    ) : (
      <div className="hidden sm:block"></div>
    )}
    
    {data.next ? (
      <Link to={`/${data.next}`} className="flex items-center justify-center w-full sm:w-auto text-indigo-600 hover:text-indigo-800 transition-colors px-6 py-3 rounded-lg hover:bg-indigo-50 border border-indigo-200 hover:border-indigo-300">
        Next: {portfolioData[data.next]?.title} Work <FaArrowRight className="ml-2" />
      </Link>
    ) : (
      <div className="hidden sm:block"></div>
    )}
  </div>
</div>
    </div>
  );
}
