// Source: https://stackoverflow.com/questions/53775936/import-image-dynamically-in-react-component
// Modified to identify URL based assets versus local assets and load them accordingly
// Alex Arcasoy

import { useEffect, useState } from "react";

// URL of every local image under assets/images (the files themselves are
// still fetched by the browser only when rendered). Keys look like
// "../assets/images/portfolioItems/Dover/DoverCorpLogo.png".
const localImages = import.meta.glob(
  "../assets/images/**/*.{png,jpg,jpeg,gif,svg,webp,avif}",
  { import: "default", eager: true }
);

const useImage = (fileName) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [image, setImage] = useState(null);

  useEffect(() => {
    const fetchImage = async () => {
      // Image is a URL
      if (fileName.startsWith("http")) {
        try {
          const response = fileName;
          setImage(response);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      }
      // Image is local
      else {
        try {
          const url = localImages[`../assets/images/${fileName}`];
          if (!url) throw new Error(`Image not found: ${fileName}`);
          setImage(url);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchImage();
  }, [fileName]);

  return {
    loading,
    error,
    image,
  };
};

export default useImage;
