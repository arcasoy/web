// Source: https://stackoverflow.com/questions/53775936/import-image-dynamically-in-react-component
// Modified to identify URL based assets versus local assets and load them accordingly
// Alex Arcasoy

import { useEffect, useState } from "react";

const useImage = (fileName:string) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | undefined>(undefined);
  const [image, setImage] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchImage = async () => {
      // Image is a URL
        try {
          const response = fileName.startsWith('http') ? fileName : `./${fileName}`;
          setImage(response);
        } catch (err:any) {
          setError(err);
        } finally {
          setLoading(false);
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
